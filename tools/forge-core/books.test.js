import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

import { useTempDatabase } from "./test-helpers.js";

useTempDatabase();
const books = await import("./books.js");
const db = await import("./database.js");
const services = await import("./services.js");
const libraryReady = existsSync(books.BOOKS_DIR);
const options = {
  skip: libraryReady ? false : "biblioteca privada ausente (knowledge/private)",
};

test("lista livros e capítulos sem expor caminhos de arquivo", options, () => {
  const { books: list } = books.listBooks();
  assert.ok(list.length > 0);
  const detail = books.getBook(list[0].slug);
  assert.ok(detail.chapters.length > 0);
  assert.equal("file" in detail.chapters[0], false);
});

test("slug, capítulo e arquivo de imagem inválidos são recusados", options, () => {
  assert.throws(() => books.getBook("../etc"), /inválido/);
  assert.throws(() => books.getBook("nao-existe"), /não encontrado/);
  const slug = books.listBooks().books[0].slug;
  assert.throws(() => books.getChapter(slug, 9999), /não encontrado/);
  assert.throws(() => books.getBookAsset(slug, "../manifest.json"), /inválido/);
});

test("progresso e grifos sobrevivem a backup e restauração", options, () => {
  const slug = books.listBooks().books[0].slug;
  books.setChapterStatus(slug, 1, "lido");
  const saved = books.addHighlight(slug, 1, {
    quote: "texto grifado",
    start: 10,
    end: 23,
    color: "verde",
    note: "nota",
  });
  assert.equal(books.updateHighlight(saved.id, { color: "azul" }).color, "azul");
  assert.equal(books.getChapter(slug, 1).highlights.length, 1);
  const exported = services.exportData();
  assert.equal(exported.bookProgress.length, 1);
  assert.equal(exported.bookHighlights.length, 1);
  db.restoreData(exported);
  assert.equal(books.getChapter(slug, 1).highlights[0].note, "nota");
  assert.equal(books.getChapter(slug, 1).status, "lido");
  books.deleteHighlight(books.getChapter(slug, 1).highlights[0].id);
  assert.equal(books.getChapter(slug, 1).highlights.length, 0);
});

test("grifo com posição ou trecho inválido é recusado", options, () => {
  const slug = books.listBooks().books[0].slug;
  assert.throws(
    () => books.addHighlight(slug, 1, { quote: "", start: 0, end: 1 }),
    /Trecho/,
  );
  assert.throws(
    () => books.addHighlight(slug, 1, { quote: "x", start: 5, end: 5 }),
    /Posição/,
  );
});

test("leituras do módulo vêm do mapa currículo → livros", options, () => {
  const readings = books.readingsFor("f01");
  assert.ok(readings.entries.length > 0);
  assert.ok(readings.entries[0].pointers.length > 0);
  assert.equal(books.readingsFor("js-01", "javascript").module, "f01");
});

test("desenho do capítulo é salvo por idioma, validado e sobrevive a backup", options, () => {
  const slug = books.listBooks().books[0].slug;
  const strokes = [{ c: "#6cb6ff", w: 3, p: [0.1, 20, 0.2, 30] }];
  books.saveDrawing(slug, 1, { lang: "en", zoom: 110, strokes });
  assert.deepEqual(books.getChapter(slug, 1, "en").drawing, { zoom: 110, strokes });
  assert.throws(() => books.saveDrawing(slug, 1, { lang: "en", zoom: 5, strokes }), /Zoom/);
  assert.throws(
    () => books.saveDrawing(slug, 1, { lang: "en", zoom: 110, strokes: [{ c: "x", w: 3, p: [1] }] }),
    /Desenho/,
  );
  const exported = services.exportData();
  db.restoreData(exported);
  assert.equal(books.getChapter(slug, 1, "en").drawing.strokes.length, 1);
  books.saveDrawing(slug, 1, { lang: "en", zoom: 110, strokes: [] });
  assert.equal(books.getChapter(slug, 1, "en").drawing, null);
});
