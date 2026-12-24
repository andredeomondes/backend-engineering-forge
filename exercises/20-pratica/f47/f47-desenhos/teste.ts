import assert from "node:assert/strict";
import test from "node:test";

import { capacidadePorMinuto, workersUteis, filaNoFimDoPico, minutosParaEsvaziar } from "./exercicio.ts";

const provedor = { segundosPorJob: 6, limiteProvedor: 60 };
test("o provedor limita, mesmo com workers sobrando", () => {
  assert.equal(capacidadePorMinuto({ workers: 3, ...provedor }), 30);
  assert.equal(capacidadePorMinuto({ workers: 20, ...provedor }), 60);
});
test("workers úteis arredondam para cima", () => {
  assert.equal(workersUteis(provedor), 6);
  assert.equal(workersUteis({ segundosPorJob: 7, limiteProvedor: 60 }), 7);
});
test("o pico do enunciado esvazia em cerca de 44 minutos", () => {
  const naFila = filaNoFimDoPico({ chegadaPorMinuto: 300, minutos: 10, capacidade: 60 });
  assert.equal(naFila, 2400);
  assert.ok(Math.abs(minutosParaEsvaziar({ naFila, chegadaPorMinuto: 5, capacidade: 60 }) - 43.636) < 0.01);
});
test("sem folga, a fila nunca esvazia; sem fila, não há espera", () => {
  assert.equal(minutosParaEsvaziar({ naFila: 10, chegadaPorMinuto: 60, capacidade: 60 }), Infinity);
  assert.equal(minutosParaEsvaziar({ naFila: 0, chegadaPorMinuto: 90, capacidade: 60 }), 0);
  assert.equal(filaNoFimDoPico({ chegadaPorMinuto: 5, minutos: 10, capacidade: 60 }), 0);
});
