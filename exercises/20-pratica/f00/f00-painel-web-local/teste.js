import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";

import { abrirDiario } from "./exercicio.js";

test("soma só os sete dias da semana pedida", () => {
  const diario = abrirDiario(new DatabaseSync(":memory:"));
  diario.registrar("2026-12-20", 99);
  diario.registrar("2026-12-21", 30);
  diario.registrar("2026-12-27", 45);
  diario.registrar("2026-12-28", 99);
  assert.equal(diario.totalDaSemana("2026-12-21"), 75);
  assert.equal(diario.totalDaSemana("2026-01-05"), 0);
});

test("recusa minutos inválidos sem gravar", () => {
  const diario = abrirDiario(new DatabaseSync(":memory:"));
  for (const ruim of [0, -5, 1.5, "30"]) assert.throws(() => diario.registrar("2026-12-21", ruim));
  assert.equal(diario.totalDaSemana("2026-12-21"), 0);
});

test("abrir de novo não apaga o que já existia", () => {
  const db = new DatabaseSync(":memory:");
  abrirDiario(db).registrar("2026-12-22", 10);
  assert.equal(abrirDiario(db).totalDaSemana("2026-12-21"), 10);
});
