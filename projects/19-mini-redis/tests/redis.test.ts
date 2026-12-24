// Precisa do Redis: docker compose up -d --wait
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test, { after } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { Redis } from "ioredis";
import { RateLimiter } from "../src/rate-limiter.ts";
import { RedisCounterStore } from "../src/redis-store.ts";

const url = process.env.REDIS_URL ?? "redis://localhost:6379";
const connections = [new Redis(url), new Redis(url)];
after(() => { for (const redis of connections) redis.disconnect(); });
const limiters = (windowSeconds: number) => connections.map((redis) => new RateLimiter({ store: new RedisCounterStore(redis), limit: 5, windowSeconds, onStoreError: "deny" }));

test("duas instâncias dividem o mesmo limite", async () => {
  const user = randomUUID();
  const [a, b] = limiters(30);
  const decisions = await Promise.all(Array.from({ length: 20 }, (_, i) => (i % 2 ? a : b).check(user)));
  assert.equal(decisions.filter((d) => d.allowed).length, 5);
});

test("o prazo não é renovado por novos pedidos, e o contador some", async () => {
  const user = randomUUID();
  const [limiter] = limiters(1);
  for (let i = 0; i < 6; i += 1) await limiter.check(user);
  const deadline = Date.now() + 5_000;
  while (!(await limiter.check(user)).allowed) {
    assert.ok(Date.now() < deadline, "o usuário não voltou a passar em 5 s");
    await sleep(50);
  }
});
