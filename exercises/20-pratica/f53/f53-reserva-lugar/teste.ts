import assert from "node:assert/strict";
import test from "node:test";
import { novoBanco } from "../../_apoio/banco.js";

import { reservar } from "./exercicio.ts";

const agora = new Date("2027-03-01T20:00:00Z");
const daqui = (min) => new Date(agora.getTime() + min * 60_000);
async function preparar() {
  const db = await novoBanco();
  await db.exec(`CREATE TABLE seats (id int PRIMARY KEY, event_id int NOT NULL, status text NOT NULL DEFAULT 'free', held_by int, held_until timestamptz);
    INSERT INTO seats (id, event_id) VALUES (1,1),(2,1),(3,1),(4,1),(9,2);`);
  const pedir = (buyerId, seatIds, extra = {}) => reservar(db, { eventId: 1, buyerId, seatIds, agora, minutos: 10, ...extra });
  const donos = async () => Object.fromEntries((await db.query("SELECT id, held_by FROM seats WHERE held_by IS NOT NULL ORDER BY id")).rows.map((s) => [s.id, s.held_by]));
  return { db, pedir, donos };
}
test("trinta pessoas, uma cadeira: só uma consegue", async () => {
  const { pedir } = await preparar();
  const r = await Promise.all(Array.from({ length: 30 }, (_, i) => pedir(i + 1, [1])));
  assert.deepEqual(r.filter((x) => x.kind === "reservado").length, 1);
  assert.deepEqual(r.filter((x) => x.kind === "ocupado").length, 29);
});
test("tudo ou nada, e diz quem impediu", async () => {
  const { pedir, donos } = await preparar();
  await pedir(1, [2, 3]);
  assert.deepEqual(await pedir(2, [4, 3, 2, 1]), { kind: "ocupado", seatIds: [2, 3] });
  assert.deepEqual(await donos(), { 2: 1, 3: 1 });
});
test("prazo vencido já está livre, mesmo sem limpeza", async () => {
  const { pedir, donos } = await preparar();
  assert.deepEqual(await pedir(1, [1]), { kind: "reservado", ate: daqui(10) });
  assert.deepEqual((await pedir(2, [1], { agora: daqui(9) })).kind, "ocupado");
  assert.deepEqual(await pedir(2, [1], { agora: daqui(10) }), { kind: "reservado", ate: daqui(20) });
  assert.deepEqual(await donos(), { 1: 2 });
});
test("a própria pessoa renova, e vendido nunca volta", async () => {
  const { db, pedir } = await preparar();
  await pedir(1, [1]);
  assert.deepEqual(await pedir(1, [1, 2], { agora: daqui(5) }), { kind: "reservado", ate: daqui(15) });
  await db.exec("UPDATE seats SET status = 'sold' WHERE id = 1");
  assert.deepEqual(await pedir(1, [1], { agora: daqui(60) }), { kind: "ocupado", seatIds: [1] });
});
test("lugar de outro evento não existe aqui, e pedido inválido não toca no banco", async () => {
  const { pedir, donos } = await preparar();
  assert.deepEqual(await pedir(1, [1, 9]), { kind: "inexistente" });
  for (const ruim of [[], [1, 1], [1, 2, 3, 4, 5, 6, 7]]) await assert.rejects(pedir(1, ruim), RangeError);
  assert.deepEqual(await donos(), {});
});
