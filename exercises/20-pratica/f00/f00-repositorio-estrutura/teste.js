import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = mkdtempSync(path.join(os.tmpdir(), "ignore-pratica-"));
spawnSync("git", ["init"], { cwd: dir });
copyFileSync(path.join(import.meta.dirname, "gitignore.txt"), path.join(dir, ".gitignore"));
const ignorado = (file) => spawnSync("git", ["check-ignore", "-q", file], { cwd: dir }).status === 0;

test("ignora dependências e arquivos gerados", () => {
  for (const file of ["node_modules/zod/index.js", "apps/api/node_modules/a.js", "dist/main.js", "coverage/index.html", "erro.log"])
    assert.ok(ignorado(file), `${file} deveria ser ignorado`);
});

test("ignora segredos e mantém o exemplo", () => {
  for (const file of [".env", ".env.local", ".env.production"]) assert.ok(ignorado(file), `${file} deveria ser ignorado`);
  assert.ok(!ignorado(".env.example"), ".env.example precisa ir para o Git");
});

test("não esconde código nem o lockfile", () => {
  assert.ok(ignorado("node_modules/a.js"));
  for (const file of ["src/main.ts", "src/logs/logger.ts", "package-lock.json"]) assert.ok(!ignorado(file), `${file} não deveria ser ignorado`);
});
