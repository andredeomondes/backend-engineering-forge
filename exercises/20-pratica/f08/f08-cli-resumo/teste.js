import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = mkdtempSync(path.join(os.tmpdir(), "cli-pratica-"));
function rodar(modelo, input = "Sem rede no 3º andar") {
  const file = path.join(dir, "modelo.mjs");
  writeFileSync(file, `let t = ""; for await (const c of process.stdin) t += c;\n${modelo}`);
  return spawnSync(process.execPath, [path.join(import.meta.dirname, "exercicio.js")], { input, encoding: "utf8", env: { ...process.env, MODELO_CMD: file } });
}

test("resume e imprime só o JSON combinado", () => {
  const r = rodar('console.log(JSON.stringify({ summary: "Resumo de " + t, priority: "high", raciocinio: "x" }))');
  assert.equal(r.status, 0);
  assert.deepEqual(JSON.parse(r.stdout), { summary: "Resumo de Sem rede no 3º andar", priority: "high" });
});
test("resposta ruim não chega ao stdout", () => {
  for (const modelo of ['console.log("oi")', 'console.log("null")', 'console.log(JSON.stringify({ summary: " ", priority: "low" }))', 'console.log(JSON.stringify({ summary: "a", priority: "urgente" }))', "process.exit(3)"]) {
    const r = rodar(modelo);
    assert.equal(r.status, 1, modelo);
    assert.equal(r.stdout, "");
    assert.ok(r.stderr.trim());
  }
});
test("entrada vazia é uso errado", () => {
  const r = rodar('console.log("{}")', "  \n");
  assert.equal(r.status, 2);
  assert.ok(r.stderr.trim());
});
