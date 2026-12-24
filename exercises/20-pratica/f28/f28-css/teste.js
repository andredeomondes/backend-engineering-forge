import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";

const css = readFileSync(path.join(import.meta.dirname, "estilo.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");
const regra = (seletor) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => m[1].split(",").some((s) => s.trim() === seletor)).map((m) => m[2]).join(";");
const cor = (nome) => new RegExp(`--${nome}: ?(#[0-9a-f]{6})`, "i").exec(regra(":root"))?.[1];
const luz = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const contraste = (a, b) => { const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test("tamanho previsível e título que não estoura", () => {
  assert.match(css, /\*[^{]*\{[^}]*box-sizing: ?border-box/);
  assert.match(regra(".titulo"), /overflow-wrap: ?(anywhere|break-word)/);
});
test("texto legível: contraste de 4,5 ou mais", () => {
  for (const nome of ["fundo", "texto", "suave", "destaque"]) assert.ok(cor(nome), `falta --${nome} em #rrggbb no :root`);
  for (const nome of ["texto", "suave"]) assert.ok(contraste(cor(nome), cor("fundo")) >= 4.5, `--${nome}: ${contraste(cor(nome), cor("fundo")).toFixed(2)}`);
});
test("grade que se adapta sem estourar a tela", () => {
  const lista = regra(".lista");
  assert.match(lista, /display: ?grid/);
  assert.match(lista, /repeat\( ?auto-fi(ll|t), ?minmax\( ?min\([^)]*100%[^)]*\), ?1fr ?\) ?\)/);
  assert.match(lista, /gap:/);
});
test("foco visível e respeito a quem evita movimento", () => {
  assert.match(css, /:focus-visible ?\{[^}]*outline: ?(?!none|0)/);
  assert.doesNotMatch(css, /outline: ?(none|0)\b/);
  assert.match(css, /@media \(prefers-reduced-motion: ?reduce\)/);
});
