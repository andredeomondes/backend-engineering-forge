import assert from "node:assert/strict";
import test from "node:test";
import { FakeProvider } from "../src/fake-provider.ts";
import { markFailed, processSummary } from "../src/process-summary.ts";
import { MemoryStore } from "./memory-store.ts";

test("falha duas vezes e depois gera um resumo", async () => {
  const store = new MemoryStore([7]);
  const provider = new FakeProvider(2);
  for (let i = 0; i < 2; i += 1) await assert.rejects(processSummary(7, { store, provider }), /indisponível/);
  assert.equal((await store.find(7))?.status, "pending");
  assert.equal(await processSummary(7, { store, provider }), "done");
  assert.deepEqual(await store.find(7), { ticketId: 7, text: "Sem rede", status: "done", summary: "Resumo: Sem rede", attempts: 3 });
});

test("entregue de novo, não chama o provedor", async () => {
  const store = new MemoryStore([7]);
  const provider = new FakeProvider();
  assert.deepEqual([await processSummary(7, { store, provider }), await processSummary(7, { store, provider }), await processSummary(99, { store, provider })], ["done", "skipped", "skipped"]);
  assert.equal(provider.calls, 1);
});

test("desistir marca a falha, sem apagar um resumo pronto", async () => {
  const store = new MemoryStore([7, 8]);
  await processSummary(8, { store, provider: new FakeProvider() });
  await markFailed(7, store);
  await markFailed(8, store);
  assert.deepEqual([(await store.find(7))?.status, (await store.find(8))?.status], ["failed", "done"]);
});
