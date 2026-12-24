import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate as respirar } from "node:timers/promises";
import { abrir } from "../../_apoio/tela.js";

import { ligarFormulario } from "./exercicio.js";

function montar(resposta = async () => {}) {
  const doc = abrir(`<form novalidate><label for=titulo>Título</label><input id=titulo name=title aria-describedby=titulo-erro><p id=titulo-erro role=alert></p><button>Abrir chamado</button><p role=status></p></form>`);
  const form = doc.querySelector("form");
  const pedidos = [];
  ligarFormulario(form, (dado) => { pedidos.push(dado); return resposta(); });
  return { doc, form, pedidos, campo: form.elements.title, erro: doc.querySelector("#titulo-erro"), aviso: doc.querySelector("[role=status]"), botao: doc.querySelector("button"),
    async mandar(texto) { form.elements.title.value = texto; form.requestSubmit(); await respirar(); } };
}

test("inválido: explica, marca o campo e leva o foco", async () => {
  for (const texto of ["   ", "a".repeat(81)]) {
    const f = montar();
    await f.mandar(texto);
    assert.deepEqual(f.pedidos, []);
    assert.equal(f.campo.getAttribute("aria-invalid"), "true");
    assert.match(f.erro.textContent, /80/);
    assert.equal(f.doc.activeElement, f.campo);
  }
});
test("válido: envia limpo, avisa e limpa o erro anterior", async () => {
  const f = montar();
  await f.mandar("");
  await f.mandar("  Sem rede ");
  assert.deepEqual(f.pedidos, [{ title: "Sem rede" }]);
  assert.equal(f.campo.value, "");
  assert.equal(f.erro.textContent, "");
  assert.notEqual(f.campo.getAttribute("aria-invalid"), "true");
  assert.equal(f.aviso.textContent.trim(), "Chamado aberto");
});
test("dois envios seguidos mandam um pedido", async () => {
  let soltar;
  const f = montar(() => new Promise((ok) => { soltar = ok; }));
  await f.mandar("Sem rede");
  assert.equal(f.botao.disabled, true);
  f.form.requestSubmit(); f.form.dispatchEvent(new f.doc.defaultView.Event("submit", { cancelable: true }));
  soltar(); await respirar();
  assert.equal(f.pedidos.length, 1);
  assert.equal(f.botao.disabled, false);
});
test("falha: mostra o motivo e guarda o texto", async () => {
  const f = montar(async () => { throw new Error("Sem conexão. Tente de novo."); });
  await f.mandar("Sem rede");
  assert.match(f.erro.textContent, /Sem conexão/);
  assert.equal(f.campo.value, "Sem rede");
  assert.equal(f.botao.disabled, false);
});
