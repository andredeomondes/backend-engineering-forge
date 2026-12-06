import assert from "node:assert/strict";
import test from "node:test";

import { loadLibrary, readingsFor, validateLibrary } from "./library.js";
import { loadTrailContent } from "./trail-content.js";

const trail = loadTrailContent();
const nodeIds = new Set(trail.nodes.map((node) => node.id));

test("biblioteca é válida e todo livro aponta para módulo existente", () => {
  const library = loadLibrary(trail);
  assert.ok(library.books.length >= 30);
  assert.ok(library.resources.every((resource) => resource.url.startsWith("https://")));
});

test("módulo de C lista leituras essenciais e o CS50", () => {
  const { books, resources } = readingsFor(loadLibrary(trail), "f37");
  assert.equal(books[0].priority, "essential");
  assert.ok(resources.some((resource) => resource.id === "cs50"));
});

test("biblioteca recusa módulo desconhecido e prioridade inválida", () => {
  const base = structuredClone(loadLibrary(trail));
  base.books[0].readings[0].module = "f999";
  assert.throws(() => validateLibrary(base, nodeIds), /módulo desconhecido/);
  const bad = structuredClone(loadLibrary(trail));
  bad.books[0].readings[0].priority = "obrigatorio";
  assert.throws(() => validateLibrary(bad, nodeIds), /prioridade inválida/);
});
