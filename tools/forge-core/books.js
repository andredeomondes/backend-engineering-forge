// Livros técnicos (biblioteca privada em knowledge/private/books): leitura, progresso, grifos e leituras por módulo.
// O texto dos livros nunca sai da máquina: este módulo só lê arquivos locais e guarda progresso e grifos no SQLite.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { getDatabase } from "./database.js";
import { WORKSPACE_ROOT } from "./paths.js";
import { loadTrailContent } from "./trail-content.js";

export const BOOKS_DIR = path.join(WORKSPACE_ROOT, "knowledge", "private", "books");
const CURRICULUM_MAP = path.join(WORKSPACE_ROOT, "knowledge", "curriculum-map.json");
const CATALOG_PT = readJson(path.join(WORKSPACE_ROOT, "knowledge", "catalog.pt-BR.json"));
const SLUG = /^[a-z0-9][a-z0-9-]{0,63}$/;
const ASSET = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
const COLORS = ["amarelo", "verde", "azul", "rosa"];
const WORDS_PER_MINUTE = 200;

/** Módulo da trilha que cada trilha de unidades de código alimenta. */
const TRACK_MODULE = {
  javascript: "f01",
  typescript: "f06",
  node: "f09",
  sql: "f03",
  dsa: "f12",
  java: "f02",
};
/** Sem pontos específicos no mapa, sugere o livro inteiro mais próximo do tema. */
const NODE_BOOKS = {
  f00: ["computer-networking"],
  f01: ["eloquent-javascript"],
  f03: ["ddia"],
  f06: ["effective-typescript"],
  f08: ["ai-engineering", "hands-on-llms"],
  f09: ["nodejs-design-patterns"],
  f12: ["sicp-javascript"],
  f28: ["eloquent-javascript"],
  f31: ["effective-typescript"],
};

function assertSlug(slug) {
  if (typeof slug !== "string" || !SLUG.test(slug)) throw new Error("Livro inválido.");
  const dir = path.join(BOOKS_DIR, slug);
  if (!existsSync(path.join(dir, "manifest.json")))
    throw new Error("Livro não encontrado.");
  return dir;
}

function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"));
}

function loadBook(slug) {
  const dir = assertSlug(slug);
  const meta = readJson(path.join(dir, "metadata.json"));
  const manifest = readJson(path.join(dir, "manifest.json"));
  const localized = CATALOG_PT.books[slug];
  const originalPortuguese = isPortuguese(meta);
  const chapters = manifest.chapters.map((chapter) => {
    const translation = translationFile(dir, chapter);
    const translated = !originalPortuguese && existsSync(translation);
    let title = chapter.titlePt ?? localized?.chapters[chapter.title];
    if (!title && translated) {
      const markdown = readFileSync(translation, "utf8").replace(/^\uFEFF/, "");
      title = /^# ([^\r\n]+)/m.exec(markdown)?.[1];
    }
    return {
      number: chapter.number,
      title: title ?? chapter.title,
      file: chapter.file,
      translated: originalPortuguese || translated,
      pdfPages: chapter.pdfPages,
      printedPages: chapter.printedPages,
      minutes: Math.max(1, Math.round((chapter.chars ?? 0) / 5 / WORDS_PER_MINUTE)),
    };
  });
  return {
    dir,
    meta: {
      ...meta,
      title: meta.titlePt ?? (originalPortuguese ? meta.title : localized?.title ?? meta.title),
      edition: (originalPortuguese ? null : localized?.edition) ?? meta.edition,
    },
    chapters,
  };
}

function isPortuguese(meta) {
  return /^pt(?:-|$)/i.test(meta.language ?? "");
}

function statuses(slug) {
  const rows = getDatabase()
    .prepare("SELECT chapter, status FROM book_progress WHERE book = ?")
    .all(slug);
  return new Map(rows.map((row) => [row.chapter, row.status]));
}

function summarize(slug, meta, chapters) {
  const done = statuses(slug);
  return {
    slug,
    title: meta.title,
    authors: meta.authors ?? [],
    area: meta.area ?? "",
    edition: meta.edition ?? "",
    pages: meta.pages ?? 0,
    chapterCount: chapters.length,
    translatedChapters: chapters.filter((chapter) => chapter.translated).length,
    read: [...done.values()].filter((status) => status === "lido").length,
    skipped: [...done.values()].filter((status) => status === "pulado").length,
  };
}

