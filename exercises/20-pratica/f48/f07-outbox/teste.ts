import assert from "node:assert/strict";
import test from "node:test";
import { novoBanco } from "../../_apoio/banco.js";

import { abrirChamado, publicarLote, limpar } from "./exercicio.ts";

async function preparar() {
  const db = await novoBanco();
  await db.exec(`CREATE TABLE tickets (id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY, title text NOT NULL);
    CREATE TABLE outbox (id uuid PRIMARY KEY, type text NOT NULL, payload jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT clock_timestamp(), published_at timestamptz);`);
  const contar = async (sql: string) => (await db.query<any>(`SELECT count(*)::int AS n FROM ${sql}`)).rows[0].n;
  return { db, contar };
}

test("chamado e evento nascem juntos ou não nascem", async () => {
  const { db, contar } = await preparar();
  const id = await abrirChamado(db, "Sem rede");
  assert.deepEqual((await db.query<any>("SELECT type, payload FROM outbox")).rows, [{ type: "ticket.created", payload: { ticketId: id } }]);
  await db.exec("ALTER TABLE outbox ADD CONSTRAINT quebra CHECK (type <> 'ticket.created') NOT VALID");
  await assert.rejects(abrirChamado(db, "Outro"));
  assert.equal(await contar("tickets"), 1);
});
test("publica em ordem, em lotes, uma vez cada", async () => {
  const { db } = await preparar();
  const ids = [];
  for (const n of [1, 2, 3]) ids.push(await abrirChamado(db, `c${n}`));
  const vistos: any[] = [];
  const enviar = async (e: any) => { vistos.push(e); };
  assert.deepEqual([await publicarLote(db, enviar, 2), await publicarLote(db, enviar, 2), await publicarLote(db, enviar, 2)], [2, 1, 0]);
  assert.deepEqual(vistos.map((e) => e.payload.ticketId), ids);
  assert.equal(new Set(vistos.map((e) => e.eventId)).size, 3);
});
test("falha no meio mantém o que saiu e guarda o resto", async () => {
  const { db, contar } = await preparar();
  for (const n of [1, 2, 3]) await abrirChamado(db, `c${n}`);
  let n = 0;
  assert.equal(await publicarLote(db, async () => { n += 1; if (n === 2) throw new Error("broker fora"); }, 10), 1);
  assert.equal(n, 2);
  assert.equal(await contar("outbox WHERE published_at IS NULL"), 2);
});
test("limpa só os publicados antigos", async () => {
  const { db, contar } = await preparar();
  for (const n of [1, 2, 3]) await abrirChamado(db, `c${n}`);
  await db.exec("UPDATE outbox SET published_at = now() - interval '10 days' WHERE payload->>'ticketId' = '1'; UPDATE outbox SET published_at = now() WHERE payload->>'ticketId' = '2'");
  assert.equal(await limpar(db, 7), 1);
  assert.equal(await contar("outbox"), 2);
});
