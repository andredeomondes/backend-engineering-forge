"""PDF -> Markdown por capítulo, com fidelidade ao texto original.

Escolha de ferramenta: PyMuPDF direto (texto, fontes, imagens, sumário do PDF).
O PyMuPDF4LLM 2.0 perdeu os espaços do código (`forpassportinsorted`); a extração
direta preserva texto e indentação. Docling foi descartado por custo em ~8.000
páginas na CPU e porque o PDF já tem camada de texto (sem OCR).
"""
from __future__ import annotations

import collections
import hashlib
import json
import re
import shutil
import unicodedata
from pathlib import Path

import pymupdf

CONVERTER_VERSION = "1.2.0"
MONO = re.compile(r"mono|monl|nimbusmon|cmtt|lmtt|txtt|courier|consol|typewriter|menlo|inconsolata|lucida\s?console|source\s?code|dejavusansmono|ubuntumono|\bcode\b|lmmono", re.I)
SKIP_CHAPTER = re.compile(r"^(cover|copyright( page)?|title page|packt page|table of contents|contents|praise|half title|about the author|colophon|index|--- )", re.I)
LIGATURES = {"ﬀ": "ff", "ﬁ": "fi", "ﬂ": "fl", "ﬃ": "ffi", "ﬄ": "ffl", "­": "", "‐": "-", "‑": "-"}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def slugify(text: str, limit: int = 60) -> str:
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    text = re.sub(r"[^a-zA-Z0-9]+", "-", text).strip("-").lower()
    return text[:limit].strip("-") or "sem-titulo"


def norm(text: str) -> str:
    text = unicodedata.normalize("NFKD", text)
    text = re.sub(r"[^a-zA-Z0-9]+", "", text).lower()
    return text


CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")


def clean(text: str, stats: collections.Counter) -> str:
    for src, dst in LIGATURES.items():
        text = text.replace(src, dst)
    # espaco rigido vira espaco comum; U+037E (ponto e virgula grego) e o ';' codificado errado em alguns PDFs de codigo
    text = text.replace(" ", " ").replace(";", ";")
    if "�" in text:
        # apóstrofo perdido por codificação de fonte (Programmer�s) ou espaço rígido (Improving�the)
        text, n1 = re.subn(r"(?<=[A-Za-z])�(?=(s|t|re|ve|ll|d|m)\b)", "'", text)
        text, n2 = re.subn(r"(?<=[A-Za-z0-9\.,])�(?=[A-Za-z0-9])", " ", text)
        stats["fffd_fixed"] += n1 + n2
        stats["fffd_left"] += text.count("�")
    if CTRL_RE.search(text):
        # legenda "Figure 1.1 <glifo> Titulo": o glifo de fonte de simbolos era um travessao
        text = re.sub(r"((?:Figure|Table|Listing)\s+\d+(?:\.\d+)*)\s*[\x01-\x08]", "\\1 –", text)
        text, n3 = CTRL_RE.subn("�", text)
        stats["symbol_glyphs_lost"] += n3  # simbolos matematicos em fonte Symbol sem mapeamento Unicode
    return text


class Line:
    __slots__ = ("text", "mono", "size", "bold", "x0", "x1", "y0", "y1", "block", "gutter")

    def __init__(self, text, mono, size, bold, bbox, block):
        self.text, self.mono, self.size, self.bold = text, mono, size, bold
        self.x0, self.y0, self.x1, self.y1 = bbox
        self.block = block
        self.gutter = ""


