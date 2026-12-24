import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import path from "node:path";

const input = "open Impressora parada\nclosed Senha trocada\nopen Sem rede\n\n";
const run = (args, stdin = input) =>
  spawnSync(process.execPath, [path.join(import.meta.dirname, "exercicio.js"), ...args], { input: stdin, encoding: "utf8" });

test("conta só as linhas do status pedido", () => {
  const { stdout, status } = run(["open"]);
  assert.equal(stdout.trim(), "2");
  assert.equal(status, 0);
});

test("sem argumento conta as linhas não vazias", () => {
  assert.equal(run([]).stdout.trim(), "3");
});

test("nada encontrado sai com código 1", () => {
  const { stdout, status } = run(["in_progress"]);
  assert.equal(stdout.trim(), "0");
  assert.equal(status, 1);
});

test("uso errado escreve em stderr e sai com 2", () => {
  const { stdout, stderr, status } = run(["open", "closed"]);
  assert.equal(stdout, "");
  assert.match(stderr, /uso/i);
  assert.equal(status, 2);
});