export function listBooks() {
  if (!existsSync(BOOKS_DIR)) return { available: false, books: [] };
  const books = [];
  for (const entry of readdirSync(BOOKS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() || !SLUG.test(entry.name)) continue;
    try {
      const { meta, chapters } = loadBook(entry.name);
      books.push(summarize(entry.name, meta, chapters));
    } catch {
      // livro ainda não convertido por completo: fica de fora da lista
    }
  }
  books.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
  return { available: books.length > 0, books };
}

export function getBook(slug) {
  const { meta, chapters } = loadBook(slug);
  const done = statuses(slug);
  const counts = new Map(
    getDatabase()
      .prepare(
        "SELECT chapter, COUNT(*) AS total FROM book_highlights WHERE book = ? GROUP BY chapter",
      )
      .all(slug)
      .map((row) => [row.chapter, row.total]),
  );
  return {
    ...summarize(slug, meta, chapters),
    chapters: chapters.map(({ file: _file, ...chapter }) => ({
      ...chapter,
      status: done.get(chapter.number) ?? null,
      highlights: counts.get(chapter.number) ?? 0,
    })),
  };
}

function translationFile(dir, chapter) {
  return path.join(dir, "translations", "pt", path.basename(chapter.file));
}

const INK = ["#f7c948", "#7bd88f", "#6cb6ff", "#ff7b9c", "#f2f2f2"];
const MAX_STROKES = 1500;
const MAX_POINTS = 6000;

function readDrawing(slug, number, lang) {
  const row = getDatabase()
    .prepare("SELECT zoom, strokes FROM book_drawings WHERE book = ? AND chapter = ? AND lang = ?")
    .get(slug, number, lang);
  if (!row) return null;
  try {
    return { zoom: row.zoom, strokes: JSON.parse(row.strokes) };
  } catch {
    return null;
  }
}

export function saveDrawing(slug, number, body) {
  const { chapters } = loadBook(slug);
  if (!chapters.some((entry) => entry.number === Number(number)))
    throw new Error("Capítulo não encontrado.");
  const lang = body?.lang === "pt" ? "pt" : "en";
  const zoom = Number(body?.zoom);
  if (!Number.isInteger(zoom) || zoom < 50 || zoom > 300) throw new Error("Zoom inválido.");
  if (!Array.isArray(body?.strokes) || body.strokes.length > MAX_STROKES)
    throw new Error("Desenho inválido.");
  const strokes = body.strokes.map((stroke) => {
    const points = Array.isArray(stroke?.p) ? stroke.p : [];
    if (points.length % 2 || points.length > MAX_POINTS * 2 || !points.every(Number.isFinite))
      throw new Error("Desenho inválido.");
    return {
      c: INK.includes(stroke.c) ? stroke.c : INK[0],
      w: Math.min(24, Math.max(1, Number(stroke.w) || 3)),
      p: points.map((value) => Math.round(value * 1000) / 1000),
    };
  });
  const db = getDatabase();
  if (!strokes.length) {
    db.prepare("DELETE FROM book_drawings WHERE book = ? AND chapter = ? AND lang = ?").run(slug, Number(number), lang);
    return { saved: true };
  }
  db.prepare(
    `INSERT INTO book_drawings (book, chapter, lang, zoom, strokes, updated_at) VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(book, chapter, lang) DO UPDATE SET zoom = excluded.zoom, strokes = excluded.strokes, updated_at = CURRENT_TIMESTAMP`,
  ).run(slug, Number(number), lang, zoom, JSON.stringify(strokes));
  return { saved: true };
}

function highlightRow(row) {
  return {
    id: row.id,
    quote: row.quote,
    start: row.start_offset,
    end: row.end_offset,
    color: row.color,
    note: row.note,
    createdAt: row.created_at,
  };
}

