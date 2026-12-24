import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

import { passos } from "./exercicio.js";

const dir = mkdtempSync(path.join(os.tmpdir(), "git-pratica-"));
const file = path.join(dir, "status.txt");
const git = (...args) =>
  spawnSync("git", ["-c", "user.name=Aluno", "-c", "user.email=aluno@exemplo.dev", "-c", "core.editor=true", "-c", "core.autocrlf=false", ...args], { cwd: dir, encoding: "utf8" });
git("init", "-b", "main");
writeFileSync(file, "open\n");
git("add", ".");
git("commit", "-m", "inicio");
for (const passo of passos) Array.isArray(passo) ? git(...passo) : writeFileSync(file, passo.escrever);

test("a branch tem exatamente um commit próprio", () => {
  assert.equal(git("rev-list", "--count", "main^1..fechar-chamado").stdout.trim(), "1");
});

test("main termina com um merge de dois pais e o conteúdo certo", () => {
  assert.equal(git("rev-list", "--parents", "-n", "1", "main").stdout.trim().split(" ").length, 3);
  assert.equal(readFileSync(file, "utf8").trim(), "closed");
});

test("nada ficou pendente nem com marca de conflito", () => {
  assert.ok(passos.length > 0);
  assert.equal(git("status", "--porcelain").stdout, "");
  assert.doesNotMatch(readFileSync(file, "utf8"), /<<<<|>>>>/);
});
