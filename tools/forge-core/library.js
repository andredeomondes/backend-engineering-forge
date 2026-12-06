import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";

import { TRAIL_PATH } from "./paths.js";

const LIBRARY_PATH = join(dirname(TRAIL_PATH), "biblioteca.json");
const PRIORITIES = ["essential", "recommended", "complementary", "academic"];
const AREAS = ["programming", "cs", "software", "python-ai", "production"];

function fail(message) {
  throw new Error(`biblioteca.json inválida: ${message}`);
}

export function validateLibrary(raw, nodeIds) {
  if (!raw || !Array.isArray(raw.books) || !Array.isArray(raw.resources))
    fail("esperado { books: [], resources: [] }");
  const ids = new Set();
  const known = (id, where) => {
    if (!nodeIds.has(id)) fail(`${where} referencia módulo desconhecido: ${id}`);
  };
  for (const book of raw.books) {
    if (!book?.id || !book.title || !book.author) fail("livro sem id, título ou autor");
    if (ids.has(book.id)) fail(`id duplicado: ${book.id}`);
    ids.add(book.id);
    if (!AREAS.includes(book.area)) fail(`${book.id}: área inválida`);
    if (!Array.isArray(book.readings) || book.readings.length === 0)
      fail(`${book.id}: sem módulos associados`);
    for (const reading of book.readings) {
      known(reading.module, book.id);
      if (!PRIORITIES.includes(reading.priority)) fail(`${book.id}: prioridade inválida`);
      if (!Array.isArray(reading.topics) || reading.topics.length === 0)
        fail(`${book.id}: leitura sem assuntos`);
    }
  }
  for (const resource of raw.resources) {
    if (!resource?.id || !resource.title || !/^https:\/\//.test(resource.url ?? ""))
      fail(`recurso inválido: ${resource?.id}`);
    if (ids.has(resource.id)) fail(`id duplicado: ${resource.id}`);
    ids.add(resource.id);
    if (!PRIORITIES.includes(resource.priority)) fail(`${resource.id}: prioridade inválida`);
    for (const module of resource.modules ?? []) known(module, resource.id);
  }
  return raw;
}

export function loadLibrary(trailContent) {
  const nodeIds = new Set(trailContent.nodes.map((node) => node.id));
  return validateLibrary(JSON.parse(readFileSync(LIBRARY_PATH, "utf8")), nodeIds);
}

// Leituras e recursos de um módulo (fase) da trilha, mais importantes primeiro.
export function readingsFor(library, nodeId) {
  const rank = (priority) => PRIORITIES.indexOf(priority);
  return {
    books: library.books
      .flatMap((book) =>
        book.readings
          .filter((reading) => reading.module === nodeId)
          .map((reading) => ({ id: book.id, title: book.title, author: book.author, ...reading })),
      )
      .sort((a, b) => rank(a.priority) - rank(b.priority)),
    resources: library.resources
      .filter((resource) => resource.modules?.includes(nodeId))
      .sort((a, b) => rank(a.priority) - rank(b.priority)),
  };
}