export function getChapter(slug, number, lang = "pt") {
  const { dir, meta, chapters } = loadBook(slug);
  const chapter = chapters.find((entry) => entry.number === Number(number));
  if (!chapter) throw new Error("Capítulo não encontrado.");
  const file = path.join(dir, chapter.file);
  if (!file.startsWith(dir + path.sep) || !existsSync(file))
    throw new Error("Capítulo não encontrado.");
  const translation = translationFile(dir, chapter);
  const originalPortuguese = isPortuguese(meta);
  const useTranslation = !originalPortuguese && lang === "pt" && chapter.translated;
  const readingLanguage = originalPortuguese || useTranslation ? "pt" : "en";
  const markdown = readFileSync(useTranslation ? translation : file, "utf8")
    .replace(
      /<!-- pdf-page: (\d+)(?: printed: ([^ ]+))? -->/g,
      (_m, pdf, printed) => `\n\n%%PAGINA:${pdf}|${printed ?? pdf}%%\n\n`,
    )
    .replace(
      /\]\(\.\.\/assets\/([^)]+)\)/g,
      (_m, file) => `](/api/books/${slug}/assets/${encodeURIComponent(file)})`,
    );
  const highlights = getDatabase()
    .prepare(
      "SELECT * FROM book_highlights WHERE book = ? AND chapter = ? AND lang = ? ORDER BY start_offset",
    )
    .all(slug, chapter.number, readingLanguage)
    .map(highlightRow);
  const index = chapters.findIndex((entry) => entry.number === chapter.number);
  return {
    book: { slug, title: meta.title },
    chapter: {
      number: chapter.number,
      title: chapter.title,
      pdfPages: chapter.pdfPages,
      printedPages: chapter.printedPages,
      minutes: chapter.minutes,
    },
    previous: chapters[index - 1]
      ? { number: chapters[index - 1].number, title: chapters[index - 1].title }
      : null,
    next: chapters[index + 1]
      ? { number: chapters[index + 1].number, title: chapters[index + 1].title }
      : null,
    status: statuses(slug).get(chapter.number) ?? null,
    lang: readingLanguage,
    drawing: readDrawing(slug, chapter.number, readingLanguage),
    translated: chapter.translated,
    englishAvailable: !originalPortuguese,
    markdown,
    highlights,
  };
}

export function getBookAsset(slug, file) {
  const dir = assertSlug(slug);
  if (typeof file !== "string" || !ASSET.test(file)) throw new Error("Arquivo inválido.");
  const target = path.join(dir, "assets", file);
  if (!existsSync(target)) throw new Error("Arquivo não encontrado.");
  return target;
}

export function setChapterStatus(slug, number, status) {
  const { chapters } = loadBook(slug);
  if (!chapters.some((entry) => entry.number === Number(number)))
    throw new Error("Capítulo não encontrado.");
  const db = getDatabase();
  if (status === null || status === "") {
    db.prepare("DELETE FROM book_progress WHERE book = ? AND chapter = ?").run(
      slug,
      Number(number),
    );
    return { status: null };
  }
  if (!["lido", "pulado"].includes(status)) throw new Error("Status inválido.");
  db.prepare(
    `INSERT INTO book_progress (book, chapter, status, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(book, chapter) DO UPDATE SET status = excluded.status, updated_at = CURRENT_TIMESTAMP`,
  ).run(slug, Number(number), status);
  return { status };
}

function cleanHighlight(body) {
  const quote = String(body?.quote ?? "").trim();
  const start = Number(body?.start);
  const end = Number(body?.end);
  if (!quote || quote.length > 5000) throw new Error("Trecho inválido.");
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start)
    throw new Error("Posição inválida.");
  const color = COLORS.includes(body?.color) ? body.color : "amarelo";
  const note = String(body?.note ?? "").slice(0, 5000);
  const lang = body?.lang === "pt" ? "pt" : "en";
  return { quote, start, end, color, note, lang };
}

