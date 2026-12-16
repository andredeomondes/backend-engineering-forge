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
  // O XP da trilha principal não muda; só o progresso paralelo de DSA.
  const before = { ...getTrail().sheet, dsa: null };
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
  assert.deepEqual({ ...getTrail().sheet, dsa: null }, before);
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

test("calendar keeps the first 60 sessions and continues with consecutive roadmap sessions", () => {
  const data = getAlgorithms();
  assert.ok(data.calendar.length > 250);
  assert.deepEqual(
    data.calendar.map((entry) => entry.day),
    Array.from({ length: data.calendar.length }, (_, index) => index + 1),
  );
  assert.equal(data.calendar[0].practiceId, "algo-01");
  assert.equal(data.calendar[59].block, "Revisão e próximo ciclo");
  assert.equal(data.calendar[60].stage, "Etapa 2 · C++ de competição e busca completa");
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
      [
        "codeforces.com", "leetcode.com", "cses.fi", "atcoder.jp", "www.spoj.com", "br.spoj.com",
        "judge.beecrowd.com", "neps.academy", "old.neps.academy", "open.kattis.com",
        "olimpiada.ic.unicamp.br", "www.codechef.com", "onlinejudge.org", "www.hackerrank.com", "usaco.org",
      ].includes(new URL(practice.url).hostname),
      practice.url,
    );
    assert.ok(["2026-11-19", "2026-12-15"].includes(practice.verifiedOn));
    assert.doesNotMatch(`${practice.contract} ${practice.statement}`, /\bJava\b|int\[\]/);
  }
  for (const session of data.calendar) {
    assert.ok(session.stage.startsWith("Etapa "));
    if (session.lesson) assert.match(session.lesson.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  }
});

test("Maratona UFMG lists: levels 1 and 2 become sessions, links are clean and unique", async () => {
  const { ufmgPractices } = await import("./algorithm-roadmap.js");
  const { calendar } = getAlgorithms();
  const used = new Set(calendar.map((entry) => entry.practiceId));
  assert.ok(ufmgPractices.length > 400);
  assert.equal(new Set(ufmgPractices.map((practice) => practice.url)).size, ufmgPractices.length);
  for (const practice of ufmgPractices) {
    assert.doesNotMatch(practice.url, /urionlinejudge|\/group\/|submission|attachments|google\.com/);
    assert.equal(used.has(practice.id), practice.level < 3, practice.id);
  }
  for (const stage of new Set(calendar.map((entry) => entry.stage))) {
    const sessions = calendar.filter((entry) => entry.stage === stage);
    if (stage.startsWith("Etapa 1 ") || stage.startsWith("Etapa 14 ")) continue;
    assert.equal(sessions.at(-1).block, "Contest e revisão", stage);
  }
});

test("every Maratona UFMG lesson appears in the roadmap and CSES links match their IDs", async () => {
  const { ufmgLessons, csesPractices } = await import("./algorithm-roadmap.js");
  const { calendar } = getAlgorithms();
  const used = new Set(calendar.filter((entry) => entry.lesson).map((entry) => entry.lesson.url));
  for (const lesson of Object.values(ufmgLessons)) assert.ok(used.has(lesson.url), lesson.title);
  for (const practice of csesPractices) {
    assert.equal(practice.url, `https://cses.fi/problemset/task/${practice.id.slice(5)}`);
    assert.ok(calendar.some((entry) => entry.practiceId === practice.id), practice.id);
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
  await assert.rejects(runAlgorithmPractice("algo-02-variation", code, "unsupported"), /Escolha C\+\+, Python, Java ou JavaScript\./);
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
  await assert.rejects(runAlgorithmPractice("algo-01", "puts 1", "ruby"), /Escolha C\+\+, Python, Java ou JavaScript\./);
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
  // O XP da trilha principal não muda; só o progresso paralelo de DSA.
  const before = { ...getTrail().sheet, dsa: null };
  markAlgorithmDay({ day: 2, done: true });
  markAlgorithmDay({ day: 2, done: true });
  assert.deepEqual(getAlgorithms().completedDays, [1, 2]);
  assert.equal(getAlgorithms().currentDay, 3);
  markAlgorithmDay({ day: 1, done: false });
  assert.equal(getAlgorithms().currentDay, 1);
  assert.equal(getAlgorithms().practices[0].result, "autonomous");
  assert.throws(() => markAlgorithmDay({ day: getAlgorithms().calendar.length + 1, done: true }), /inválida/);
  assert.throws(() => markAlgorithmDay({ day: 2, done: "yes" }), /inválida/);
  assert.deepEqual({ ...getTrail().sheet, dsa: null }, before);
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

const hasCompiler = (() => {
  try { execFileSync("g++", ["--version"], { stdio: "ignore", windowsHide: true }); return true; }
  catch { return false; }
})();

test("C++ solutions compile with g++ and run against the same cases", { skip: !hasCompiler }, async () => {
  const { runAlgorithmPractice } = await import("./algorithm-runner.js");
  const code = "#include <bits/stdc++.h>\nint main(){long long a,b;std::cin>>a>>b;std::cout<<a+b<<'\\n';}";
  const result = await runAlgorithmPractice("algo-01", code, "cpp");
  assert.equal(result.compileError, "");
  assert.ok(result.cases.length > 1);
  assert.ok(result.cases.every((fixture) => fixture.passed), JSON.stringify(result.cases));
  const broken = await runAlgorithmPractice("algo-01", "int main( {", "cpp");
  assert.match(broken.compileError, /error/);
  assert.deepEqual(broken.cases, []);
});

test("C++ is the default language and a missing compiler is explained", async () => {
  const { runAlgorithmPractice } = await import("./algorithm-runner.js");
  const savedPath = process.env.PATH;
  process.env.PATH = "";
  try {
    const result = await runAlgorithmPractice("algo-01", "int main(){}");
    assert.match(result.compileError, /Executável não encontrado: g\+\+\..*MSYS2/);
  } finally {
    process.env.PATH = savedPath;
  }
});
