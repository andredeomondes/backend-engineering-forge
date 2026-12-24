import assert from "node:assert/strict";
import test from "node:test";
import { chooseCut, decide, validCnpj } from "./nota.ts";

const fields = (extra: Record<string, [string, number]> = {}) =>
  Object.entries({ cnpj: ["11.222.333/0001-81", 0.99], totalCents: ["3000", 0.98], ...extra }).map(([name, [value, confidence]]) => ({ name, value: value as string, confidence: confidence as number }));

test("CNPJ: aceita o certo e recusa um dígito trocado", () => {
  assert.equal(validCnpj("11.222.333/0001-81"), true);
  assert.equal(validCnpj("11222333000181"), true);
  for (const bad of ["11.222.333/0001-82", "11.222.383/0001-81", "00000000000000", "", "123"]) assert.equal(validCnpj(bad), false, bad);
});

test("o corte é o menor que respeita o erro aceito", () => {
  const samples = [{ confidence: 0.6, correct: false }, { confidence: 0.7, correct: true }, { confidence: 0.8, correct: false }, { confidence: 0.9, correct: true }, { confidence: 0.95, correct: true }];
  assert.equal(chooseCut(samples, 0), 0.9);
  assert.equal(chooseCut(samples, 0.25), 0.7);
  assert.equal(chooseCut([{ confidence: 0.99, correct: false }], 0.01), null);
  assert.equal(chooseCut([], 0.01), null);
});

test("soma errada ou CNPJ inválido nunca é lançado sozinho, mesmo com 100% de confiança", () => {
  assert.deepEqual(decide(fields(), [1000, 2000], 0.9), { decision: "post", reasons: [] });
  assert.deepEqual(decide(fields({ totalCents: ["3100", 1] }), [1000, 2000], 0.5), { decision: "review", reasons: ["soma"] });
  assert.deepEqual(decide(fields({ cnpj: ["11.222.333/0001-82", 1] }), [3000], 0.5).reasons, ["cnpj"]);
});

test("um campo em dúvida basta para revisar, e sem corte tudo é revisado", () => {
  assert.deepEqual(decide(fields({ date: ["2026-12-01", 0.4] }), [3000], 0.9).reasons, ["confianca:date"]);
  assert.equal(decide(fields(), [3000], null).decision, "review");
});
