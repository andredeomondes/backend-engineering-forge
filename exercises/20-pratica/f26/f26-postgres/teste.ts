import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { novoBanco } from "../../_apoio/banco.js";

import { TicketRepository } from "./exercicio.ts";

async function preparar() {
  const db = await novoBanco();
  await db.exec(readFileSync(path.join(import.meta.dirname, "schema.sql"), "utf8"));
  return { db, repo: new TicketRepository(db) };
}

test("cria e lista do mais novo ao mais antigo", async () => {
  const { repo } = await preparar();
  const a = await repo.create({ title: "Sem rede", requesterId: 1 });
  await repo.create({ title: "Impressora", requesterId: 2 });
  assert.deepEqual(a, { id: a.id, title: "Sem rede", status: "open", requesterId: 1 });
  assert.deepEqual((await repo.list()).map((x) => x.title), ["Impressora", "Sem rede"]);
  assert.deepEqual(await repo.list({ status: "closed" }), []);
});

test("o banco recusa dado inválido, mesmo sem passar pelo código", async () => {
  const { db, repo } = await preparar();
  for (const title of ["", "   ", "a".repeat(81)]) await assert.rejects(repo.create({ title, requesterId: 1 }), /check/i);
  await assert.rejects(db.query("INSERT INTO tickets (title, status, requester_id) VALUES ('x', 'aberto', 1)"), /check/i);
});

test("muda o status uma vez só e registra o evento junto", async () => {
  const { db, repo } = await preparar();
  const { id } = await repo.create({ title: "Sem rede", requesterId: 1 });
  assert.equal(await repo.changeStatus(id, "open", "in_progress"), true);
  assert.equal(await repo.changeStatus(id, "open", "in_progress"), false);
  assert.equal((await db.query("SELECT * FROM ticket_events")).rows.length, 1);
});

test("se o evento falhar, o status volta atrás", async () => {
  const { db, repo } = await preparar();
  const { id } = await repo.create({ title: "Sem rede", requesterId: 1 });
  await db.exec("ALTER TABLE ticket_events ADD CONSTRAINT quebra CHECK (to_status <> 'in_progress')");
  await assert.rejects(repo.changeStatus(id, "open", "in_progress"));
  assert.equal((await repo.list())[0].status, "open");
});
