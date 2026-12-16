import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

import { algorithmCases, algorithmCaseCounts, runAlgorithmPractice, runCode, sameOutput } from "./algorithm-runner.js";
import { algorithmPractices } from "./algorithms.js";

test("every practice exposes its cases; CSES, AtCoder and LeetCode ones are filled", () => {
  const counts = algorithmCaseCounts();
  assert.equal(Object.keys(counts).length, algorithmPractices.length);
  for (const practice of algorithmPractices) {
    const host = practice.url ? new URL(practice.url).host : "";
    const single = /\/(task|tasks|problems)\//.test(practice.url ?? "");
    if (["cses.fi", "atcoder.jp", "leetcode.com"].includes(host) && single) {
      assert.ok(counts[practice.id] > 0, practice.id);
    }
  }
  assert.ok(algorithmCases("lc-217").templates.cpp.includes("containsDuplicate"));
  assert.throws(() => algorithmCases("nope"), /desconhecida/);
});

test("outputs are compared like a judge: trailing spaces and real-number error", () => {
  assert.ok(sameOutput("1 2 \r\n3\n\n", "1 2\n3"));
  assert.ok(sameOutput("0.3333333", "0.333333333"));
  assert.ok(!sameOutput("1 2", "1 3"));
  assert.ok(!sameOutput("1", "1.1"));
});

test("own cases run with the built-in ones and a practice without cases explains what to do", async () => {
  const code = 'let s = ""; for await (const c of process.stdin) s += c; console.log(s.trim());';
  const result = await runAlgorithmPractice("algo-01", code, "javascript", [{ input: "7", expected: "7" }]);
  const mine = result.cases.at(-1);
  assert.equal(mine.origin, "Meu caso");
  assert.equal(mine.passed, true);
  const empty = algorithmPractices.find((practice) => !algorithmCases(practice.id).cases.length);
  if (empty) await assert.rejects(runAlgorithmPractice(empty.id, code, "javascript"), /Meus casos/);
  await assert.rejects(runAlgorithmPractice("algo-01", code, "javascript", "x"), /casos próprios/);
});

test("the free console returns stdout, stderr and the exit code", async () => {
  const js = await runCode("console.log('oi', [1, 2]); console.error('debug'); process.exitCode = 3;", "javascript");
  assert.equal(js.stdout, "oi [ 1, 2 ]\n");
  assert.equal(js.stderr, "debug\n");
  assert.equal(js.exitCode, 3);
  const ts = await runCode("const n: number = 2;\nconsole.log(n * 21);", "typescript");
  assert.equal(ts.stdout, "42\n");
  await assert.rejects(runCode("puts 1", "ruby"), /Escolha C\+\+, C, Python/);
});

const hasCompiler = (() => {
  try { execFileSync("g++", ["--version"], { stdio: "ignore", windowsHide: true }); return true; }
  catch { return false; }
})();

test("the free console compiles C++ and reads stdin", { skip: !hasCompiler }, async () => {
  const result = await runCode("#include <iostream>\nint main(){int a;std::cin>>a;std::cout<<a*2<<'\\n';std::cerr<<\"dbg\\n\";}", "cpp", "21");
  assert.equal(result.compileError, "");
  assert.equal(result.stdout, "42\n");
  assert.equal(result.stderr, "dbg\n");
});