export function addHighlight(slug, number, body) {
  const { chapters } = loadBook(slug);
  if (!chapters.some((entry) => entry.number === Number(number)))
    throw new Error("Capítulo não encontrado.");
  const { quote, start, end, color, note, lang } = cleanHighlight(body);
  const result = getDatabase()
    .prepare(
      "INSERT INTO book_highlights (book, chapter, quote, start_offset, end_offset, color, note, lang) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(slug, Number(number), quote, start, end, color, note, lang);
  return highlightRow(
    getDatabase()
      .prepare("SELECT * FROM book_highlights WHERE id = ?")
      .get(Number(result.lastInsertRowid)),
  );
}

export function updateHighlight(id, body) {
  const db = getDatabase();
  const row = db.prepare("SELECT * FROM book_highlights WHERE id = ?").get(Number(id));
  if (!row) throw new Error("Grifo não encontrado.");
  const color =
    body?.color === undefined
      ? row.color
      : COLORS.includes(body.color)
        ? body.color
        : row.color;
  const note = body?.note === undefined ? row.note : String(body.note).slice(0, 5000);
  // A citação só é preenchida quando falta (grifo sincronizado de outro computador).
  const quote =
    !row.quote && typeof body?.quote === "string" ? body.quote.trim().slice(0, 5000) : row.quote;
  db.prepare("UPDATE book_highlights SET color = ?, note = ?, quote = ? WHERE id = ?").run(
    color,
    note,
    quote,
    row.id,
  );
  return highlightRow(
    db.prepare("SELECT * FROM book_highlights WHERE id = ?").get(row.id),
  );
}

export function deleteHighlight(id) {
  const result = getDatabase()
    .prepare("DELETE FROM book_highlights WHERE id = ?")
    .run(Number(id));
  if (!result.changes) throw new Error("Grifo não encontrado.");
  return { deleted: true };
}

export function listHighlights(slug) {
  assertSlug(slug);
  return getDatabase()
    .prepare(
      "SELECT * FROM book_highlights WHERE book = ? ORDER BY chapter, start_offset",
    )
    .all(slug)
    .map((row) => ({ ...highlightRow(row), chapter: row.chapter }));
}

export function exportBookData() {
  const db = getDatabase();
  return {
    bookProgress: db
      .prepare(
        "SELECT book, chapter, status, updated_at AS updatedAt FROM book_progress ORDER BY book, chapter",
      )
      .all(),
    bookDrawings: db
      .prepare("SELECT book, chapter, lang, zoom, strokes FROM book_drawings ORDER BY book, chapter")
      .all(),
    bookHighlights: db
      .prepare(
        "SELECT book, chapter, quote, start_offset AS start, end_offset AS end, color, note, created_at AS createdAt, lang FROM book_highlights ORDER BY id",
      )
      .all(),
  };
}

function moduleFor(id) {
  if (Object.hasOwn(TRACK_MODULE, id)) return TRACK_MODULE[id];
  for (const node of loadTrailContent().nodes) {
    if (node.id === id || node.items.some((item) => item.id === id)) return node.id;
  }
  return null;
}

/**
 * Leituras recomendadas para um item da trilha, nó (f00…), trilha de unidades (javascript…) ou unidade (js-01).
 * Devolve os pontos do mapa currículo → livros, com o estado de cada capítulo, ou, na falta deles, livros inteiros.
 */
export function readingsFor(id, unitTrack) {
  if (typeof id !== "string" || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(id))
    throw new Error("Item inválido.");
  const module = (unitTrack && TRACK_MODULE[unitTrack]) || moduleFor(id);
  const available = listBooks();
  const titles = new Map(available.books.map((book) => [book.slug, book.title]));
  if (!module || !available.available)
    return { module, available: available.available, entries: [], books: [] };
  const map = existsSync(CURRICULUM_MAP) ? readJson(CURRICULUM_MAP) : { entries: [] };
  const entries = map.entries
    .filter((entry) => entry.module === module && titles.has(entry.book))
    .map((entry) => {
      const done = statuses(entry.book);
      const { chapters } = loadBook(entry.book);
      const chapterTitles = new Map(chapters.map((chapter) => [chapter.number, chapter.title]));
      return {
        topic: entry.topic,
        competency: entry.competency,
        application: entry.application,
        priority: entry.priority,
        book: entry.book,
        bookTitle: titles.get(entry.book),
        pointers: entry.pointers.map((pointer) => ({
          chapter: pointer.chapter,
          chapterTitle: chapterTitles.get(pointer.chapter) ?? pointer.chapterTitle,
          section: CATALOG_PT.sections[pointer.section] ?? pointer.section ?? null,
          originalSection: pointer.section ?? null,
          page: pointer.page ?? null,
          printedPages: pointer.printedPages ?? null,
          status: done.get(pointer.chapter) ?? null,
        })),
      };
    });
  const books = (NODE_BOOKS[module] ?? [])
    .filter((slug) => titles.has(slug))
    .map((slug) => ({ slug, title: titles.get(slug) }));
  return { module, available: true, entries, books };
}
