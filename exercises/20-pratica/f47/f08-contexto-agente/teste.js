import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";

const texto = readFileSync(path.join(import.meta.dirname, "AGENTS.md"), "utf8");
const codigo = [...texto.matchAll(/`{1,3}(?:sh\n)?([^`]+)`{1,3}/g)].map((m) => m[1]).join("\n");
const nunca = /^## Nunca\s*$([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(texto)?.[1] ?? "";

test("é curto e traz os comandos exatos", () => {
  assert.ok(texto.trim().split("\n").length <= 60);
  for (const re of [/\btest\b/, /lint/, /typecheck|tsc/]) assert.match(codigo, re);
});
test("tem proibições verificáveis", () => {
  assert.ok((nunca.match(/^- .{12,}/gm) ?? []).length >= 3, "a seção ## Nunca precisa de 3 itens");
  assert.match(nunca, /test/i);
  assert.match(nunca, /\.env/);
});
test("mostra onde ficam as coisas, sem frase vazia nem segredo", () => {
  assert.ok(new Set(codigo.match(/[\w.-]+\/[\w./-]*/g) ?? []).size >= 3, "cite 3 caminhos entre crases");
  assert.doesNotMatch(texto, /código limpo|boas práticas|alta qualidade|seja cuidadoso/i);
  assert.doesNotMatch(texto, /(sk|ghp|AKIA)[-_A-Za-z0-9]{12,}|postgres:\/\/\w+:\w+@/);
});
