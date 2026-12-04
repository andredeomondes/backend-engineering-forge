import assert from "node:assert/strict";
import test from "node:test";
import { useTempDatabase } from "./test-helpers.js";
import companions from "./algorithm-companions.json" with { type: "json" };

useTempDatabase();
const { getAlgorithms, recordAlgorithmAttempt, markAlgorithmDay } =
  await import("./algorithms.js");
const { exportData, importData, getTrail } = await import("./services.js");
const input = {
  requestId: "attempt-0001",
  practiceId: "algo-01",
  minutes: 25,
  result: "attempted",
  difficulty: "Ler os valores",
  notes: "Testei dois zeros",
  reviewDays: 2,
};

test("algorithm attempts are durable, idempotent and independent of curriculum XP", () => {
  const before = getTrail().sheet;
  const first = recordAlgorithmAttempt(input);
  assert.equal(first.attempts.length, 1);
  assert.equal(first.practices[0].result, "attempted");
  assert.ok(first.practices[0].reviewOn > first.today);
  recordAlgorithmAttempt(input);
  assert.equal(getAlgorithms().attempts.length, 1);
  assert.throws(
    () => recordAlgorithmAttempt({ ...input, notes: "Outro conteúdo" }),
    /outros dados/,
  );
  const resolved = recordAlgorithmAttempt({
    ...input,
    requestId: "attempt-0002",
    result: "autonomous",
    reviewDays: 0,
  });
  assert.equal(resolved.practices[0].result, "autonomous");
  assert.equal(resolved.currentId, "algo-01");
  assert.equal(markAlgorithmDay({ day: 1, done: true }).currentDay, 2);
  assert.deepEqual(getTrail().sheet, before);
});

test("backup restores algorithm attempts and older backups preserve them", () => {
  const backup = exportData();
  recordAlgorithmAttempt({
    ...input,
    requestId: "attempt-0003",
    practiceId: "algo-02",
    result: "helped",
  });
  importData(backup);
  assert.equal(getAlgorithms().attempts.length, 2);
  assert.deepEqual(getAlgorithms().completedDays, [1]);
  markAlgorithmDay({ day: 2, done: true });
  importData(backup);
  assert.deepEqual(getAlgorithms().completedDays, [1]);
  const { algorithmAttempts, algorithmDays, ...older } = backup;
  assert.equal(algorithmAttempts.length, 2);
  assert.equal(algorithmDays.length, 1);
  importData(older);
  assert.equal(getAlgorithms().attempts.length, 2);
  assert.deepEqual(getAlgorithms().completedDays, [1]);
});

test("calendar contains 60 consecutive sessions with known exercises and retains initial IDs", () => {
  const data = getAlgorithms();
  assert.deepEqual(
    data.calendar.map((entry) => entry.day),
    Array.from({ length: 60 }, (_, index) => index + 1),
  );
  assert.deepEqual(
    data.practices.slice(0, 3).map((entry) => entry.id),
    ["algo-01", "algo-02", "algo-03"],
  );
  for (const session of data.calendar) {
    assert.ok(data.practices.some((entry) => entry.id === session.practiceId));
    assert.ok(session.objective.length > 20);
  }
  for (const practice of data.practices.filter((entry) => entry.url)) {
    assert.ok(
      ["codeforces.com", "leetcode.com"].includes(new URL(practice.url).hostname),
    );
    assert.equal(practice.verifiedOn, "2026-11-19");
  }
});

test("the first three DSA sessions have two local exercises with separate cases", async () => {
  const { runAlgorithmPractice } = await import("./algorithm-runner.js");
  const { calendar, practices } = getAlgorithms();
  assert.deepEqual(companions.map(({ day }) => day), [1, 2, 3]);
  for (const { day, id } of companions) {
    assert.notEqual(calendar[day - 1].practiceId, id);
    assert.equal(typeof practices.find((practice) => practice.id === id)?.sampleInput, "string");
  }
  const code = 'for await (const chunk of process.stdin) process.stdout.write(chunk.toString().trim());';
  const result = await runAlgorithmPractice("algo-02-variation", code, "javascript");
  assert.equal(result.compileError, "");
  assert.equal(result.cases[0].actual, "8");
  assert.equal(result.cases[0].passed, false);
  assert.ok(result.cases.every((fixture) => fixture.error === ""));
  await assert.rejects(runAlgorithmPractice("algo-02-variation", code, "unsupported"), /Escolha Java, JavaScript ou Python\./);
});

import { execFileSync } from "node:child_process";
const hasPython = (() => {
  try { execFileSync("python", ["--version"], { stdio: "ignore", windowsHide: true }); return true; }
  catch { return false; }
})();

test("Python solutions run inside the platform with the same cases", { skip: !hasPython }, async () => {
  const { runAlgorithmPractice } = await import("./algorithm-runner.js");
  const result = await runAlgorithmPractice("algo-01", "a,b=map(int,open(0).read().split());print(a+b)", "python");
  assert.equal(result.compileError, "");
  assert.ok(result.cases.length > 1);
  assert.ok(result.cases.every((fixture) => fixture.passed), JSON.stringify(result.cases));
});

test("a Python syntax error fails the case with the interpreter message", { skip: !hasPython }, async () => {
  const { runAlgorithmPractice } = await import("./algorithm-runner.js");
  const result = await runAlgorithmPractice("algo-01", "print(", "python");
  assert.equal(result.cases[0].passed, false);
  assert.match(result.cases[0].error, /SyntaxError/);
});

test("other languages are rejected and a missing python is reported", async () => {
  const { runAlgorithmPractice } = await import("./algorithm-runner.js");
  await assert.rejects(runAlgorithmPractice("algo-01", "puts 1", "ruby"), /Escolha Java, JavaScript ou Python\./);
  const savedPath = process.env.PATH;
  process.env.PATH = "";
  try {
    const result = await runAlgorithmPractice("algo-01", "print(0)", "python");
    assert.equal(result.cases[0].error, "Executável não encontrado: python.");
  } finally {
    process.env.PATH = savedPath;
  }
});

test("session completion is independent from resolving problems and can be reopened", () => {
  const before = getTrail().sheet;
  markAlgorithmDay({ day: 2, done: true });
  markAlgorithmDay({ day: 2, done: true });
  assert.deepEqual(getAlgorithms().completedDays, [1, 2]);
  assert.equal(getAlgorithms().currentDay, 3);
  markAlgorithmDay({ day: 1, done: false });
  assert.equal(getAlgorithms().currentDay, 1);
  assert.equal(getAlgorithms().practices[0].result, "autonomous");
  assert.throws(() => markAlgorithmDay({ day: 61, done: true }), /inválida/);
  assert.throws(() => markAlgorithmDay({ day: 2, done: "yes" }), /inválida/);
  assert.deepEqual(getTrail().sheet, before);
});

test("attempt validation refuses unsupported or invalid data", () => {
  assert.throws(
    () => recordAlgorithmAttempt({ ...input, practiceId: "future" }),
    /desconhecida/,
  );
  assert.throws(() => recordAlgorithmAttempt({ ...input, minutes: 0 }), /minutos/);
  assert.throws(() => recordAlgorithmAttempt({ ...input, reviewDays: -1 }), /revisão/);
  assert.throws(() => recordAlgorithmAttempt({ ...input, notes: "" }), /Descreva/);
});
