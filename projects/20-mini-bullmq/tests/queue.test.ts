// Precisa do Redis: docker compose up -d --wait
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { FakeProvider } from "../src/fake-provider.ts";
import { createSummaryQueue, createSummaryWorker } from "../src/queue.ts";
import { MemoryStore } from "./memory-store.ts";

const { hostname, port } = new URL(process.env.REDIS_URL ?? "redis://localhost:6379");

async function until(condition: () => Promise<boolean>, message: string): Promise<void> {
  const deadline = Date.now() + 10_000;
  while (!(await condition())) {
    assert.ok(Date.now() < deadline, message);
    await sleep(20);
  }
}

test("insiste, não duplica, esgota e reprocessa", { timeout: 40_000 }, async () => {
  const settings = { name: `teste-${randomUUID()}`, connection: { host: hostname, port: Number(port || 6379) }, attempts: 3, backoffMs: 20 };
  const store = new MemoryStore([7, 8]);
  const status = async (id: number) => (await store.find(id))?.status;
  const queue = createSummaryQueue(settings);
  await queue.enqueue(7);
  await queue.enqueue(7);

  const first = new FakeProvider(2);
  let worker = createSummaryWorker(settings, { store, provider: first });
  await until(async () => (await status(7)) === "done", "o resumo do 7 não saiu");
  await sleep(100);
  assert.equal(first.calls, 3, "duas falhas e um sucesso, sem trabalho repetido");
  await worker.close();

  worker = createSummaryWorker(settings, { store, provider: new FakeProvider(3) });
  await queue.enqueue(8);
  await until(async () => (await status(8)) === "failed", "o 8 deveria esgotar as tentativas");
  await queue.retry(8);
  await until(async () => (await status(8)) === "done", "o reprocesso do 8 não funcionou");
  await worker.close();
  await queue.close();
});
