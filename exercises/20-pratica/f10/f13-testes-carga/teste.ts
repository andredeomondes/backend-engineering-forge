import assert from "node:assert/strict";
import test from "node:test";

import { avaliar, limite, percentil } from "./exercicio.ts";

test("percentil pega a posição certa e não bagunça a lista", () => {
  const vinte = Array.from({ length: 20 }, (_, i) => (20 - i) * 10);
  const copia = [...vinte];
  assert.equal(percentil(vinte, 95), 190);
  assert.equal(percentil(vinte, 50), 100);
  assert.equal(percentil(vinte, 100), 200);
  assert.equal(percentil([7], 1), 7);
  assert.equal(percentil([100, 20, 3], 50), 20);
  assert.deepEqual(vinte, copia);
  assert.throws(() => percentil([], 95));
  for (const p of [0, 101, Number.NaN]) assert.throws(() => percentil([1], p));
});

test("perder a cadeira não é erro; tempo esgotado e 500 são", () => {
  const r = avaliar([{ status: 201, ms: 10, seatId: 1 }, { status: 409, ms: 20 }, { status: 503, ms: 30 }, { status: 0, ms: 40 }]);
  assert.deepEqual(r, { p95: 40, taxaDeErro: 0.5, vendidos: 1, vendaDupla: [] });
});

test("acha a venda dupla, uma vez cada e em ordem", () => {
  const venda = (seatId: number) => ({ status: 201, ms: 5, seatId });
  const r = avaliar([venda(12), venda(3), venda(12), venda(3), venda(12), venda(7), { status: 409, ms: 5, seatId: 7 }, { status: 201, ms: 5 }]);
  assert.equal(r.vendidos, 3);
  assert.deepEqual(r.vendaDupla, [3, 12]);
  assert.equal(r.taxaDeErro, 0);
});

test("o limite para na primeira falha", () => {
  const meta = { p95: 300, taxaDeErro: 0.01 };
  const bom = (ritmo: number) => ({ ritmo, p95: 100, taxaDeErro: 0 });
  assert.equal(limite([bom(50), bom(100), { ritmo: 200, p95: 900, taxaDeErro: 0 }, bom(400)], meta), 100);
  assert.equal(limite([bom(400), { ritmo: 200, p95: 100, taxaDeErro: 0.2 }, bom(50)], meta), 50);
  assert.equal(limite([{ ritmo: 50, p95: 300, taxaDeErro: 0 }], meta), 0);
  assert.equal(limite([bom(50), bom(100)], meta), 100);
  assert.equal(limite([], meta), 0);
});
