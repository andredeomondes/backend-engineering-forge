import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";

const texto = readFileSync(path.join(import.meta.dirname, "README.en.md"), "utf8");
const secao = (nome) => new RegExp(`^## ${nome}\\s*$([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m").exec(texto)?.[1].trim() ?? "";

test("começa pelo problema", () => {
  const frase = /^# .+\n+([^#\n].+)/.exec(texto)?.[1] ?? "";
  assert.ok(frase.length >= 40 && frase.length <= 200, `frase do problema com ${frase.length} caracteres`);
});
test("tem as seções na ordem, todas com conteúdo", () => {
  const nomes = ["Demo", "Architecture", "Run it", "Results", "A decision", "Limits"];
  assert.deepEqual([...texto.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]).filter((n) => nomes.includes(n)), nomes);
  for (const nome of nomes) assert.ok(secao(nome).length >= 20, `complete ${nome}`);
});
test("diagrama e comando estão no lugar", () => {
  assert.match(secao("Architecture"), /```mermaid/);
  assert.match(secao("Run it"), /```(sh|bash|console)\n.+/);
});
test("resultados medidos, com unidade, e nada por preencher", () => {
  const numeros = secao("Results").match(/\b\d+(?:\.\d+)?\s?(?:ms|s|min|%|MB|GB|USD|users|tickets|requests|lost)\b/g) ?? [];
  assert.ok(numeros.length >= 2, "dê dois números com unidade");
  assert.match(secao("Results"), /measured/i);
  assert.doesNotMatch(texto.replace(/```[\s\S]*?```/g, ""), /TODO|lorem|<[^>]+>/i);
});
