import assert from "node:assert/strict";
import test from "node:test";

import { lerConfig } from "./exercicio.js";

const bom = { DATABASE_URL: "postgres://app@localhost/tickets", SESSION_SECRET: "s".repeat(32) };

test("devolve a configuração com porta padrão", () => {
  assert.deepEqual(lerConfig(bom), { port: 3000, databaseUrl: bom.DATABASE_URL, sessionSecret: bom.SESSION_SECRET });
  assert.equal(lerConfig({ ...bom, PORT: "8080" }).port, 8080);
});

test("recusa porta que não é um inteiro válido", () => {
  for (const PORT of ["0", "70000", "80a", "", "3.5"]) assert.throws(() => lerConfig({ ...bom, PORT }), /PORT/);
});

test("um erro só cita tudo que está errado", () => {
  assert.throws(() => lerConfig({ PORT: "x" }), (erro) => /PORT/.test(erro.message) && /DATABASE_URL/.test(erro.message) && /SESSION_SECRET/.test(erro.message));
});

test("o erro nunca mostra o valor", () => {
  assert.throws(() => lerConfig({ DATABASE_URL: "mysql://root:senha123@db", SESSION_SECRET: "curto-e-secreto" }), (erro) => /DATABASE_URL/.test(erro.message) && !/senha123|curto-e-secreto/.test(erro.message));
});
