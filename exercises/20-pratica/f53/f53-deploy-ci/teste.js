import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const texto = readFileSync(path.join(import.meta.dirname, "ci.yml"), "utf8");
const ci = parse(texto) ?? {};
const lista = (v) => [v].flat().filter(Boolean);
const comandos = (job) => (job?.steps ?? []).map((s) => s.run ?? "").join("\n");

test("roda em PR e na main, com permissão mínima", () => {
  assert.ok(ci.on && Object.hasOwn(ci.on, "pull_request"), "falta pull_request");
  assert.deepEqual(lista(ci.on.push?.branches), ["main"]);
  assert.deepEqual(ci.permissions, { contents: "read" });
});
test("testes usam banco de verdade e verificam tudo", () => {
  const banco = ci.jobs?.testes?.services?.postgres;
  assert.match(banco?.image ?? "", /^postgres:\d/);
  assert.match(banco?.options ?? "", /health-cmd/);
  const run = comandos(ci.jobs.testes);
  for (const re of [/npm ci/, /lint/, /typecheck|tsc/, /npm (run )?test/]) assert.match(run, re);
});
test("a imagem depende dos testes e sai só da main, com o commit na etiqueta", () => {
  const job = ci.jobs?.imagem;
  assert.ok(lista(job?.needs).includes("testes"), "imagem precisa de needs: testes");
  assert.match(String(job.if ?? ""), /refs\/heads\/main/);
  assert.match(JSON.stringify(job.steps), /github\.sha/);
});
test("nenhum segredo escrito no arquivo", () => {
  assert.ok(ci.jobs, "escreva os jobs primeiro");
  assert.doesNotMatch(texto, /(password|secret|token)\s*[:=]\s*["']?(?!\$\{\{)[A-Za-z0-9_-]{4,}/i);
});