def merge_gutter(lines: list[Line], body_size: float) -> list[Line]:
    """Números de linha de listagens (coluna à esquerda) viram prefixo da linha de código."""
    mono = [l for l in lines if l.mono]
    out = []
    for ln in lines:
        t = ln.text.strip()
        if t.isdigit() and not ln.mono and ln.size <= body_size * 0.8 and mono:
            ymid = (ln.y0 + ln.y1) / 2
            match = next((m for m in mono if abs((m.y0 + m.y1) / 2 - ymid) < 3.5 and m.x0 > ln.x1 - 1), None)
            if match is not None:
                match.gutter = f"{t:>3}  "
                continue
            near = [m for m in mono if abs(m.y0 - ln.y0) < 40 and m.x0 > ln.x1 - 1]
            if near:  # linha numerada vazia dentro da listagem
                empty = Line("", True, ln.size, False, (near[0].x0, ln.y0, near[0].x0, ln.y1), near[0].block)
                empty.gutter = f"{t:>3}  "
                out.append(empty)
                continue
        out.append(ln)
    return out


def page_lines(page, stats) -> list[Line]:
    data = page.get_text("dict", sort=True)
    out: list[Line] = []
    for bi, block in enumerate(data["blocks"]):
        if block["type"] != 0:
            continue
        for line in block["lines"]:
            spans = [s for s in line["spans"] if s["text"] != ""]
            if not spans:
                continue
            raw = "".join(s["text"] for s in spans)
            if not raw.strip():
                continue
            visible = [s for s in spans if s["text"].strip()]
            mono = all(MONO.search(s["font"]) for s in visible)
            size = max(s["size"] for s in visible)
            bold = all(("bold" in s["font"].lower() or s["flags"] & 16) for s in visible)
            if mono:
                raw = raw.replace("­", "-")  # em alguns PDFs o sinal de menos do codigo e um hifen suave
            out.append(Line(clean(raw, stats), mono, size, bold, line["bbox"], bi))
    return out


def detect_boilerplate(doc, sample_every: int = 1) -> set[str]:
    """Linhas repetidas no topo/rodapé (com números normalizados)."""
    counter: collections.Counter = collections.Counter()
    n = 0
    for i in range(0, len(doc), sample_every):
        page = doc[i]
        h = page.rect.height
        seen = set()
        for b in page.get_text("dict")["blocks"]:
            if b["type"] != 0:
                continue
            for ln in b["lines"]:
                text = "".join(sp["text"] for sp in ln["spans"])
                if (ln["bbox"][3] < h * 0.10 or ln["bbox"][1] > h * 0.88) and len(text.strip()) < 120:
                    key = re.sub(r"\d+", "#", " ".join(clean(text, collections.Counter()).split()))
                    if key and key not in seen:
                        seen.add(key)
                        counter[key] += 1
        n += 1
    return {k for k, c in counter.items() if c >= max(6, n * 0.06)}


PRINTED = re.compile(r"(?:^|\|\s*)(\d{1,4}|[ivxlc]{1,6})(?:\s*\||\s*$)", re.I)


def split_page(page, lines: list[Line], boiler: set[str]):
    """Separa corpo, rodapé/cabeçalho e número impresso da página."""
    h = page.rect.height
    body, printed = [], None
    for ln in lines:
        text = ln.text.strip()
        in_zone = ln.y1 < h * 0.10 or ln.y0 > h * 0.88
        if in_zone and len(text) < 120:
            key = re.sub(r"\d+", "#", " ".join(text.split()))
            m = PRINTED.search(text)
            bare = re.fullmatch(r"(\d{1,4}|[ivxlc]{1,6})", text, re.I)
            running = key in boiler or bare or (m and ("|" in text or len(text) < 8))
            if running:
                if m and printed is None:
                    printed = m.group(1)
                continue
        body.append(ln)
    return body, printed


