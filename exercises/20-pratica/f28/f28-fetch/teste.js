import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate as respirar } from "node:timers/promises";
import { abrir } from "../../_apoio/tela.js";

import { mostrarChamados } from "./exercicio.js";

const area = () => abrir("<section></section>").querySelector("section");
const responde = (status, corpo) => async () => ({ ok: status < 300, status, json: async () => corpo });

test("carregando e depois a lista, sem interpretar HTML", async () => {
  const el = area();
  const urls = [];
  const fim = mostrarChamados(el, async (url) => { urls.push(url); return responde(200, [{ id: 1, title: "<img src=x>" }, { id: 2, title: "Sem rede" }])(); });
  assert.match(el.textContent, /Carregando/);
  assert.equal(el.getAttribute("aria-busy"), "true");
  await fim;
  assert.deepEqual([...el.querySelectorAll("ul > li")].map((li) => li.textContent.trim()), ["<img src=x>", "Sem rede"]);
  assert.equal(el.querySelector("img"), null);
  assert.equal(el.getAttribute("aria-busy"), "false");
  assert.deepEqual(urls, ["/api/tickets"]);
});
test("lista vazia tem mensagem própria", async () => {
  const el = area();
  await mostrarChamados(el, responde(200, []));
  assert.match(el.textContent, /Nenhum chamado/);
});
test("erro de status e de rede deixam tentar de novo", async () => {
  for (const falha of [responde(500, { error: "x" }), async () => { throw new TypeError("rede"); }]) {
    const el = area();
    let vez = 0;
    await mostrarChamados(el, () => (vez++ === 0 ? falha() : responde(200, [{ id: 1, title: "Voltou" }])()));
    assert.ok(el.querySelector("[role=alert]"));
    [...el.querySelectorAll("button")].find((b) => b.textContent.trim() === "Tentar de novo").click();
    await respirar(); await respirar();
    assert.match(el.textContent, /Voltou/);
    assert.equal(el.querySelector("[role=alert]"), null);
  }
});
