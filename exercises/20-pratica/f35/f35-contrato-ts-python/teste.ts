import assert from "node:assert/strict";
import test from "node:test";

import { criarClienteIa } from "./exercicio.ts";

const boa = { status: "ok", text: "15 dias [1]", sources: ["Reembolso"] };
const cliente = (responder: (url: string, init: any) => Promise<Response>, prazoMs = 200) =>
  criarClienteIa({ url: "http://ia", token: "tok-secreto", prazoMs, fetchFn: responder as any }).answer({ question: "Prazo?", role: "agent" }, "req-1");

test("envia o combinado e devolve só o que está no contrato", async () => {
  let pedido: any;
  const r = await cliente(async (url, init) => { pedido = { url, ...init }; return Response.json({ ...boa, modelo: "x" }); });
  assert.deepEqual(r, { kind: "ok", answer: boa });
  assert.equal(pedido.url, "http://ia/answers");
  assert.equal(pedido.method, "POST");
  const headers = new Headers(pedido.headers);
  assert.deepEqual([headers.get("x-internal-token"), headers.get("x-request-id")], ["tok-secreto", "req-1"]);
  assert.deepEqual(JSON.parse(pedido.body), { question: "Prazo?", role: "agent" });
});
test("rede, prazo, 429 e 5xx são indisponibilidade", async () => {
  assert.deepEqual(await cliente(async () => { throw new TypeError("fetch failed"); }), { kind: "unavailable" });
  assert.deepEqual(await cliente((_u, { signal }) => new Promise((_, no) => { const vivo = setInterval(() => {}, 50); signal.addEventListener("abort", () => { clearInterval(vivo); no(signal.reason); }); }), 20), { kind: "unavailable" });
  for (const status of [429, 500, 503]) assert.deepEqual(await cliente(async () => new Response("x", { status })), { kind: "unavailable" });
  assert.deepEqual(await cliente(async () => Response.json({ status: "indisponivel", text: "", sources: [] })), { kind: "unavailable" });
});
test("422, contrato quebrado e HTML são defeito nosso, sem vazar nada", async () => {
  for (const resposta of [Response.json({ detail: "Prazo? inválido" }, { status: 422 }), Response.json({ ...boa, sources: "Reembolso" }), new Response("<html>")]) {
    const r: any = await cliente(async () => resposta);
    assert.equal(r.kind, "bug");
    assert.match(r.detail, /req-1/);
    assert.doesNotMatch(r.detail, /tok-secreto|Prazo\?/);
  }
});
