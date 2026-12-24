import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { checkGuideEvent } from "../publisher-ts/guide-event.ts";
import { topology } from "../publisher-ts/topology.ts";

const { valid, invalid } = JSON.parse(readFileSync(new URL("../contracts/examples.json", import.meta.url), "utf8"));
const queue = (name: string) => topology.queues.find((q) => q.name === name) ?? assert.fail(`falta a fila ${name}`);

test("aceita e recusa os mesmos exemplos do Python", () => {
  for (const event of valid) assert.deepEqual(checkGuideEvent(event), event);
  for (const { why, event } of invalid) assert.throws(() => checkGuideEvent(event), /Campo inválido/, why);
});

test("indexação e auditoria recebem o evento, e o inválido tem para onde ir", () => {
  assert.deepEqual(topology.exchanges, { guides: "topic", "guides.dlx": "fanout" });
  for (const name of ["guides.index", "guides.audit"]) {
    assert.equal(queue(name).bind, "guide.*");
    assert.equal(queue(name).arguments?.["x-dead-letter-exchange"], "guides.dlx");
  }
  assert.ok(queue("guides.failed"));
});

test("a nova tentativa volta só para o indexador", () => {
  const retry = queue("guides.index.retry");
  assert.equal(retry.bind, undefined);
  assert.deepEqual(retry.arguments, { "x-message-ttl": 5000, "x-dead-letter-exchange": "", "x-dead-letter-routing-key": "guides.index" });
});
