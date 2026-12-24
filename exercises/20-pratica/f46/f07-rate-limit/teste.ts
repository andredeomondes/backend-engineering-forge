import assert from "node:assert/strict";
import test from "node:test";

import { consumir } from "./exercicio.ts";

const regra = { capacidade: 3, porMinuto: 6 };
const gastar = (instantes: number[], opcoes = regra) => {
  let balde: any = null;
  return instantes.map((agora) => { const r = consumir(balde, agora, opcoes); balde = r.balde; return r; });
};

test("libera a rajada até a capacidade e diz quanto esperar", () => {
  const r = gastar([0, 0, 0, 0]);
  assert.deepEqual(r.map((x) => x.liberado), [true, true, true, false]);
  assert.equal(r[3].esperarSegundos, 10);
  assert.equal(r[0].esperarSegundos, 0);
});
test("devolve fichas aos poucos, uma a cada 10 s", () => {
  assert.deepEqual(gastar([0, 0, 0, 9_000, 10_000, 10_000]).map((x) => x.liberado), [true, true, true, false, true, false]);
  assert.equal(gastar([0, 0, 0, 9_000])[3].esperarSegundos, 1);
});
test("não acumula acima da capacidade", () => {
  assert.deepEqual(gastar([0, 3_600_000, 3_600_000, 3_600_000, 3_600_000]).map((x) => x.liberado), [true, true, true, true, false]);
});
test("não altera o balde recebido, e relógio para trás não dá fichas", () => {
  const balde = Object.freeze({ fichas: 0, atualizadoEm: 60_000 });
  const r = consumir(balde, 0, regra);
  assert.equal(r.liberado, false);
  assert.deepEqual(r.balde, { fichas: 0, atualizadoEm: 60_000 });
});
