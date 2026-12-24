import assert from "node:assert/strict";
import test from "node:test";

import { tipoReal, montarPedido, lerRecibo } from "./exercicio.ts";

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2]);
const bom = { data: "2026-12-01", totalCents: 1500, itens: [{ nome: "Café", cents: 500 }, { nome: "Pão", cents: 1000 }] };
const ler = (resposta: unknown) => lerRecibo(png, async () => (typeof resposta === "string" ? resposta : JSON.stringify(resposta)));

test("o tipo vem dos bytes", () => {
  assert.deepEqual(tipoReal(png), "image/png");
  assert.deepEqual(tipoReal(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0])), "image/jpeg");
  assert.deepEqual(tipoReal(new TextEncoder().encode("%PDF-1.7")), "application/pdf");
  assert.deepEqual(tipoReal(new TextEncoder().encode("<html>nota.png")), null);
  assert.deepEqual(tipoReal(new Uint8Array()), null);
});
test("arquivo ruim não chega ao modelo", async () => {
  assert.deepEqual(montarPedido(png), { mediaType: "image/png", data: "iVBORw0KGgoBAg==" });
  assert.throws(() => montarPedido(png, 5), /tamanho/);
  let chamadas = 0;
  await assert.rejects(lerRecibo(new TextEncoder().encode("oi"), async () => { chamadas += 1; return "{}"; }), /tipo/);
  assert.deepEqual(chamadas, 0);
});
test("dados que batem passam", async () => { assert.deepEqual(await ler(bom), { status: "ok", recibo: bom }); });
test("soma errada e campo ilegível vão para revisão", async () => {
  assert.deepEqual(await ler({ ...bom, totalCents: 1800 }), { status: "revisar", motivos: ["soma"] });
  assert.deepEqual(await ler({ ...bom, data: null, totalCents: null }), { status: "revisar", motivos: ["ilegivel:data", "ilegivel:totalCents"] });
});
test("fora do formato é falha, não dado", async () => {
  for (const ruim of ["Claro! Aqui está", {}, { ...bom, data: "01/12/2026" }, { ...bom, totalCents: 15.5 }]) assert.deepEqual(await ler(ruim), { status: "falhou" });
});
