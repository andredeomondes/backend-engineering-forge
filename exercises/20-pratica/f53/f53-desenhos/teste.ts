import assert from "node:assert/strict";
import test from "node:test";

import { porSegundoNoPico, armazenamentoGB, tamanhoDoCodigo, minutosForaPorMes } from "./exercicio.ts";

const perto = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6 * Math.max(1, b), `${a} não é ${b}`);

test("pico: 36 mil leituras por dia, metade em 2 horas", () => perto(porSegundoNoPico({ porDia: 36_000, fatia: 0.5, horas: 2 }), 2.5));
test("armazenamento de 5 anos", () => perto(armazenamentoGB({ itensPorMes: 1_000_000, bytesPorItem: 500, anos: 5 }), 30));
test("tamanho do código com folga", () => {
  assert.equal(tamanhoDoCodigo({ itens: 60_000_000, alfabeto: 62, folga: 1000 }), 7);
  assert.equal(tamanhoDoCodigo({ itens: 62, alfabeto: 62, folga: 1 }), 1);
});
test("tempo fora do ar", () => { perto(minutosForaPorMes(0.999), 43.2); perto(minutosForaPorMes(1), 0); });
