import assert from "node:assert/strict";
import test from "node:test";
import { novoBanco } from "../../_apoio/banco.js";

import { estornar } from "./exercicio.ts";

async function preparar() {
  const db = await novoBanco();
  await db.exec(`CREATE TABLE orders (id int PRIMARY KEY, total_cents int NOT NULL);
    CREATE TABLE refunds (id uuid PRIMARY KEY, order_id int NOT NULL REFERENCES orders(id), amount_cents int NOT NULL CHECK (amount_cents > 0), idempotency_key text NOT NULL UNIQUE);
    INSERT INTO orders VALUES (1, 10000), (2, 10000);`);
  return { db, linhas: async () => (await db.query("SELECT * FROM refunds")).rows.length };
}

test("vinte pedidos iguais e simultâneos geram um estorno", async () => {
  const { db, linhas } = await preparar();
  const r = await Promise.all(Array.from({ length: 20 }, () => estornar(db, { orderId: 1, cents: 10000, key: "k1" })));
  assert.equal(r.filter((x) => x.kind === "criado").length, 1);
  assert.equal(r.filter((x) => x.kind === "repetido").length, 19);
  assert.equal(new Set(r.map((x: any) => x.refundId)).size, 1);
  assert.equal(await linhas(), 1);
});
test("dois diferentes que passam do total geram só um", async () => {
  const { db, linhas } = await preparar();
  const r = await Promise.all(["a", "b"].map((key) => estornar(db, { orderId: 1, cents: 6000, key })));
  assert.deepEqual(r.map((x) => x.kind).toSorted(), ["criado", "limite"]);
  assert.equal((r.find((x) => x.kind === "limite") as any).disponivel, 4000);
  assert.equal(await linhas(), 1);
  assert.equal((await estornar(db, { orderId: 1, cents: 4000, key: "c" })).kind, "criado");
});
test("mesma chave com outros dados é conflito", async () => {
  const { db } = await preparar();
  await estornar(db, { orderId: 1, cents: 500, key: "k" });
  assert.deepEqual(await estornar(db, { orderId: 1, cents: 600, key: "k" }), { kind: "conflito" });
  assert.deepEqual(await estornar(db, { orderId: 2, cents: 500, key: "k" }), { kind: "conflito" });
  assert.deepEqual(await estornar(db, { orderId: 9, cents: 500, key: "z" }), { kind: "inexistente" });
});
test("valor inválido nem chega ao banco", async () => {
  for (const cents of [0, -1, 1.5, Number.NaN]) await assert.rejects(estornar(null as any, { orderId: 1, cents, key: "k" }), RangeError);
});
