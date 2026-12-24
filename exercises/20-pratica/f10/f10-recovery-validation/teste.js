import assert from "node:assert/strict";
import test from "node:test";

import { fumaca, decidir, podeGastar } from "./exercicio.js";

test("a fumaça para no erro e limpa o que criou", async () => {
  const log = [];
  const passo = (nome, { falha, limpezaFalha } = {}) => ({ nome, rodar: async (c) => { log.push(`+${nome}`); if (falha) throw new Error("500"); c[nome] = 1; }, limpar: async (c) => { log.push(`-${nome}${Object.keys(c).length}`); if (limpezaFalha) throw new Error("x"); } });
  assert.deepEqual(await fumaca([passo("entrar"), passo("abrir", { limpezaFalha: true }), passo("ler", { falha: true }), passo("nunca")]), { ok: false, falhou: "ler", erro: "500" });
  assert.deepEqual(log, ["+entrar", "+abrir", "+ler", "-abrir2", "-entrar2"]);
  assert.deepEqual(await fumaca([{ nome: "a", rodar: async () => {} }]), { ok: true, falhou: null, erro: null });
});
const regras = { minimo: 200, erroMax: 0.01, p95Max: 1.2, usdMax: 1.5 };
const antiga = { n: 10_000, erros: 50, p95: 1000, usd: 100 };
const nova = (m = {}) => decidir(antiga, { n: 1000, erros: 5, p95: 1100, usd: 12, ...m }, regras);

test("segue quando está parecida", () => {
  assert.equal(nova(), "seguir");
  assert.equal(nova({ erros: 15 }), "seguir");
  assert.equal(nova({ p95: 1200, usd: 15 }), "seguir");
});
test("volta por erro, lentidão ou custo", () => {
  for (const pior of [{ erros: 16 }, { p95: 1201 }, { usd: 15.1 }]) assert.equal(nova(pior), "voltar", JSON.stringify(pior));
});
test("com poucos dados espera, a não ser no desastre", () => {
  assert.equal(nova({ n: 50, erros: 4, p95: 9000 }), "esperar");
  assert.equal(nova({ n: 50, erros: 5 }), "voltar");
  assert.equal(nova({ n: 0, erros: 0, usd: 0 }), "esperar");
});
test("o teto corta antes de passar", () => {
  assert.deepEqual([podeGastar({ gasto: 9, teto: 10, estimado: 1 }), podeGastar({ gasto: 9.5, teto: 10, estimado: 1 })], [true, false]);
});
