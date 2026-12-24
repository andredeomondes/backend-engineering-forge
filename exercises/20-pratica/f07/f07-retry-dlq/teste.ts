import assert from "node:assert/strict";
import test from "node:test";

import { decidir, reprocessar } from "./exercicio.ts";

const regras = { maximo: 5, prazoMs: 60_000, esperasMs: [8000, 1000, 2000] };
const falha = (tentativa: number, erro = {}, agora = 0) => decidir({ erro, tentativa, agora, primeiraFalhaEm: 0 }, regras);

test("espera cada vez mais, numa fila que existe", () => {
  assert.deepEqual([1, 2, 3, 4].map((n) => falha(n)), [["espera.1000", 2], ["espera.2000", 3], ["espera.8000", 4], ["espera.8000", 5]].map(([fila, tentativa]) => ({ acao: "esperar", fila, tentativa })));
  assert.deepEqual(regras.esperasMs, [8000, 1000, 2000]);
});
test("desiste pelo motivo certo", () => {
  assert.deepEqual(falha(1, { permanente: true }), { acao: "dlq", motivo: "permanente" });
  assert.deepEqual(falha(5), { acao: "dlq", motivo: "tentativas" });
  assert.deepEqual(falha(2, {}, 60_001), { acao: "dlq", motivo: "prazo" });
  assert.equal(falha(2, {}, 60_000).acao, "esperar");
  assert.deepEqual(falha(9, { codigo: "JA_PROCESSADA", permanente: true }), { acao: "descartar" });
});
test("reprocessa só o que foi corrigido, em lotes e sem alterar a origem", () => {
  const mortas = [{ id: "a", motivo: "schema", falhouEm: 30, tentativa: 5 }, { id: "b", motivo: "pdf", falhouEm: 5, tentativa: 1 }, { id: "c", motivo: "schema", falhouEm: 10, tentativa: 3 }, { id: "d", motivo: "schema", falhouEm: 20, tentativa: 2 }];
  assert.deepEqual(reprocessar(mortas, { corrigidos: ["schema"], lote: 2 }).map((m) => [m.id, m.tentativa]), [["c", 1], ["d", 1]]);
  assert.equal(mortas[0].tentativa, 5);
});
