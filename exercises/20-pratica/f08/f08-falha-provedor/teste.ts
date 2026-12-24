import assert from "node:assert/strict";
import test from "node:test";

import { comResiliencia } from "./exercicio.ts";

const erro = (status: number, extra = {}) => Object.assign(new Error(`HTTP ${status}`), { status, ...extra });
const preparar = (falhas: Error[]) => {
  const esperas: number[] = [];
  let n = 0;
  return {
    esperas, vezes: () => n,
    rodar: () => comResiliencia(async () => { if (n < falhas.length) throw falhas[n++]; n += 1; return "ok"; }, { tentativas: 3, prazoMs: 50, baseMs: 100, esperar: async (ms) => { esperas.push(ms); } }),
  };
};

test("insiste em falha passageira, com espera crescente", async () => {
  const p = preparar([erro(503), erro(500)]);
  assert.equal(await p.rodar(), "ok");
  assert.deepEqual(p.esperas, [100, 200]);
});
test("respeita o tempo pedido pelo provedor e o limite de tentativas", async () => {
  const p = preparar([erro(429, { retryAfterMs: 1500 }), erro(503), erro(502)]);
  await assert.rejects(p.rodar(), /502/);
  assert.deepEqual(p.esperas, [1500, 200]);
});
test("não insiste em erro nosso", async () => {
  for (const status of [400, 401]) {
    const p = preparar([erro(status)]);
    await assert.rejects(p.rodar(), new RegExp(String(status)));
    assert.equal(p.vezes(), 1);
  }
});
test("prazo vencido cancela a chamada e tenta de novo", async () => {
  const sinais: AbortSignal[] = [];
  const saida = await comResiliencia((signal) => { sinais.push(signal); return sinais.length === 1 ? new Promise(() => {}) : Promise.resolve("ok"); }, { tentativas: 2, prazoMs: 20, baseMs: 1, esperar: async () => {} });
  assert.equal(saida, "ok");
  assert.equal(sinais[0].aborted, true);
  assert.equal(sinais[1].aborted, false);
});
