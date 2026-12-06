import assert from "node:assert/strict";
import test from "node:test";

import { getUnit } from "./curriculum.js";
import { runUnitTests, summarizeRun, summarizeSurefire, summarizeSqlRun } from "./test-runner.js";

test("suíte SQL exige processo bem-sucedido e confirmação das verificações", () => {
  const green = "sql-01 concluída com verificações verdes.\n";
  assert.deepEqual(summarizeSqlRun(0, green), { success: true, passed: 1, failed: 0, total: 1 });
  for (const [code, output] of [[0, ""], [1, green], [1, "Docker indisponível"], [0, "CREATE TABLE"]]) {
    assert.equal(summarizeSqlRun(code, output).success, false);
  }
});

test("runner SQL orienta usar suíte completa para missão individual", async () => {
  await assert.rejects(runUnitTests("sql-01", "sql-ex-1"), /suíte completa/);
});

test("summarizeRun trata 0 testes como falha", () => {
  const out = "ℹ tests 0\nℹ pass 0\nℹ fail 0\n";
  assert.deepEqual(summarizeRun(0, out), {
    success: false,
    passed: 0,
    failed: 0,
    total: 0,
  });
});

test("summarizeRun lê o rodapé do reporter spec", () => {
  const out = "✔ maxBy: x\nℹ tests 3\nℹ pass 2\nℹ fail 1\n";
  assert.deepEqual(summarizeRun(1, out), {
    success: false,
    passed: 2,
    failed: 1,
    total: 3,
  });
});

test("padrão por missão roda só o teste certo", async () => {
  const result = await runUnitTests("js-01", getUnit("js-01").exercises[0].id);
  assert.ok(result.total >= 1);
});

test("summarizeSurefire lê o relatório XML do JUnit", () => {
  const xml =
    '<?xml version="1.0"?>\n<testsuite name="forge.java.Unit01ExercisesTest" tests="10" errors="8" skipped="0" failures="1">';
  assert.deepEqual(summarizeSurefire(xml), {
    success: false,
    passed: 1,
    failed: 9,
    total: 10,
  });
  const green = '<testsuite name="x" tests="3" errors="0" skipped="1" failures="0">';
  assert.deepEqual(summarizeSurefire(green), {
    success: true,
    passed: 2,
    failed: 0,
    total: 2,
  });
  assert.equal(summarizeSurefire("sem relatório"), null);
});

test("runner Java recusa id de exercício que não é identificador", async () => {
  await assert.rejects(runUnitTests("java-01", "isEven & calc"), /inválido/);
});
