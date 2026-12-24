import assert from "node:assert/strict";
import test from "node:test";

import { resumir } from "./exercicio.ts";

const m = (extra = {}) => ({ nome: "porta", unidade: "min", antes: [42, 40, 180], depois: [11, 9, 12], melhor: "menor", ...extra });
test("usa a mediana, e o caso extremo não manda", () => {
  assert.deepEqual(resumir([m()]), [{ nome: "porta", antes: 42, depois: 11, veredito: "melhorou", frase: "porta: de 42 para 11 min (3 antes, 3 depois)" }]);
});
test("quantidade par usa as duas do meio e ordena número", () => {
  const [l] = resumir([m({ antes: [100, 9, 20, 11], depois: [3.14, 3.14, 3.14, 3.14] })]);
  assert.deepEqual([l.antes, l.depois], [15.5, 3.1]);
});
test("o que piorou aparece primeiro", () => {
  assert.deepEqual(resumir([m(), m({ nome: "vendas", antes: [10, 10, 10], depois: [5, 5, 5], melhor: "maior" }), m({ nome: "notas", antes: [1, 1, 1], depois: [2, 2, 2], melhor: "maior" })]).map((x) => [x.nome, x.veredito]), [["vendas", "piorou"], ["porta", "melhorou"], ["notas", "melhorou"]]);
});
test("diferença pequena, zero e poucos dados", () => {
  const v = (extra) => resumir([m(extra)])[0].veredito;
  assert.deepEqual(v({ antes: [100, 100, 100], depois: [96, 96, 96] }), "sem mudança");
  assert.deepEqual(v({ antes: [0, 0, 0], depois: [1, 1, 1] }), "piorou");
  assert.deepEqual(v({ antes: [0, 0, 0], depois: [0, 0, 0] }), "sem mudança");
  assert.deepEqual(resumir([m({ depois: [11] })])[0].frase, "porta: de 42 para 11 min (3 antes, 1 depois); poucos dados para concluir");
});
test("sem dados não inventa, e a entrada não muda", () => {
  assert.deepEqual(resumir([m({ antes: [] })]), [{ nome: "porta", antes: null, depois: 11, veredito: "sem dados", frase: "porta: sem dados" }]);
  const e = m(); resumir([e]); assert.deepEqual(e.antes, [42, 40, 180]);
});
