import assert from "node:assert/strict";
import { createHmac, randomUUID } from "node:crypto";
import test from "node:test";
import { call, hold, newEvent } from "./api.ts";

const base = process.env.BASE_URL;
const limit = Number(process.env.STAFF_REFUND_LIMIT ?? 1000);
const price = limit * 3;

async function order() {
  const { id, seats } = await newEvent({ priceCents: price });
  const { body } = await hold("BUYER", id, [seats[0].id]);
  const { status, body: confirmed } = await call("BUYER", "POST", `/holds/${body.id}/confirm`);
  assert.equal(status, 201);
  assert.deepEqual(confirmed.tickets, [], "o ingresso saiu antes do pagamento");
  return confirmed.orderId;
}
async function pay(orderId: unknown, { id = randomUUID(), status = "paid", signature = "" } = {}) {
  const body = JSON.stringify({ id, orderId, status });
  const good = createHmac("sha256", process.env.PAYMENT_SECRET ?? "teste").update(body).digest("hex");
  return (await fetch(`${base}/webhooks/payments`, { method: "POST", body, headers: { "content-type": "application/json", "x-signature": signature || good } })).status;
}
const read = async (id: unknown) => (await call("BUYER", "GET", `/orders/${id}`)).body;
const refund = (id: unknown, amountCents: unknown, who: "STAFF" | "ORGANIZER" | "BUYER" = "ORGANIZER", key = randomUUID()) =>
  call(who, "POST", `/orders/${id}/refunds`, { amountCents }, { "idempotency-key": key });

test("assinatura errada é 401, e nada muda", async () => {
  const id = await order();
  assert.equal(await pay(id, { signature: "00" }), 401);
  assert.equal((await read(id)).status, "pending");
});

test("vinte avisos iguais e simultâneos confirmam uma vez", async () => {
  const id = await order();
  const before = (await call("BUYER", "GET", "/me/tickets")).body.length;
  const event = randomUUID();
  assert.deepEqual(new Set(await Promise.all(Array.from({ length: 20 }, () => pay(id, { id: event })))), new Set([200]));
  assert.equal((await read(id)).status, "paid");
  assert.equal((await call("BUYER", "GET", "/me/tickets")).body.length, before + 1);
});

test("um aviso atrasado de falha não desfaz o pago", async () => {
  const id = await order();
  await pay(id);
  assert.equal(await pay(id, { status: "failed" }), 200);
  assert.equal((await read(id)).status, "paid");
});

test("reembolso repetido sai uma vez, e a soma não passa do pago", async () => {
  const id = await order();
  await pay(id);
  const key = randomUUID();
  const replies = await Promise.all(Array.from({ length: 10 }, () => refund(id, limit, "ORGANIZER", key)));
  assert.equal(new Set(replies.map((r) => r.body.id)).size, 1);
  assert.equal((await read(id)).refundedCents, limit);
  assert.equal((await refund(id, limit + 1, "ORGANIZER", key)).status, 409);
  const two = await Promise.all([refund(id, limit * 2), refund(id, limit * 2)]);
  assert.deepEqual(two.map((r) => r.status).toSorted(), [201, 409]);
  assert.equal((await read(id)).refundedCents, price);
});

test("cada papel tem o seu limite", async () => {
  const id = await order();
  await pay(id);
  assert.equal((await refund(id, limit + 1, "STAFF")).status, 403);
  assert.equal((await refund(id, 1, "BUYER")).status, 403);
  for (const bad of [0, -1, 1.5, "1"]) assert.equal((await refund(id, bad)).status, 400, String(bad));
  assert.equal((await refund(id, limit, "STAFF")).status, 201);
  assert.equal((await call("OTHER", "GET", `/orders/${id}`)).status, 404);
});
