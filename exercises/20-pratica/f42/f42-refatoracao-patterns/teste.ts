import assert from "node:assert/strict";
import test from "node:test";

import { prazos, prazoEm, vencido } from "./exercicio.ts";

const H = 60 * 60 * 1000;
const chamado = (prioridade: string, plano: string) => ({ prioridade, plano, abertoEm: 0 });

test("a tabela tem os seis prazos, e a função lê dela", () => {
  assert.deepEqual(prazos, { high: { pro: 4, free: 8 }, normal: { pro: 24, free: 48 }, low: { pro: 72, free: 120 } });
  for (const [prioridade, planos] of Object.entries(prazos))
    for (const [plano, horas] of Object.entries(planos)) assert.equal(prazoEm(chamado(prioridade, plano)), horas * H);
});
test("combinação desconhecida é erro, não um prazo qualquer", () => {
  assert.throws(() => prazoEm(chamado("urgente", "pro")), /urgente/);
  assert.throws(() => prazoEm(chamado("high", "gold")), /gold/);
});
test("no instante do prazo ainda não venceu", () => {
  assert.equal(vencido(chamado("high", "pro"), 4 * H), false);
  assert.equal(vencido(chamado("high", "pro"), 4 * H + 1), true);
});
test("uma prioridade nova entra só pela tabela", () => {
  prazos.critica = { pro: 1 };
  try { assert.equal(prazoEm(chamado("critica", "pro")), H); } finally { delete prazos.critica; }
});
