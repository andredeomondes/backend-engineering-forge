import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import path from "node:path";

const rodar = (input) => {
  const r = spawnSync(process.execPath, [path.join(import.meta.dirname, "exercicio.js")], { input: typeof input === "string" ? input : JSON.stringify(input), encoding: "utf8", env: { ...process.env, TESTES_TRAVADOS: "test/fechar.test.ts, test/abrir.test.ts" } });
  return { code: r.status, stderr: r.stderr.trim(), stdout: r.stdout };
};
const editar = (file_path) => rodar({ tool_name: "Edit", tool_input: { file_path } });
const bloqueia = (file) => { const r = editar(file); assert.equal(r.code, 2, file); assert.ok(r.stderr.length > 10, "explique o motivo em stderr"); };

test("bloqueia segredos, em qualquer forma de caminho", () => {
  for (const file of ["/repo/.env", ".env.local", "C:\\repo\\.env", "/repo/src/../.env"]) bloqueia(file);
});
test("bloqueia gabaritos e testes combinados", () => {
  for (const file of ["/repo/solutions/locked/a.md", "solutions\\locked\\a.md", "/repo/test/fechar.test.ts", "test/abrir.test.ts"]) bloqueia(file);
});
test("libera o resto em silêncio, mas ainda bloqueia o proibido", () => {
  for (const file of ["/repo/.env.example", "/repo/src/environment.ts", "/repo/test/novo.test.ts"]) assert.deepEqual(editar(file), { code: 0, stderr: "", stdout: "" }, file);
  assert.equal(rodar({ tool_name: "Bash", tool_input: { command: "npm test" } }).code, 0);
  bloqueia(".env");
});
test("na dúvida, fecha", () => { assert.equal(rodar("isto não é json").code, 2); });
