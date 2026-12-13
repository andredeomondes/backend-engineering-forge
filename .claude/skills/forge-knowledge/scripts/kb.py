#!/usr/bin/env python
"""Forge Knowledge Library — pipeline idempotente e retomável.

Uso (a partir da raiz do repositório):
  python .claude/skills/forge-knowledge/scripts/kb.py status
  python .claude/skills/forge-knowledge/scripts/kb.py build [--slug X] [--force]
  python .claude/skills/forge-knowledge/scripts/kb.py index
  python .claude/skills/forge-knowledge/scripts/kb.py validate
  python .claude/skills/forge-knowledge/scripts/kb.py search "texto" [--book X] [--toc] [-n 8]
  python .claude/skills/forge-knowledge/scripts/kb.py show <livro> <capítulo> [--section "título"] [--lines a-b]
  python .claude/skills/forge-knowledge/scripts/kb.py topic <id>
  python .claude/skills/forge-knowledge/scripts/kb.py map [--module f29] [--level lv1]
  python .claude/skills/forge-knowledge/scripts/kb.py retrieval-test

Os PDFs ficam em books/ e o conteúdo convertido em knowledge/private/ (ambos fora do Git).
Os índices públicos (knowledge/*.json, INDEX.md) guardam apenas ponteiros: títulos do
sumário, páginas e arquivos — nunca trechos do texto dos livros.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sqlite3
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[4]
BOOKS_DIR = ROOT / "books"
KB = ROOT / "knowledge"
PRIVATE = KB / "private"
PRIV_BOOKS = PRIVATE / "books"
FTS_DB = PRIVATE / "fts.sqlite"
REGISTRY = KB / "books.json"
TOPIC_DEFS = KB / "topic-defs.json"
CURRICULUM_SEED = KB / "curriculum-seed.json"
RETRIEVAL_QUERIES = KB / "retrieval-queries.json"
CONVERTER_VERSION = "1.2.0"


# --------------------------------------------------------------------------- util
def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def dump_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def registry() -> list[dict]:
    return load_json(REGISTRY)["books"]


def find_pdf(book: dict) -> Path | None:
    if book.get("status") == "missing" or not BOOKS_DIR.exists():
        return None
    for p in sorted(BOOKS_DIR.glob("*.pdf")):
        if book["match"].lower() in p.name.lower():
            return p
    return None


def manifest_of(slug: str) -> dict | None:
    f = PRIV_BOOKS / slug / "manifest.json"
    return load_json(f) if f.exists() else None


def book_state(book: dict) -> tuple[str, str]:
    """(estado, detalhe): missing | no-pdf | pending | stale | ok."""
    if book.get("status") == "missing":
        return "missing", "PDF não fornecido"
    pdf = find_pdf(book)
    if not pdf:
        return "no-pdf", "PDF não encontrado em books/"
    man = manifest_of(book["slug"])
    if not man:
        return "pending", "ainda não convertido"
    if man.get("converterVersion") != CONVERTER_VERSION:
        return "stale", f"conversor {man.get('converterVersion')} → {CONVERTER_VERSION}"
    if man.get("configHash") != config_hash(book):
        return "stale", "configuração do livro mudou"
    if man.get("sourceSha256") != sha256_file(pdf):
        return "stale", "PDF mudou (hash diferente)"
    return "ok", f"{len(man['chapters'])} capítulos"


def config_hash(book: dict) -> str:
    keys = {k: book.get(k) for k in ("chapterLevel", "headingsFromFonts", "splitParts")}
    return hashlib.sha256(json.dumps(keys, sort_keys=True).encode()).hexdigest()[:16]


# --------------------------------------------------------------------------- comandos
def cmd_status(_args) -> int:
    print(f"{'livro':42} {'estado':8} detalhe")
    for b in registry():
        st, detail = book_state(b)
        print(f"{b['slug']:42} {st:8} {detail}")
    return 0


def cmd_build(args) -> int:
    from forge_kb.convert import convert_book, CONVERTER_VERSION as CV

    assert CV == CONVERTER_VERSION, "versão do conversor divergente do kb.py"
    todo = []
    for b in registry():
        if args.slug and b["slug"] != args.slug:
            continue
        st, detail = book_state(b)
        if st in ("missing", "no-pdf"):
            print(f"- {b['slug']}: {detail} (pulado)")
        elif st == "ok" and not args.force:
            print(f"= {b['slug']}: atualizado, nada a converter")
        else:
            todo.append(b)
    for b in todo:
        pdf = find_pdf(b)
        t = time.time()
        print(f"> convertendo {b['slug']} ({pdf.name})")
        man = convert_book(pdf, b, PRIV_BOOKS / b["slug"], progress=lambda s: None)
        man["configHash"] = config_hash(b)
        dump_json(PRIV_BOOKS / b["slug"] / "manifest.json", man)
        print(f"  {len(man['chapters'])} capítulos em {time.time() - t:.0f}s")
    if todo:
        return cmd_index(args)
    return 0


def chapter_text_lines(slug: str, ch: dict) -> list[str]:
    return (PRIV_BOOKS / slug / ch["file"]).read_text(encoding="utf-8").split("\n")


def section_ranges(slug: str, ch: dict) -> list[dict]:
    """Seções com intervalo [início, fim] (1-based, inclusivo) incluindo subseções."""
    secs = ch["sections"]
    total = len(chapter_text_lines(slug, ch))
    out = []
    for i, s in enumerate(secs):
        end = total
        for nxt in secs[i + 1:]:
            if nxt["level"] <= s["level"]:
                end = nxt["line"] - 1
                break
        out.append({**s, "start": s["line"], "end": end})
    return out


def cmd_index(_args) -> int:
    """Gera INDEX/CONTEXT/metadata/topics por livro e os índices globais."""
    defs = load_json(TOPIC_DEFS) if TOPIC_DEFS.exists() else {"topics": []}
    reg = {b["slug"]: b for b in registry()}
    catalog = []
    build_fts()
    fts_db = sqlite3.connect(FTS_DB)
    global_topics: dict[str, dict] = {t["id"]: {**t, "pointers": []} for t in defs["topics"]}
    for slug, book in reg.items():
        man = manifest_of(slug)
        entry = {k: book.get(k) for k in ("slug", "title", "authors", "language", "area", "edition", "license", "status")}
        entry["path"] = f"knowledge/private/books/{slug}"
        if not man:
            entry["converted"] = False
            catalog.append(entry)
            continue
        entry.update({
            "converted": True, "pages": man["pages"], "chapters": len(man["chapters"]),
            "sourceFile": man["sourceFile"], "sourceSha256": man["sourceSha256"],
            "converterVersion": man["converterVersion"],
        })
        catalog.append(entry)
        bdir = PRIV_BOOKS / slug
        # tópicos do livro: casa regex dos tópicos com títulos de capítulo e seção
        book_topics = []
        for t in defs["topics"]:
            rx = re.compile(t["match"], re.I)
            hits = []
            for ch in man["chapters"]:
                for s in ch["sections"]:
                    if rx.search(s["title"]):
                        distinct = len({m.group(0).lower() for m in rx.finditer(s["title"])})
                        # título do capítulo repetido como seção de topo não é o melhor ponteiro; seções mais específicas primeiro
                        score = distinct * 10 + (4 if rx.search(ch["title"]) else 0) - s["level"]
                        hits.append({"chapter": ch["number"], "chapterTitle": ch["title"], "section": s["title"],
                                     "level": s["level"], "page": s["page"], "line": s["line"], "score": score})
            if t.get("books") and slug not in t["books"]:
                hits = []
            if not hits and t.get("fts") and slug in t.get("ftsBooks", []):
                # sem título de seção no sumário: usa a busca textual no corpo (apenas ponteiros são guardados)
                for r in fts_db.execute(
                        "SELECT chapter, chapter_title, section, page, line_start FROM sec WHERE sec MATCH ? AND book = ? "
                        "ORDER BY bm25(sec,0,0,0,6,0,0,0,1) LIMIT 4", (fts_query(t["fts"]), slug)):
                    hits.append({"chapter": r[0], "chapterTitle": r[1], "section": r[2], "level": 0, "page": r[3], "line": r[4]})
            if hits:
                hits = sorted(hits, key=lambda h: -h.get("score", 0))[: t.get("maxPerBook", 12)]
                hits.sort(key=lambda h: (h["chapter"], h["line"]))
                book_topics.append({"topic": t["id"], "pointers": hits})
                global_topics[t["id"]]["pointers"].append({"book": slug, "hits": [
                    {k: h[k] for k in ("chapter", "chapterTitle", "section", "page")} for h in hits]})
        dump_json(bdir / "topics.json", {"book": slug, "topics": book_topics})
        write_book_index(slug, book, man, bdir)
        write_book_context(slug, book, man, bdir)
        dump_json(bdir / "metadata.json", {
            **{k: book.get(k) for k in ("slug", "title", "titlePt", "authors", "language", "area", "edition", "license")},
            "sourceFile": man["sourceFile"], "sourceSha256": man["sourceSha256"], "pages": man["pages"],
            "chapters": len(man["chapters"]), "converter": man["converter"], "converterVersion": man["converterVersion"],
            "stats": man["stats"],
        })
    dump_json(KB / "catalog.json", {"generatedBy": "kb.py index", "books": catalog})
    dump_json(KB / "topics.json", {"generatedBy": "kb.py index", "topics": [
        {k: v for k, v in t.items() if k not in ("match", "maxPerBook", "books")} for t in global_topics.values()]})
    write_curriculum_map(global_topics)
    write_global_index(catalog, global_topics)
    fts_db.close()
    print("índices gerados")
    return 0


def write_book_index(slug: str, book: dict, man: dict, bdir: Path) -> None:
    lines = [f"# {book['title']} — índice", "",
             f"Fonte: `{man['sourceFile']}` · {man['pages']} páginas PDF · {len(man['chapters'])} capítulos.", "",
             "Páginas: *PDF* = número no arquivo; *impressa* = número impresso no livro.", "",
             "| # | Capítulo | PDF | Impressa | Arquivo |", "|---|---|---|---|---|"]
    for ch in man["chapters"]:
        pr = "—" if book.get("noPrintedPages") else ("–".join(str(x) for x in ch["printedPages"] if x) or "—")
        lines.append(f"| {ch['number']} | {ch['title']} | {ch['pdfPages'][0]}–{ch['pdfPages'][1]} | {pr} | `{ch['file']}` |")
    lines += ["", "## Seções", ""]
    for ch in man["chapters"]:
        lines.append(f"### {ch['number']}. {ch['title']}")
        for s in ch["sections"][1:]:
            if s["level"] <= 3:
                lines.append(f"{'  ' * (s['level'] - 2)}- {s['title']} (PDF p. {s['page']}, linha {s['line']})")
        lines.append("")
    (bdir / "INDEX.md").write_text("\n".join(lines), encoding="utf-8", newline="\n")


def write_book_context(slug: str, book: dict, man: dict, bdir: Path) -> None:
    c = book.get("context", {})
    st = man["stats"]
    lic = book.get("license")
    out = [f"# CONTEXT — {book['title']}", "",
           f"**Autor(es):** {', '.join(book['authors'])} · **Edição:** {book.get('edition', '?')} · **Idioma:** {book['language']}",
           f"**Licença/origem:** {lic if lic else 'obra protegida por direitos autorais — uso privado, não redistribuir'}", "",
           f"**Objetivo:** {c.get('objective', '—')}", "",
           f"**Escopo:** {c.get('scope', '—')}", "",
           f"**Consultar quando:** {c.get('whenToConsult', '—')}", "",
           f"**Pré-requisitos:** {c.get('prerequisites', '—')}", "",
           f"**Relaciona-se com:** {c.get('related', '—')}", "",
           "## Como navegar", "",
           "1. Abra `INDEX.md` (capítulos e seções com páginas).",
           "2. Carregue só o capítulo/seção necessário: `kb.py show <livro> <capítulo> --section \"título\"`.",
           "3. Cite como `livro, cap. N, seção, p. impressa X` (veja `references/citation-policy.md`).", "",
           "## Estrutura convertida", "",
           f"- Capítulos: {len(man['chapters'])} · blocos de código: {st.get('code_blocks', 0)} · imagens: {st.get('images', 0)}"
           f" · páginas renderizadas como imagem: {st.get('rendered_pages', 0)}",
           "- Código preserva indentação; cabeçalhos/rodapés removidos; `<!-- pdf-page: N printed: M -->` marca cada página.",
           "- Tabelas: o texto original é mantido e a página é renderizada como imagem em `assets/` (não há tabela Markdown reconstruída).",
           f"- Capítulos de apêndice/índice remissivo/créditos omitidos: {st.get('chapters_skipped', 0)}.", ""]
    (bdir / "CONTEXT.md").write_text("\n".join(out), encoding="utf-8", newline="\n")


def write_curriculum_map(global_topics: dict) -> None:
    if not CURRICULUM_SEED.exists():
        return
    seed = load_json(CURRICULUM_SEED)
    trilha = load_json(ROOT / "docs/curriculum/trilha.json")
    phase_of = {n["id"]: n.get("phase") for n in trilha["nodes"]}
    title_of = {n["id"]: n["title"] for n in trilha["nodes"]}
    level_of = {ph: lv["id"] for lv in trilha["levels"] for ph in lv["phases"]}
    rows, unresolved = [], []
    for e in seed["entries"]:
        e = {**e, "level": level_of.get(phase_of.get(e["module"])), "moduleTitle": title_of.get(e["module"])}
        man = manifest_of(e["book"])
        if not man:
            unresolved.append({**e, "reason": "livro não convertido"})
            continue
        ptrs = resolve_pointer(man, e["match"], e.get("chapter"))
        row = {k: v for k, v in e.items() if k not in ("match", "chapter")}
        if not ptrs:
            unresolved.append({**row, "reason": "nenhum capítulo/seção casou"})
            continue
        row["pointers"] = ptrs
        rows.append(row)
    dump_json(KB / "curriculum-map.json", {
        "generatedBy": "kb.py index", "activeLanguages": ["C", "TypeScript", "Python"],
        "note": "Ponteiros resolvidos contra o sumário real de cada livro; entradas sem correspondência ficam em unresolved.",
        "entries": rows, "unresolved": unresolved})


def resolve_pointer(man: dict, pattern: str, chapter_rx: str | None) -> list[dict]:
    rx = re.compile(pattern, re.I)
    crx = re.compile(chapter_rx, re.I) if chapter_rx else None
    out = []
    for ch in man["chapters"]:
        if crx and not crx.search(ch["title"]):
            continue
        if rx.search(ch["title"]):
            out.append({"chapter": ch["number"], "chapterTitle": ch["title"], "section": None,
                        "pdfPages": ch["pdfPages"], "printedPages": ch["printedPages"]})
            continue
        for s in ch["sections"]:
            if rx.search(s["title"]):
                out.append({"chapter": ch["number"], "chapterTitle": ch["title"], "section": s["title"], "page": s["page"]})
    return out[:6]


def write_global_index(catalog: list[dict], topics: dict) -> None:
    out = ["# Forge Knowledge Library — índice global", "",
           "Biblioteca técnica **privada** consultada pelo Forge. Os PDFs (`books/`) e o texto convertido",
           "(`knowledge/private/`) não são versionados. Este índice guarda só ponteiros.", "",
           "Use a skill `forge-knowledge`: objetivo → módulo → este índice → índice do livro → capítulo/seção.", "",
           "## Livros", "", "| Livro | Área | Capítulos | Páginas | Estado |", "|---|---|---|---|---|"]
    for b in catalog:
        if b.get("status") == "missing":
            state = "**ausente** (PDF não fornecido)"
        else:
            state = "convertido" if b.get("converted") else "pendente"
        out.append(f"| {b['title']} | {b['area']} | {b.get('chapters', '—')} | {b.get('pages', '—')} | {state} |")
    out += ["", "## Tópicos", "", "| Tópico | Onde consultar |", "|---|---|"]
    for t in topics.values():
        where = "; ".join(f"{p['book']} cap. {', '.join(str(h['chapter']) for h in p['hits'][:3])}" for p in t["pointers"][:4])
        out.append(f"| {t['label']} (`{t['id']}`) | {where or '—'} |")
    out += ["", "Mapa com o currículo: `knowledge/curriculum-map.json`. Busca: `kb.py search`.", ""]
    (KB / "INDEX.md").write_text("\n".join(out), encoding="utf-8", newline="\n")


# --------------------------------------------------------------------------- FTS
def build_fts() -> None:
    PRIVATE.mkdir(parents=True, exist_ok=True)
    if FTS_DB.exists():
        FTS_DB.unlink()
    db = sqlite3.connect(FTS_DB)
    db.execute("CREATE VIRTUAL TABLE sec USING fts5(book UNINDEXED, chapter UNINDEXED, chapter_title UNINDEXED, "
               "section, page UNINDEXED, line_start UNINDEXED, line_end UNINDEXED, body, tokenize='unicode61 remove_diacritics 2')")
    rows = 0
    for b in registry():
        man = manifest_of(b["slug"])
        if not man:
            continue
        for ch in man["chapters"]:
            lines = chapter_text_lines(b["slug"], ch)
            secs = ch["sections"] or [{"level": 1, "title": ch["title"], "line": 1, "page": ch["pdfPages"][0]}]
            for i, s in enumerate(secs):
                end = secs[i + 1]["line"] - 1 if i + 1 < len(secs) else len(lines)
                body = "\n".join(lines[s["line"] - 1:end])
                body = re.sub(r"<!--.*?-->|!\[[^\]]*\]\([^)]*\)", " ", body)
                db.execute("INSERT INTO sec VALUES (?,?,?,?,?,?,?,?)",
                           (b["slug"], ch["number"], ch["title"], s["title"], s["page"], s["line"], end, body))
                rows += 1
    db.commit()
    db.close()
    print(f"FTS5: {rows} seções indexadas")


def fts_query(text: str) -> str:
    words = re.findall(r"[\w#+]+", text, re.U)
    return " ".join(f'"{w}"' for w in words) if words else '""'


def cmd_search(args) -> int:
    if args.toc:
        rx = re.compile(re.escape(args.query), re.I)
        n = 0
        for b in registry():
            if args.book and b["slug"] != args.book:
                continue
            man = manifest_of(b["slug"])
            for ch in (man or {"chapters": []})["chapters"]:
                for s in ch["sections"]:
                    if rx.search(s["title"]):
                        print(f"{b['slug']} cap.{ch['number']} p.{s['page']} :: {ch['title']} > {s['title']}")
                        n += 1
        return 0 if n else 1
    if not FTS_DB.exists():
        print("sem índice FTS: rode `kb.py index`")
        return 2
    db = sqlite3.connect(FTS_DB)
    sql = ("SELECT book, chapter, chapter_title, section, page, line_start, line_end, "
           "snippet(sec, 7, '[', ']', ' … ', 12) FROM sec WHERE sec MATCH ?")
    params: list = [fts_query(args.query)]
    if args.book:
        sql += " AND book = ?"
        params.append(args.book)
    sql += " ORDER BY bm25(sec, 0, 0, 0, 6, 0, 0, 0, 1) LIMIT ?"
    params.append(args.n)
    for r in db.execute(sql, params):
        print(f"{r[0]} cap.{r[1]} «{r[2]}» > {r[3]} (PDF p.{r[4]}, linhas {r[5]}-{r[6]})")
        print(f"    {r[7]}")
    return 0


def cmd_show(args) -> int:
    man = manifest_of(args.book)
    if not man:
        print("livro não convertido")
        return 2
    ch = next((c for c in man["chapters"] if str(c["number"]) == args.chapter or c["slug"] == args.chapter), None)
    if not ch:
        print("capítulo não encontrado")
        return 2
    lines = chapter_text_lines(args.book, ch)
    if args.lines:
        a, b = (int(x) for x in args.lines.split("-"))
    elif args.section:
        rx = re.compile(re.escape(args.section), re.I)
        sec = next((s for s in section_ranges(args.book, ch) if rx.search(s["title"])), None)
        if not sec:
            print("seção não encontrada")
            return 2
        a, b = sec["start"], sec["end"]
    else:
        a, b = 1, len(lines)
    print("\n".join(lines[a - 1:b]))
    return 0


def cmd_topic(args) -> int:
    topics = load_json(KB / "topics.json")["topics"]
    t = next((x for x in topics if x["id"] == args.id), None)
    if not t:
        print("tópico desconhecido; ids:", ", ".join(x["id"] for x in topics))
        return 2
    print(f"{t['label']} — {t.get('description', '')}")
    for p in t["pointers"]:
        for h in p["hits"]:
            print(f"  {p['book']} cap.{h['chapter']} «{h['chapterTitle']}» > {h['section']} (PDF p.{h['page']})")
    return 0


def cmd_map(args) -> int:
    cm = load_json(KB / "curriculum-map.json")
    for e in cm["entries"]:
        if args.module and e.get("module") != args.module:
            continue
        if args.level and e.get("level") != args.level:
            continue
        ptr = e["pointers"][0]
        print(f"{e['level']} {e['module']} [{e['priority']}] {e['topic']} → {e['book']} cap.{ptr['chapter']} "
              f"{ptr.get('section') or ptr['chapterTitle']} :: {e['application']}")
    return 0


# --------------------------------------------------------------------------- validação
CTRL = re.compile(r"[�\u0000-\u0008\u000b\u000c\u000e-\u001f]")


def validate_book(book: dict) -> dict:
    slug = book["slug"]
    man = manifest_of(slug)
    rep = {"slug": slug, "errors": [], "warnings": [], "metrics": {}}
    if not man:
        rep["errors"].append("não convertido")
        return rep
    bdir = PRIV_BOOKS / slug
    pdf = find_pdf(book)
    if pdf and man["sourceSha256"] != sha256_file(pdf):
        rep["errors"].append("hash do PDF diverge do manifesto")
    for f in ("CONTEXT.md", "INDEX.md", "metadata.json", "topics.json", "manifest.json"):
        if not (bdir / f).exists():
            rep["errors"].append(f"arquivo ausente: {f}")
    empty, bad_lines, fffd, broken_imgs, codeblocks, flat_code, chars, order_bad = [], 0, 0, 0, 0, 0, 0, 0
    prev_end = 0
    for ch in man["chapters"]:
        f = bdir / ch["file"]
        if not f.exists():
            rep["errors"].append(f"capítulo ausente: {ch['file']}")
            continue
        raw = f.read_bytes()
        text = raw.decode("utf-8")
        if hashlib.sha256(text.encode("utf-8")).hexdigest() != ch["sha256"]:
            rep["errors"].append(f"hash alterado: {ch['file']}")
        chars += len(text)
        if len(text) < 400 and ch["pdfPages"][1] - ch["pdfPages"][0] > 3:
            empty.append(ch["title"])
        lines = text.split("\n")
        for s in ch["sections"]:
            if not (1 <= s["line"] <= len(lines)) or not lines[s["line"] - 1].lstrip("#").strip():
                bad_lines += 1
        fffd += len(CTRL.findall(text))
        for m in re.finditer(r"!\[[^\]]*\]\(\.\./assets/([^)]+)\)", text):
            if not (bdir / "assets" / m.group(1)).exists():
                broken_imgs += 1
        for blk in re.finditer(r"```[^\n]*\n(.*?)```", text, re.S):
            codeblocks += 1
            body = blk.group(1).split("\n")
            if len(body) >= 6 and not any(l.startswith((" ", "\t")) for l in body) and any(
                    a.rstrip().endswith(("{", ":", "(")) and b.strip() and not b.lstrip().startswith(("}", ")", "#"))
                    for a, b in zip(body, body[1:])):
                flat_code += 1  # abre escopo e a linha seguinte não tem recuo
        if ch["pdfPages"][0] < prev_end - 1:
            order_bad += 1
        prev_end = ch["pdfPages"][1]
    covered = sum(c["pdfPages"][1] - c["pdfPages"][0] + 1 for c in man["chapters"])
    rep["metrics"] = {
        "pages": man["pages"], "pagesCovered": covered, "chapters": len(man["chapters"]),
        "chars": chars, "codeBlocks": codeblocks, "codeBlocksWithoutIndent(>=6 linhas)": flat_code,
        "mathSymbolGlyphsLost": fffd, "brokenImageLinks": broken_imgs, "sectionLineMismatches": bad_lines,
        "emptyChapters": len(empty), "images": man["stats"].get("images", 0),
        "renderedPages": man["stats"].get("rendered_pages", 0), "tablePages": len(man["stats"].get("table_pages", [])),
        "headingsNotFound": man["stats"].get("headings_not_found", 0), "chaptersSkipped": man["stats"].get("chapters_skipped", 0),
    }
    if empty:
        rep["errors"].append(f"capítulos vazios: {empty}")
    if bad_lines:
        rep["errors"].append(f"{bad_lines} seções apontam para linha inválida")
    if broken_imgs:
        rep["errors"].append(f"{broken_imgs} links de imagem quebrados")
    if order_bad:
        rep["warnings"].append(f"{order_bad} capítulos fora de ordem de páginas")
    if fffd:
        rep["warnings"].append(f"{fffd} caracteres de substituição/controle no texto")
    if flat_code:
        rep["warnings"].append(f"{flat_code} blocos de código longos sem nenhuma indentação (podem ser legítimos)")
    if man["stats"].get("headings_not_found"):
        rep["warnings"].append(f"{man['stats']['headings_not_found']} títulos do sumário não localizados no texto")
    return rep


def git_ignored(path: str) -> bool:
    return subprocess.run(["git", "check-ignore", "-q", path], cwd=ROOT).returncode == 0


def git_tracked_private() -> list[str]:
    out = subprocess.run(["git", "ls-files", "books", "knowledge/private"], cwd=ROOT, capture_output=True, text=True)
    return [l for l in out.stdout.splitlines() if l.strip()]


def privacy_report() -> dict:
    problems = []
    if not git_ignored("books/x.pdf"):
        problems.append("books/ não está no .gitignore")
    if not git_ignored("knowledge/private/books/x/y.md"):
        problems.append("knowledge/private/ não está no .gitignore")
    tracked = git_tracked_private()
    if tracked:
        problems.append(f"{len(tracked)} arquivos privados rastreados pelo Git")
    # arquivos públicos: nada de linhas longas copiadas de livros
    long_lines = []
    for f in list(KB.glob("*.json")) + list(KB.glob("*.md")):
        for i, l in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
            if len(l) > 600:
                long_lines.append(f"{f.name}:{i}")
    if long_lines:
        problems.append(f"linhas longas em arquivos públicos (possível texto copiado): {long_lines[:5]}")
    return {"problems": problems, "trackedPrivate": tracked}


def cmd_validate(_args) -> int:
    reports = [validate_book(b) for b in registry() if book_state(b)[0] not in ("missing", "no-pdf")]
    priv = privacy_report()
    ok = True
    lines = ["# Relatório de qualidade da Forge Knowledge Library", "",
             f"Gerado por `kb.py validate` em {time.strftime('%Y-%m-%d')}. Métricas objetivas; veja limitações no fim.", ""]
    for r in reports:
        status = "ERRO" if r["errors"] else ("ATENÇÃO" if r["warnings"] else "OK")
        ok &= not r["errors"]
        lines += [f"## {r['slug']} — {status}", ""]
        lines += [f"- {k}: {v}" for k, v in r["metrics"].items()]
        lines += [f"- ERRO: {e}" for e in r["errors"]] + [f"- aviso: {w}" for w in r["warnings"]] + [""]
        if (PRIV_BOOKS / r["slug"]).exists():
            (PRIV_BOOKS / r["slug"] / "QUALITY.md").write_text(
                "\n".join([f"# Qualidade — {r['slug']}", ""] + [f"- {k}: {v}" for k, v in r["metrics"].items()] +
                          [f"- ERRO: {e}" for e in r["errors"]] + [f"- aviso: {w}" for w in r["warnings"]]) + "\n", encoding="utf-8")
    ok &= not priv["problems"]
    lines += ["## Privacidade", ""] + ([f"- ERRO: {p}" for p in priv["problems"]] or ["- OK: PDFs e conteúdo convertido ignorados pelo Git; nada privado rastreado."]) + [""]
    lines += ["## Limitações conhecidas", "",
              "- Fórmulas em LaTeX/imagem não viram texto; ficam como imagem da página quando vetoriais.",
              "- Diagramas vetoriais e páginas com tabelas são renderizados como JPG (`assets/`); o texto das tabelas permanece no fluxo, sem Markdown tabular.",
              "- Sem OCR: todos os PDFs têm camada de texto. PDF escaneado exigiria OCR (não implementado).",
              "- Dehifenização usa vocabulário do próprio livro; casos raros podem manter hífen.",
              "- Livros ausentes do lote (King, Grokking Algorithms) não estão na biblioteca.", ""]
    (KB / "QUALITY.md").write_text("\n".join(lines), encoding="utf-8", newline="\n")
    print("\n".join(lines))
    return 0 if ok else 1


def cmd_retrieval_test(_args) -> int:
    qs = load_json(RETRIEVAL_QUERIES)["queries"]
    db = sqlite3.connect(FTS_DB)
    lines = ["# Teste de recuperação", "",
             "Para cada pergunta: caminho hierárquico (tópico → seção) e quantos arquivos/linhas precisam ser carregados.", "",
             "| Pergunta | Tópico | Primeiro ponteiro correto | Posição na lista | Arquivos | Linhas da seção | FTS top-3 inclui? |", "|---|---|---|---|---|---|---|"]
    topics = {t["id"]: t for t in load_json(KB / "topics.json")["topics"]}
    fails = 0
    for q in qs:
        t = topics.get(q["topic"])
        hit = None
        best = None
        rank = 0
        if t:
            for p in t["pointers"]:
                for h in p["hits"]:
                    rank += 1
                    if not re.search(q["expect"], f"{p['book']} {h['chapterTitle']} {h['section']}", re.I):
                        continue
                    man = manifest_of(p["book"])
                    ch = next(c for c in man["chapters"] if c["number"] == h["chapter"])
                    sec = next((x for x in section_ranges(p["book"], ch) if x["title"] == h["section"] and x["page"] == h["page"]), None)
                    best = (sec["end"] - sec["start"] + 1) if sec else 0
                    hit = (p["book"], h)
                    break  # primeiro ponteiro que satisfaz a expectativa, na ordem em que o índice os lista
                if hit:
                    break
        lines_loaded = files = 0
        where = "—"
        if hit:
            man = manifest_of(hit[0])
            ch = next(c for c in man["chapters"] if c["number"] == hit[1]["chapter"])
            files, lines_loaded = 2, best  # INDEX do livro + trecho do capítulo
            where = f"{hit[0]} cap.{ch['number']} > {hit[1]['section']}"
        else:
            fails += 1
        rows = db.execute("SELECT book, chapter_title, section FROM sec WHERE sec MATCH ? ORDER BY bm25(sec,0,0,0,6,0,0,0,1) LIMIT 3",
                          (fts_query(q["fts"]),)).fetchall()
        fts_ok = any(re.search(q["expect"], " ".join(r), re.I) for r in rows)
        lines.append(f"| {q['question']} | `{q['topic']}` | {where} | {rank if hit else '—'} | {files} | {lines_loaded} | {'sim' if fts_ok else 'não'} |")
    lines += ["", f"Perguntas sem ponteiro hierárquico: {fails} de {len(qs)}.", ""]
    (KB / "RETRIEVAL.md").write_text("\n".join(lines), encoding="utf-8", newline="\n")
    print("\n".join(lines))
    return 0 if not fails else 1


def main() -> int:
    ap = argparse.ArgumentParser(prog="kb.py")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("status").set_defaults(fn=cmd_status)
    b = sub.add_parser("build")
    b.add_argument("--slug")
    b.add_argument("--force", action="store_true")
    b.set_defaults(fn=cmd_build)
    sub.add_parser("index").set_defaults(fn=cmd_index)
    sub.add_parser("validate").set_defaults(fn=cmd_validate)
    s = sub.add_parser("search")
    s.add_argument("query")
    s.add_argument("--book")
    s.add_argument("--toc", action="store_true", help="só títulos (sem FTS)")
    s.add_argument("-n", type=int, default=8)
    s.set_defaults(fn=cmd_search)
    sh = sub.add_parser("show")
    sh.add_argument("book")
    sh.add_argument("chapter")
    sh.add_argument("--section")
    sh.add_argument("--lines")
    sh.set_defaults(fn=cmd_show)
    tp = sub.add_parser("topic")
    tp.add_argument("id")
    tp.set_defaults(fn=cmd_topic)
    mp = sub.add_parser("map")
    mp.add_argument("--module")
    mp.add_argument("--level")
    mp.set_defaults(fn=cmd_map)
    sub.add_parser("retrieval-test").set_defaults(fn=cmd_retrieval_test)
    args = ap.parse_args()
    return args.fn(args)


if __name__ == "__main__":
    sys.exit(main())
