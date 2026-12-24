import assert from "node:assert/strict";
import test from "node:test";
import { abrir } from "../../_apoio/tela.js";

import { criarFiltro } from "./exercicio.js";

const dados = [{ title: "a", status: "open" }, { title: "b", status: "in_progress" }, { title: "c", status: "closed" }];
const montar = () => {
  const area = abrir("<section></section>").querySelector("section");
  const api = criarFiltro(area, dados);
  return { api, area, botao: (nome) => [...area.querySelectorAll("button")].find((b) => b.textContent.startsWith(nome)), itens: () => [...area.querySelectorAll("li")].map((li) => li.textContent.trim()) };
};

test("mostra as contagens e começa em Todos", () => {
  const f = montar();
  assert.deepEqual([...f.area.querySelectorAll("button")].map((b) => [b.textContent.trim(), b.getAttribute("aria-pressed")]), [["Todos (3)", "true"], ["Abertos (2)", "false"], ["Fechados (1)", "false"]]);
  assert.deepEqual(f.itens(), ["a", "b", "c"]);
});
test("filtra sem perder o foco", () => {
  const f = montar();
  const botao = f.botao("Abertos");
  botao.focus(); botao.click();
  assert.deepEqual(f.itens(), ["a", "b"]);
  assert.equal(f.area.ownerDocument.activeElement, botao);
  assert.equal(botao.getAttribute("aria-pressed"), "true");
  assert.equal(f.botao("Todos").getAttribute("aria-pressed"), "false");
});
test("dados novos mantêm o filtro", () => {
  const f = montar();
  f.botao("Fechados").click();
  f.api.atualizar([...dados, { title: "d", status: "closed" }]);
  assert.deepEqual(f.itens(), ["c", "d"]);
  assert.equal(f.botao("Fechados").textContent.trim(), "Fechados (2)");
});
