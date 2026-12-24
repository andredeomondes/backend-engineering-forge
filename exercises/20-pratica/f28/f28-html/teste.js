import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { abrir } from "../../_apoio/tela.js";

const doc = abrir(readFileSync(path.join(import.meta.dirname, "pagina.html"), "utf8"));
const todos = (seletor) => [...doc.querySelectorAll(seletor)];

test("documento com idioma, título e viewport", () => {
  assert.equal(doc.documentElement.lang, "pt-BR");
  assert.ok(doc.title.trim());
  assert.match(doc.querySelector('meta[name="viewport"]')?.content ?? "", /width=device-width/);
});
test("marcos e um só título principal", () => {
  assert.ok(doc.querySelector("header nav"));
  assert.equal(todos("main").length, 1);
  assert.deepEqual(todos("h1").map((h) => h.textContent.trim()), ["Chamados"]);
});
test("cada chamado é um article numa lista", () => {
  const itens = todos("main ul > li > article, main ol > li > article");
  assert.ok(itens.length >= 2);
  for (const item of itens) {
    assert.ok(item.querySelector("h2")?.textContent.trim(), "falta o h2");
    assert.match(item.querySelector("time")?.getAttribute("datetime") ?? "", /^\d{4}-\d{2}-\d{2}/);
    const link = item.querySelector("a[href]");
    assert.ok(link && !/^(clique|aqui|ver|ver mais|saiba mais)/i.test(link.textContent.trim().replace(/^ver chamado.*/i, "ok")), "o texto do link precisa fazer sentido sozinho");
  }
});
test("abrir chamado é um botão de verdade", () => {
  const botao = todos("button").find((b) => b.textContent.trim() === "Abrir chamado");
  assert.ok(botao);
  assert.equal(botao.getAttribute("type"), "button");
});
