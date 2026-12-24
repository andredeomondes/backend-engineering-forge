import assert from "node:assert/strict";
import test from "node:test";

import { priorizar } from "./exercicio.ts";

const r = (quem, dor, vezesPorMes, minutos, evidencia = "contou") => ({ quem, dor, vezesPorMes, minutos, evidencia });
test("soma as pessoas e ordena por horas", () => {
  const { ranking } = priorizar([r("Bia", "conferir lista na porta", 4, 60), r("Caio", "conferir lista na porta", 4, 30), r("Bia", "cobrar pix", 20, 5, "viu")]);
  assert.deepEqual(ranking, [{ dor: "conferir lista na porta", pessoas: 2, horasPorMes: 6, confianca: "alta" }, { dor: "cobrar pix", pessoas: 1, horasPorMes: 1.7, confianca: "alta" }]);
});
test("quem repete a queixa não pesa duas vezes", () => {
  assert.deepEqual(priorizar([r("Bia", "Cobrar PIX ", 2, 30), r("Bia", "cobrar pix", 1, 30)]).ranking, [{ dor: "cobrar pix", pessoas: 1, horasPorMes: 1, confianca: "baixa" }]);
});
test("achismo vira hipótese, a menos que exista um fato", () => {
  const { ranking, hipoteses } = priorizar([r("Caio", "querer um chat", 99, 99, "achismo"), r("Caio", "app bonito", 1, 1, "achismo"), r("Ana", "querer um chat", 99, 99, "achismo"), r("Bia", "cobrar pix", 1, 6, "achismo"), r("Ana", "cobrar pix", 1, 6)]);
  assert.deepEqual(hipoteses, ["app bonito", "querer um chat"]);
  assert.deepEqual(ranking.map((x) => [x.dor, x.pessoas, x.horasPorMes]), [["cobrar pix", 1, 0.1]]);
});
test("empate fica em ordem alfabética", () => { assert.deepEqual(priorizar([r("a", "b", 1, 60), r("a", "a", 1, 60)]).ranking.map((x) => x.dor), ["a", "b"]); });