def body_font_size(doc) -> float:
    sizes: collections.Counter = collections.Counter()
    step = max(1, len(doc) // 40)
    for i in range(0, len(doc), step):
        for b in doc[i].get_text("dict")["blocks"]:
            if b["type"] != 0:
                continue
            for ln in b["lines"]:
                for s in ln["spans"]:
                    if not MONO.search(s["font"]):
                        sizes[round(s["size"], 1)] += len(s["text"])
    return sizes.most_common(1)[0][0] if sizes else 10.0


def build_vocab(doc) -> set[str]:
    counts: collections.Counter = collections.Counter()
    step = max(1, len(doc) // 80)
    for i in range(0, len(doc), step):
        counts.update(w.lower() for w in re.findall(r"[A-Za-z]{3,}", doc[i].get_text("text")))
    return {w for w, c in counts.items() if c >= 2}


def join_hyphen(text: str, part: str, vocab: set[str]) -> str:
    m = re.search(r"([A-Za-z]+)-$", text)
    n = re.match(r"([A-Za-z]+)", part)
    if not m or not n:
        return text + " " + part
    a, b = m.group(1), n.group(1)
    if (a + b).lower() in vocab:
        return text[:-1] + part
    if a.lower() in vocab and b.lower() in vocab and len(a) > 2 and len(b) > 2:
        return text + part
    return text[:-1] + part


def render_lines(lines: list[Line], heading_for, consume, stats, body_size: float, fonts_headings: bool, vocab: set[str] = frozenset(), chapter_norm: str = ""):
    """Converte linhas em blocos Markdown. `heading_for(text)` devolve o nível se a linha abre um título do sumário."""
    out: list[str] = []
    i = 0
    para: list[str] = []
    prev = None
    gaps = sorted(b.y0 - a.y1 for a, b in zip(lines, lines[1:]) if 0 <= b.y0 - a.y1 < 30 and not a.mono and not b.mono)
    typical = gaps[len(gaps) // 2] if gaps else 0.0
    threshold = max(typical * 1.45, typical + 3.0)

    def flush():
        nonlocal para
        if para:
            text = ""
            for part in para:
                if not text:
                    text = part
                elif text.endswith("-") and len(text) > 1 and text[-2].isalpha() and part[:1].isalpha():
                    text = join_hyphen(text, part, vocab)  # hifenização de fim de linha
                else:
                    text += " " + part
            out.append(text.strip())
            para = []

    while i < len(lines):
        ln = lines[i]
        # título vindo do sumário
        level = heading_for(ln.text, lines, i)
        if level:
            flush()
            title, consumed = level[1], level[2]
            consume(level[3])
            out.append("#" * level[0] + " " + title)
            i += consumed
            prev = None
            continue
        if fonts_headings and not ln.mono and re.fullmatch(r"\d+(\.\d+)+", ln.text.strip()) and ln.size >= body_size * 1.1 and i + 1 < len(lines) and abs(lines[i + 1].y0 - ln.y0) < 5:
            flush()
            out.append("#" * min(6, ln.text.strip().count(".") + 2) + " " + ln.text.strip() + " " + lines[i + 1].text.strip())
            stats["font_headings"] += 1
            i += 2
            continue
        if fonts_headings and not ln.mono and re.match(r"^\d+(\.\d+)+\s+\S", ln.text.strip()) and len(ln.text) < 100 and (ln.bold or ln.size >= body_size * 1.05):
            flush()
            depth = ln.text.strip().split()[0].count(".") + 1
            out.append("#" * min(6, depth + 1) + " " + ln.text.strip())
            stats["font_headings"] += 1
            i += 1
            continue
        if fonts_headings and not ln.mono and ln.size >= body_size * 1.15 and len(ln.text) < 100 and ln.text.strip()                 and not re.fullmatch(r"chapter\s*\d+", ln.text.strip(), re.I) and norm(ln.text) not in chapter_norm:
            flush()
            lvl = 2 if ln.size >= body_size * 1.5 else 3
            out.append("#" * lvl + " " + ln.text.strip())
            stats["font_headings"] += 1
            i += 1
            continue
        if ln.mono:
            flush()
            block = [ln]
            j = i + 1
            while j < len(lines) and lines[j].mono and not heading_for(lines[j].text, lines, j):
                block.append(lines[j])
                j += 1
            base = min(b.x0 for b in block)
            rows: list[tuple[str, str]] = []  # (gutter, texto)
            last = None
            for b in block:
                text = b.text.rstrip()
                cw = max(1.0, b.size * 0.6)
                if last is not None and abs(b.y0 - last.y0) < 2.0 and b.x0 >= last.x1 - 1:
                    # comentário ou trecho na mesma linha visual
                    prev_g, prev_t = rows[-1]
                    gap = int(round((b.x0 - last.x1) / cw))
                    rows[-1] = (prev_g, prev_t + " " * max(1, gap) + text.lstrip())
                else:
                    if not text.startswith((" ", "\t")):
                        pad = int(round((b.x0 - base) / cw))
                        if pad > 0:
                            text = " " * pad + text
                    rows.append((b.gutter, text))
                last = b
            out.append("```\n" + "\n".join(g + t for g, t in rows) + "\n```")
            stats["code_blocks"] += 1
            i = j
            prev = None
            continue
        if prev is not None:
            gap = ln.y0 - prev.y1
            if gap > threshold or ln.y0 < prev.y0 - 2:
                flush()
        prev = ln
        para.append(ln.text.strip())
        i += 1
    flush()
    return out


def extract_images(page, assets: Path, page_no: int, stats) -> list[tuple[float, str]]:
    found = []
    try:
        infos = page.get_image_info(xrefs=True)
    except Exception:
        return found
    for k, info in enumerate(infos):
        x0, y0, x1, y1 = info["bbox"]
        w, h = x1 - x0, y1 - y0
        xref = info.get("xref")
        if not xref or w < 60 or h < 40 or (w > page.rect.width * 0.98 and h > page.rect.height * 0.98):
            continue
        try:
            pix = pymupdf.Pixmap(page.parent, xref)
            if pix.n - pix.alpha >= 4:
                pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
            name = f"p{page_no:04d}-{k + 1}.png"
            assets.mkdir(parents=True, exist_ok=True)
            pix.save(assets / name)
            found.append((y0, f"![Figura (PDF p. {page_no})](../assets/{name})"))
            stats["images"] += 1
        except Exception:
            stats["image_errors"] += 1
    return found


def vector_heavy(page) -> bool:
    try:
        if page.get_images():
            return False
        strokes = sum(1 for d in page.get_drawings() if any(i[0] in ("l", "c", "qu") for i in d["items"]))
        return strokes >= 12
    except Exception:
        return False


def render_page(page, assets: Path, page_no: int, stats) -> str:
    assets.mkdir(parents=True, exist_ok=True)
    name = f"page-{page_no:04d}.jpg"
    page.get_pixmap(dpi=100).save(assets / name)
    stats["rendered_pages"] += 1
    return f"![Página renderizada (diagrama vetorial, PDF p. {page_no})](../assets/{name})"


def table_markdown(page, stats):
    """Tabelas detectadas por geometria (bordas); devolve [(bbox, markdown)]."""
    try:
        finder = page.find_tables()
    except Exception:
        return []
    result = []
    for tab in finder.tables:
        try:
            rows = tab.extract()
        except Exception:
            continue
        if len(rows) < 2 or not rows[0] or len(rows[0]) < 2:
            continue
        result.append((tab.bbox, ""))
        stats["tables"] += 1
    return result


def build_chapters(doc, book: dict):
    """Capítulos a partir do sumário do PDF (nível configurado)."""
    toc = doc.get_toc()
    level = book.get("chapterLevel", 1)
    n = len(doc)
    tstats: collections.Counter = collections.Counter()
    entries = [(l, clean(t.strip(), tstats), max(1, min(p, n))) for l, t, p in toc if p and p > 0]
    chapters = []
    if book.get("splitParts"):
        # capítulos dentro de "Part N": entradas de nível 2 sob uma Part viram capítulos;
        # a Part vira um capítulo curto (páginas até o primeiro capítulo)
        cand = []
        in_part = False
        for l, t, p in entries:
            if l == 1:
                in_part = bool(re.match(r"Part\s+[IVX\d]+", t))
                cand.append((l, t, p, True))
            elif l == 2 and in_part:
                cand.append((l, t, p, True))
            else:
                cand.append((l, t, p, False))
        starts = [x for x in cand if x[3]]
        for i, (l, t, p, _) in enumerate(starts):
            end = starts[i + 1][2] if i + 1 < len(starts) else n + 1
            kids = []
            for l2, t2, p2, c2 in cand[cand.index((l, t, p, True)) + 1:]:
                if c2:
                    break
                kids.append((l2, t2, p2))
            chapters.append({"title": t, "start": p, "end": max(p, end - 1) if end > p else p,
                             "children": [(k[0] - (1 if l == 2 else 0), k[1], k[2]) for k in kids]})
        return chapters
    for idx, (l, t, p) in enumerate(entries):
        if l != level:
            continue
        # fim = início da próxima entrada com nível <= level (ou do próximo capítulo)
        end = n + 1
        for l2, t2, p2 in entries[idx + 1:]:
            if l2 <= level:
                end = p2
                break
        children = []
        for l2, t2, p2 in entries[idx + 1:]:
            if l2 <= level:
                break
            children.append((l2, t2, p2))
        chapters.append({"title": t, "start": p, "end": max(p, end - 1) if end > p else p, "children": children})
    # remove capítulos que dividem a mesma página inicial com o próximo (mantém ordem)
    return chapters


def chapter_title_from_page(doc, ch):
    """Para PDFs com sumário pobre (ex.: 'Chapter 1'): lê o título na primeira página."""
    page = doc[ch["start"] - 1]
    lines = [l.strip() for l in page.get_text("text").splitlines() if l.strip()]
    for i, l in enumerate(lines[:6]):
        if re.fullmatch(r"(chapter )?\d+", l, re.I) and i + 1 < len(lines):
            return f"{l} {lines[i + 1]}"
    return ch["title"]


def convert_book(pdf: Path, book: dict, out_dir: Path, progress=print) -> dict:
    doc = pymupdf.open(pdf)
    stats: collections.Counter = collections.Counter()
    tmp = out_dir.with_name(out_dir.name + ".tmp")
    if tmp.exists():
        shutil.rmtree(tmp)
    (tmp / "chapters").mkdir(parents=True)
    assets = tmp / "assets"
    boiler = detect_boilerplate(doc, sample_every=max(1, len(doc) // 300))
    body_size = body_font_size(doc)
    fonts_headings = bool(book.get("headingsFromFonts"))
    vocab = build_vocab(doc)
    chapters = build_chapters(doc, book)
    manifest_chapters = []
    number = 0
    for ch in chapters:
        if SKIP_CHAPTER.match(ch["title"]):
            stats["chapters_skipped"] += 1
            continue
        number += 1
        if re.fullmatch(r"Chapter \d+", ch["title"]):
            ch["title"] = chapter_title_from_page(doc, ch)
        slug = f"{number:02d}-{slugify(re.sub(r'^[0-9]+[.\s]+', '', ch['title']))}"
        children = sorted(ch["children"], key=lambda c: c[2])
        pending = [(l, t, p) for l, t, p in children]
        sections = [{"level": 1, "title": ch["title"], "page": ch["start"], "line": 1}]
        md: list[str] = [f"# {ch['title']}", ""]
        line_no = 3
        printed_first = printed_last = None
        clevel = book.get("chapterLevel", 1)
        for pno in range(ch["start"], ch["end"] + 1):
            page = doc[pno - 1]
            lines = merge_gutter(page_lines(page, stats), body_size)
            lines, printed = split_page(page, lines, boiler)
            printed_first = printed_first or printed
            printed_last = printed or printed_last
            tables = table_markdown(page, stats) if len(page.get_drawings()) >= 6 else []
            if tables:
                stats.setdefault("table_pages", []).append(pno)
            here = [c for c in pending if c[2] == pno]

            def heading_for(text, all_lines, i, here=here):
                for c in here:
                    target = norm(re.sub(r"^\d+(\.\d+)*\.?\s*", "", c[1]))
                    if not target:
                        continue
                    acc = ""
                    for k in range(i, min(i + 3, len(all_lines))):
                        acc += norm(re.sub(r"^\d+(\.\d+)*\.?\s*", "", all_lines[k].text) if k == i else all_lines[k].text)
                        if acc == target or (len(acc) >= len(target) and acc.startswith(target) and len(target) >= 6):
                            return (min(6, c[0] - clevel + 1), c[1], k - i + 1, c)
                return None

            def consume(c, here=here):
                if c in here:
                    here.remove(c)
                    pending.remove(c)

            blocks = render_lines(lines, heading_for, consume, stats, body_size, fonts_headings, vocab, norm(ch["title"]))
            # títulos do sumário que não foram achados no texto entram no topo da página, em ordem
            missed = [f"{'#' * min(6, max(2, c[0] - clevel + 1))} {c[1]}" for c in here]
            stats["headings_not_found"] += len(here)
            for c in here:
                pending.remove(c)
            figs = extract_images(page, assets, pno, stats)
            if not figs and vector_heavy(page):
                figs = [(page.rect.height, render_page(page, assets, pno, stats))]
            md.append(f"<!-- pdf-page: {pno}" + (f" printed: {printed}" if printed else "") + " -->")
            md.extend(missed)
            md.extend(blocks)
            if tables and not figs:
                figs = [(page.rect.height, render_page(page, assets, pno, stats))]
            md.extend(f for _, f in sorted(figs))
            md.append("")
        text = "\n\n".join(m for m in md if m is not None)
        text = re.sub(r"\n{3,}", "\n\n", text).rstrip() + "\n"
        (tmp / "chapters" / f"{slug}.md").write_text(text, encoding="utf-8", newline="\n")
        # seções (linhas dos títulos no arquivo final)
        file_lines = text.split("\n")
        secs = []
        for idx, row in enumerate(file_lines, 1):
            m = re.match(r"^(#{1,6}) (.+)$", row)
            if m:
                pg = None
                for back in range(idx - 1, -1, -1):
                    mp = re.match(r"<!-- pdf-page: (\d+)", file_lines[back])
                    if mp:
                        pg = int(mp.group(1))
                        break
                pg = pg or ch["start"]
                secs.append({"level": len(m.group(1)), "title": m.group(2), "line": idx, "page": pg})
        manifest_chapters.append({
            "number": number, "slug": slug, "title": ch["title"], "file": f"chapters/{slug}.md",
            "pdfPages": [ch["start"], ch["end"]], "printedPages": [printed_first, printed_last],
            "chars": len(text), "sections": secs,
            "sha256": hashlib.sha256(text.encode("utf-8")).hexdigest(),
        })
        progress(f"  cap {number:02d} {ch['title'][:50]} (pp. {ch['start']}-{ch['end']}, {len(text) // 1024} KB)")
    manifest = {
        "converter": "forge-knowledge/pymupdf", "converterVersion": CONVERTER_VERSION,
        "pymupdf": pymupdf.__version__ if hasattr(pymupdf, "__version__") else pymupdf.version[0],
        "sourceFile": pdf.name, "sourceSha256": sha256_file(pdf), "pages": len(doc),
        "bodyFontSize": body_size, "boilerplateLines": sorted(boiler)[:20],
        "chapters": manifest_chapters, "stats": dict(stats),
    }
    (tmp / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    if out_dir.exists():
        shutil.rmtree(out_dir)
    tmp.rename(out_dir)
    return manifest
