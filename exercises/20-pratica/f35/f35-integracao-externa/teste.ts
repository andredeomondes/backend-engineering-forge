import assert from "node:assert/strict";
import test from "node:test";
import { createHmac } from "node:crypto";

import { receberWebhook } from "./exercicio.ts";

const AGORA = 1_800_000_000;
function montar() {
  const gravados = new Set<string>();
  let quebra = false;
  const deps = { segredos: { acme: ["novo", "antigo"], beta: ["b"] }, agora: AGORA, gravar: async (f: string, id: string) => { if (quebra) throw new Error("banco"); const k = `${f}/${id}`; const novo = !gravados.has(k); gravados.add(k); return novo; } };
  const mandar = (texto: string, { segredo = "novo", ts = String(AGORA), fornecedor = "acme", assinatura = undefined as string | undefined } = {}) => {
    const corpo = Buffer.from(texto);
    return receberWebhook({ fornecedor, corpo, headers: { "x-timestamp": ts, "x-signature": assinatura ?? createHmac("sha256", segredo).update(`${ts}.${texto}`).digest("hex") } }, deps);
  };
  return { gravados, mandar, quebrar: () => { quebra = true; } };
}
const evento = '{ "id": "e1",  "título": "Sem rede" }';

test("aceita, e aceita o repetido sem gravar de novo", async () => {
  const { gravados, mandar } = montar();
  assert.deepEqual([await mandar(evento), await mandar(evento), await mandar(evento, { segredo: "antigo" })], [202, 202, 202]);
  assert.equal(await mandar(evento, { fornecedor: "beta", segredo: "b" }), 202);
  assert.deepEqual([...gravados], ["acme/e1", "beta/e1"]);
});
test("recusa quem não prova a origem", async () => {
  const { gravados, mandar } = montar();
  for (const opcoes of [{ segredo: "errado" }, { fornecedor: "zeta" }, { fornecedor: "toString" }, { assinatura: "" }, { assinatura: "zz" }, { fornecedor: "beta" }]) assert.equal(await mandar(evento, opcoes), 401, JSON.stringify(opcoes));
  assert.equal(gravados.size, 0);
});
test("recusa mensagem velha ou do futuro", async () => {
  const { mandar } = montar();
  assert.equal(await mandar(evento, { ts: String(AGORA - 300) }), 202);
  for (const ts of [String(AGORA - 301), String(AGORA + 301), "agora"]) assert.equal(await mandar(evento, { ts }), 401);
});
test("corpo inválido é 400, e falha nossa é 500", async () => {
  const { mandar, quebrar } = montar();
  for (const texto of ["{", "null", "{}", '{"id":7}']) assert.equal(await mandar(texto), 400);
  quebrar();
  assert.equal(await mandar(evento), 500);
});
