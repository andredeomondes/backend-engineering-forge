import assert from "node:assert/strict";
import test from "node:test";
import { MemoryCounterStore, RateLimiter, type CounterStore } from "../src/rate-limiter.ts";

function setup(onStoreError: "allow" | "deny" = "allow", store?: CounterStore) {
  let now = 0;
  const limiter = new RateLimiter({ store: store ?? new MemoryCounterStore(() => now), limit: 5, windowSeconds: 10, onStoreError });
  return { limiter, wait: (ms: number) => { now += ms; } };
}

test("de 20 pedidos simultâneos, passam 5", async () => {
  const { limiter } = setup();
  const decisions = await Promise.all(Array.from({ length: 20 }, () => limiter.check("ana")));
  assert.equal(decisions.filter((d) => d.allowed).length, 5);
  assert.deepEqual(decisions.slice(0, 5).map((d) => d.remaining), [4, 3, 2, 1, 0]);
  assert.equal(decisions[5].remaining, 0);
});

test("diz quanto falta e libera depois do prazo", async () => {
  const { limiter, wait } = setup();
  for (let i = 0; i < 5; i += 1) await limiter.check("ana");
  wait(2_500);
  assert.deepEqual(await limiter.check("ana"), { allowed: false, remaining: 0, retryAfterSeconds: 8 });
  wait(7_500);
  assert.equal((await limiter.check("ana")).allowed, true);
});

test("cada usuário tem o próprio limite", async () => {
  const { limiter } = setup();
  for (let i = 0; i < 6; i += 1) await limiter.check("ana");
  assert.equal((await limiter.check("bia")).allowed, true);
});

test("sem o contador, vale a decisão que você tomou", async () => {
  const broken = { hit: async () => { throw new Error("ECONNREFUSED"); } };
  assert.equal((await setup("allow", broken).limiter.check("ana")).allowed, true);
  assert.equal((await setup("deny", broken).limiter.check("ana")).allowed, false);
});
