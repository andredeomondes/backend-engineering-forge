import assert from "node:assert/strict";
import test from "node:test";

import { softmax, atencao } from "./exercicio.ts";

const perto = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);

test("softmax soma 1 e aguenta números grandes", () => {
  const pesos = softmax([1000, 1000, -1000]);
  perto(pesos[0], 0.5); perto(pesos[2], 0); perto(pesos.reduce((a, b) => a + b, 0), 1);
});
test("chaves iguais dividem a atenção", () => {
  const { pesos, saida } = atencao([1, 0], [[1, 0], [1, 0]], [[2, 0], [4, 2]]);
  perto(pesos[0], 0.5); perto(saida[0], 3); perto(saida[1], 1);
});
test("a chave parecida pesa mais, com a escala certa", () => {
  const { pesos } = atencao([2, 0, 0, 0], [[3, 0, 0, 0], [0, 3, 0, 0]], [[1], [0]]);
  perto(pesos[0], Math.exp(3) / (Math.exp(3) + 1));
});
