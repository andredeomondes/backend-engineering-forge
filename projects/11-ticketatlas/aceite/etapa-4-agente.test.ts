import assert from "node:assert/strict";
import test from "node:test";
import { call } from "./api.ts";

async function propose(amountCents = 1000) {
  const order = (await call("MANAGER", "POST", "/orders", { totalCents: 5000 })).body;
  const { status, body } = await call("AGENT", "POST", "/proposals", { tool: "propose_refund", args: { orderId: order.id, amountCents } });
  assert.equal(status, 201);
  return { proposal: body, orderId: order.id };
}
const refunded = async (id: string) => (await call("AGENT", "GET", `/orders/${id}`)).body.refundedCents;
const approve = (id: string, argsHash: string, who: "AGENT" | "MANAGER" = "MANAGER") => call(who, "POST", `/proposals/${id}/approve`, { argsHash });

test("propor não executa nada", async () => {
  const { proposal, orderId } = await propose();
  assert.equal(proposal.status, "pending");
  assert.ok(proposal.argsHash && Date.parse(proposal.expiresAt) > Date.now());
  assert.equal(await refunded(orderId), 0);
});

test("quem propõe não aprova", async () => {
  const { proposal, orderId } = await propose();
  assert.equal((await approve(proposal.id, proposal.argsHash, "AGENT")).status, 403);
  assert.equal(await refunded(orderId), 0);
});

test("aprovar vale só para os argumentos que a pessoa viu", async () => {
  const { proposal, orderId } = await propose();
  const { proposal: another } = await propose(4000);
  assert.equal((await approve(proposal.id, another.argsHash)).status, 409);
  assert.equal(await refunded(orderId), 0);
  assert.equal((await approve(proposal.id, proposal.argsHash)).status, 200);
  assert.equal(await refunded(orderId), 1000);
});

test("dois cliques em aprovar executam uma vez", async () => {
  const { proposal, orderId } = await propose();
  const replies = await Promise.all(Array.from({ length: 10 }, () => approve(proposal.id, proposal.argsHash)));
  assert.ok(replies.some((r) => r.status === 200) && replies.every((r) => [200, 409].includes(r.status)));
  assert.equal(await refunded(orderId), 1000);
  assert.equal((await call("AGENT", "GET", `/proposals/${proposal.id}`)).body.status, "executed");
});

test("tool desconhecida ou argumento fora do schema é recusado", async () => {
  for (const body of [{ tool: "apagar_tudo", args: {} }, { tool: "propose_refund", args: { amountCents: "tudo" } }])
    assert.equal((await call("AGENT", "POST", "/proposals", body)).status, 400);
});
