import assert from "node:assert/strict";
import test from "node:test";
import { novoBanco } from "../../_apoio/banco.js";

import { contarAbertura } from "./exercicio.ts";

async function preparar() {
  const db = await novoBanco();
  await db.exec(`CREATE TABLE consumed (consumer text, event_id text, PRIMARY KEY (consumer, event_id));
    CREATE TABLE daily_counts (day date PRIMARY KEY, total integer NOT NULL CHECK (total < 5));`);
  return { db, total: async () => (await db.query<any>("SELECT COALESCE(SUM(total), 0)::int AS n FROM daily_counts")).rows[0].n };
}
const evento = (n: number) => ({ eventId: `e${n}`, day: "2026-12-24" });

test("conta uma vez, mesmo com entregas simultâneas", async () => {
  const { db, total } = await preparar();
  const saidas = await Promise.all([1, 1, 1, 2].map((n) => contarAbertura(db, evento(n))));
  assert.deepEqual(saidas.toSorted(), ["contado", "contado", "repetido", "repetido"]);
  assert.equal(await total(), 2);
});
test("outro consumidor não atrapalha", async () => {
  const { db, total } = await preparar();
  await db.query("INSERT INTO consumed VALUES ('email', 'e1')");
  assert.equal(await contarAbertura(db, evento(1)), "contado");
  assert.equal(await total(), 1);
});
test("se a soma falhar, a próxima tentativa ainda funciona", async () => {
  const { db, total } = await preparar();
  await db.query("INSERT INTO daily_counts VALUES ('2026-12-24', 4)");
  await assert.rejects(contarAbertura(db, evento(1)), /check/i);
  await db.query("UPDATE daily_counts SET total = 0");
  assert.equal(await contarAbertura(db, evento(1)), "contado");
  assert.equal(await total(), 1);
});
