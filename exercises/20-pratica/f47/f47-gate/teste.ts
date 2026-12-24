import assert from "node:assert/strict";
import test from "node:test";

import { recuperar } from "./exercicio.ts";

const MIN = 60_000;
const r = (ticketId: number, status: any, minutos: number, tentativas = 0) => ({ ticketId, status, pedidoEm: 100 * MIN - minutos * MIN, tentativas });
async function rodar(lista: any[], { limite = 10, quebra = 0 } = {}) {
  const jobs: any[] = [];
  const saida = await recuperar({ resumos: { pendentes: async () => lista }, fila: { adicionar: async (d, o) => { if (d.ticketId === quebra) throw new Error("redis"); jobs.push([d.ticketId, o.jobId]); } }, agora: 100 * MIN, limite });
  return { ...saida, jobs };
}

test("pega só o que está mesmo parado", async () => {
  const s = await rodar([r(1, "pending", 5), r(2, "pending", 4.9), r(3, "done", 60), r(4, "failed", 1, 4), r(5, "failed", 60, 5)]);
  assert.deepEqual(s.enfileirados, [1, 4]);
});
test("ids fixos, com um novo para quem já falhou", async () => {
  assert.deepEqual((await rodar([r(7, "pending", 9), r(8, "failed", 8, 3)])).jobs, [[7, "summary-7"], [8, "summary-8-r3"]]);
});
test("mais antigos primeiro, dentro do lote", async () => {
  assert.deepEqual((await rodar([r(1, "pending", 6), r(2, "pending", 50), r(3, "pending", 20)], { limite: 2 })).enfileirados, [2, 3]);
});
test("uma falha não impede as outras", async () => {
  const s = await rodar([r(1, "pending", 9), r(2, "pending", 8), r(3, "pending", 7)], { quebra: 2 });
  assert.deepEqual([s.enfileirados, s.falhas], [[1, 3], [2]]);
});
