// O limite do atendente é seu. Diga qual é: LIMITE_ATENDENTE=5000 (em centavos).
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { call } from "./api.ts";

const limit = Number(process.env.LIMITE_ATENDENTE ?? 5000);
const order = async (totalCents: number) => (await call("MANAGER", "POST", "/orders", { totalCents })).body.id;
const refunded = async (id: string) => (await call("AGENT", "GET", `/orders/${id}`)).body.refundedCents;
const refund = (id: string, amountCents: unknown, key = randomUUID(), who: "AGENT" | "MANAGER" | "REQUESTER" = "AGENT") =>
  call(who, "POST", `/orders/${id}/refunds`, { amountCents }, { "idempotency-key": key });

test("20 pedidos iguais e simultâneos geram um estorno", async () => {
  const [id, key] = [await order(limit), randomUUID()];
  const replies = await Promise.all(Array.from({ length: 20 }, () => refund(id, 1000, key)));
  assert.ok(replies.every((r) => r.status === 201 || r.status === 200));
  assert.equal(new Set(replies.map((r) => r.body.id)).size, 1);
  assert.equal(await refunded(id), 1000);
});

test("dois pedidos diferentes não passam juntos do valor", async () => {
  const id = await order(1000);
  const replies = await Promise.all([refund(id, 700), refund(id, 700)]);
  assert.deepEqual(replies.map((r) => r.status).toSorted(), [201, 409]);
  assert.equal(await refunded(id), 700);
});

test("a mesma chave com outro valor é 409", async () => {
  const [id, key] = [await order(limit), randomUUID()];
  assert.equal((await refund(id, 100, key)).status, 201);
  assert.equal((await refund(id, 200, key)).status, 409);
  assert.equal(await refunded(id), 100);
});

test("cada papel tem o seu limite, e o valor é um inteiro positivo", async () => {
  const id = await order(limit * 3);
  assert.equal((await refund(id, limit + 1)).status, 403);
  assert.equal((await refund(id, 100, randomUUID(), "REQUESTER")).status, 403);
  assert.equal((await refund(id, limit + 1, randomUUID(), "MANAGER")).status, 201);
  for (const bad of [0, -5, 1.5, "100"]) assert.equal((await refund(id, bad)).status, 400, String(bad));
});
