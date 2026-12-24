import assert from "node:assert/strict";
import test from "node:test";
import { novoBanco } from "../../_apoio/banco.js";

import { receber, pendentes } from "./exercicio.ts";

const TRACE = "4bf92f3577b34da6a3ce929d0e0e4736";
const msg = (id: string) => ({ id, payload: { ticketId: 7 }, traceparent: `00-${TRACE}-00f067aa0ba902b7-01` });
async function preparar() {
  const db = await novoBanco();
  await db.exec("CREATE TABLE inbox (message_id text PRIMARY KEY, payload jsonb NOT NULL, status text NOT NULL, attempts int NOT NULL, last_error text, trace_id text NOT NULL)");
  return { db, linha: async (id: string) => (await db.query<any>("SELECT * FROM inbox WHERE message_id = $1", [id])).rows[0] };
}

test("processa uma vez e leva o rastro junto", async () => {
  const { db, linha } = await preparar();
  const vistos: any[] = [];
  const processar = async (p: any, c: any) => { vistos.push([p.ticketId, c.traceId, (await linha("a")).status]); };
  assert.deepEqual([await receber(db, msg("a"), processar), await receber(db, msg("a"), processar)], ["processada", "repetida"]);
  assert.deepEqual(vistos, [[7, TRACE, "received"]]);
  assert.equal((await linha("a")).trace_id, TRACE);
});
test("a que falhou é tentada de novo, e o erro sobe", async () => {
  const { db, linha } = await preparar();
  await assert.rejects(receber(db, msg("a"), async () => { throw new Error("x".repeat(500)); }), /x{500}/);
  const falhou = await linha("a");
  assert.deepEqual([falhou.status, falhou.attempts, falhou.last_error.length], ["failed", 1, 200]);
  assert.equal(await receber(db, msg("a"), async () => {}), "processada");
  assert.deepEqual([(await linha("a")).status, (await linha("a")).last_error], ["processed", null]);
});
test("lista o que ficou para trás, até o limite", async () => {
  const { db } = await preparar();
  await receber(db, msg("ok"), async () => {});
  for (const id of ["c", "b", "b", "b"]) await receber(db, msg(id), async () => { throw new Error("fora"); }).catch(() => {});
  await db.query("INSERT INTO inbox VALUES ('a', '{}', 'received', 0, NULL, 't')");
  assert.deepEqual(await pendentes(db, 3), ["a", "c"]);
});
