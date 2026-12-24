import assert from "node:assert/strict";
import test from "node:test";

import { comparar } from "./exercicio.ts";

const o = (nome, extra = {}) => ({ nome, resolve: ["dupla"], semanas: 4, custoMes: 50, piora: "aprender a usar", ...extra });
const lim = { dor: "dupla", semanas: 8, custoMes: 100 };
test("recomenda quem resolve mais dores", () => {
  const r = comparar([o("A"), o("B", { resolve: ["dupla", "fila"], semanas: 8, custoMes: 100 })], lim);
  assert.deepEqual(r, { mostrar: ["B", "A"], descartadas: [], recomendada: "B", aviso: null });
});
test("descarta com o primeiro motivo, na ordem recebida", () => {
  const r = comparar([o("Z", { semanas: 9, custoMes: 999 }), o("A", { resolve: ["fila"], semanas: 99 }), o("C", { custoMes: 101 }), o("D", { piora: " " }), o("ok")], lim);
  assert.deepEqual(r.descartadas, [["Z", "passa do prazo"], ["A", "não resolve: dupla"], ["C", "passa do custo"], ["D", "não diz o que piora"]].map(([nome, motivo]) => ({ nome, motivo })));
  assert.deepEqual([r.recomendada, r.aviso], ["ok", "só uma opção: explique por quê"]);
});
test("mostra no máximo três, com desempate estável", () => {
  assert.deepEqual(comparar([o("D"), o("B"), o("A", { semanas: 5 }), o("C", { custoMes: 10 })], lim).mostrar, ["C", "B", "D"]);
});
test("conta logo quando nada cabe, e não muda a entrada", () => {
  const lista = [o("B", { semanas: 9 }), o("A", { semanas: 10 })];
  assert.deepEqual([comparar(lista, lim).recomendada, comparar(lista, lim).aviso], [null, "nenhuma opção cabe nos limites"]);
  assert.deepEqual(lista.map((x) => x.nome), ["B", "A"]);
});
