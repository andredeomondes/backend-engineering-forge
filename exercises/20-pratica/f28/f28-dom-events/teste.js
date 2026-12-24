import assert from "node:assert/strict";
import test from "node:test";
import { abrir } from "../../_apoio/tela.js";

import { ligarLista } from "./exercicio.js";

const item = (id) => `<li data-id="${id}"><span class=t>Chamado ${id}</span><button type=button data-acao=assumir><i>*</i> Assumir</button></li>`;
const montar = () => {
  const ul = abrir(`<ul>${item(7)}${item(8)}</ul>`).querySelector("ul");
  const vistos = [];
  return { ul, vistos, desligar: ligarLista(ul, (id) => vistos.push(id)) };
};

test("clique no botão ou no ícone assume uma vez", () => {
  const { ul, vistos } = montar();
  const [a, b] = ul.querySelectorAll("button");
  a.click(); a.click(); b.querySelector("i").click();
  assert.deepEqual(vistos, [7, 8]);
  assert.equal(a.disabled, true);
  assert.equal(b.textContent.trim(), "Assumido");
});
test("clique no texto não faz nada", () => {
  const { ul, vistos } = montar();
  ul.querySelector(".t").click();
  assert.deepEqual(vistos, []);
});
test("item novo funciona, e desligar para tudo", () => {
  const { ul, vistos, desligar } = montar();
  ul.insertAdjacentHTML("beforeend", item(9));
  ul.querySelector("li:last-child button").click();
  desligar();
  ul.querySelector("button").click();
  assert.deepEqual(vistos, [9]);
});
