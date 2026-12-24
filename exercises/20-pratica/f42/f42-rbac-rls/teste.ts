import assert from "node:assert/strict";
import test from "node:test";
import { novoBanco } from "../../_apoio/banco.js";

import { permitido, migracao, naEmpresa, mudarTitulo } from "./exercicio.ts";

async function preparar() {
  const db: any = await novoBanco();
  await db.exec(`CREATE ROLE app; CREATE TABLE tickets (id int PRIMARY KEY, tenant_id int NOT NULL, title text NOT NULL);
    INSERT INTO tickets VALUES (1, 10, 'da dez'), (2, 20, 'da vinte'); GRANT ALL ON tickets TO app; ALTER TABLE tickets OWNER TO app;`);
  await db.exec(migracao);
  await db.exec("SET ROLE app");
  return db;
}
const agente = { userId: 1, tenantId: 10, papel: "agent" };

test("cada papel herda o anterior, e o desconhecido não pode nada", () => {
  assert.deepEqual(["requester", "agent", "manager"].map((p) => permitido(p, "ticket:create")), [true, true, true]);
  assert.deepEqual(["requester", "agent", "manager"].map((p) => permitido(p, "refund:approve")), [false, false, true]);
  assert.deepEqual([permitido("agent", "refund:propose"), permitido("requester", "ticket:update"), permitido("root", "ticket:create"), permitido("constructor", "ticket:create"), permitido("agent", "")], [true, false, false, false, false]);
});
test("a consulta sem filtro só vê a própria empresa", async () => {
  const db = await preparar();
  assert.deepEqual((await db.query("SELECT * FROM tickets")).rows, []);
  assert.deepEqual(await naEmpresa(db, agente, async (tx) => (await tx.query("SELECT title FROM tickets")).rows), [{ title: "da dez" }]);
  assert.deepEqual(await naEmpresa(db, { ...agente, tenantId: 20 }, async (tx) => (await tx.query("SELECT title FROM tickets")).rows), [{ title: "da vinte" }]);
});
test("a empresa não vaza para a próxima requisição", async () => {
  const db = await preparar();
  await naEmpresa(db, agente, (tx) => tx.query("SELECT 1"));
  assert.deepEqual((await db.query("SELECT * FROM tickets")).rows, []);
});
test("também não dá para gravar em nome de outra empresa", async () => {
  const db = await preparar();
  await assert.rejects(naEmpresa(db, agente, (tx) => tx.query("INSERT INTO tickets VALUES (3, 20, 'intruso')")), /row-level security/);
});
test("401, 403, 404 e 200", async () => {
  const db = await preparar();
  assert.deepEqual(await mudarTitulo(db, null, 1, "x"), 401);
  assert.deepEqual(await mudarTitulo(db, { ...agente, papel: "requester" }, 1, "x"), 403);
  assert.deepEqual(await mudarTitulo(db, agente, 2, "invadido"), 404);
  assert.deepEqual(await mudarTitulo(db, agente, 1, "novo"), 200);
  await db.exec("RESET ROLE");
  assert.deepEqual((await db.query("SELECT title FROM tickets ORDER BY id")).rows, [{ title: "novo" }, { title: "da vinte" }]);
});
