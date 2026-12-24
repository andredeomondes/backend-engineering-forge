import assert from "node:assert/strict";
import test from "node:test";

import { custoUSD, percentil, resumir } from "./exercicio.ts";

const preco = { input: 2, cachedInput: 0.2, output: 10 };
const perto = (a: number | null, b: number) => assert.ok(a !== null && Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test("cache custa menos e saída custa mais", () => {
  perto(custoUSD({ input: 1_000_000, cachedInput: 0, output: 0 }, preco), 2);
  perto(custoUSD({ input: 1000, cachedInput: 9000, output: 500 }, preco), 0.0088);
});
test("percentil ordena como número e não mexe na lista", () => {
  const ms = [100, 9, 20];
  assert.equal(percentil(ms, 50), 20);
  assert.equal(percentil(ms, 95), 100);
  assert.deepEqual(ms, [100, 9, 20]);
  assert.throws(() => percentil([], 95), /percentil/);
});
test("quem falhou também entra na conta", () => {
  const uso = { input: 1_000_000, cachedInput: 0, output: 0 };
  const r = resumir([{ uso, ms: 10, ok: true }, { uso, ms: 90, ok: false }], preco);
  perto(r.total, 4); perto(r.porResposta, 4);
  assert.equal(r.falhas, 1); assert.equal(r.p95, 90);
  assert.equal(resumir([{ uso, ms: 1, ok: false }], preco).porResposta, null);
});
