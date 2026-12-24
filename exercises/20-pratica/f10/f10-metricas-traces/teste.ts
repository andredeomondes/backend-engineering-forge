import assert from "node:assert/strict";
import test from "node:test";

import { Histograma, continuar } from "./exercicio.ts";

const H: any = Histograma;
test("percentil pela faixa, juntando séries", () => {
  const h = new H([100, 500, 1000]);
  for (let i = 0; i < 90; i += 1) h.observar(100, { rota: "/a", status: 200 });
  for (let i = 0; i < 9; i += 1) h.observar(700, { rota: "/b", status: 200 });
  h.observar(9000, { rota: "/b", status: 500 });
  assert.deepEqual([h.percentil(50), h.percentil(90), h.percentil(95), h.percentil(100)], [100, 100, 1000, Infinity]);
  assert.equal(h.percentil(50, { rota: "/b" }), 1000);
  assert.equal(h.percentil(50, { rota: "/z" }), null);
});
test("taxa de erro não culpa o cliente", () => {
  const h = new H([100]);
  for (const status of [200, 404, 500, 503]) h.observar(1, { rota: "/a", status });
  assert.equal(h.taxaDeErro(), 0.5);
  assert.equal(h.taxaDeErro({ rota: "/z" }), null);
});
test("recusa rótulo que explode a quantidade de séries", () => {
  assert.throws(() => new H([1]).observar(1, { rota: "/a", userId: 7 }), /userId/);
});
test("continua o trace recebido ou começa outro", () => {
  let n = 0;
  const novo = (bytes: number) => String((n += 1)).padStart(bytes * 2, "a");
  const trace = "4bf92f3577b34da6a3ce929d0e0e4736", pai = "00f067aa0ba902b7";
  const r = continuar(`00-${trace}-${pai}-00`, novo);
  assert.deepEqual(r, { traceId: trace, parentId: pai, header: `00-${trace}-${"a".repeat(15)}1-00` });
  for (const ruim of [undefined, "", "lixo", `00-${"0".repeat(32)}-${pai}-01`, `00-${trace}-${"0".repeat(16)}-01`, `00-${trace.toUpperCase()}-${pai}-01`]) {
    const novoTrace = continuar(ruim, novo);
    assert.equal(novoTrace.parentId, null);
    assert.notEqual(novoTrace.traceId, trace);
    assert.match(novoTrace.header, /^00-[0-9a-f]{32}-[0-9a-f]{16}-01$/);
  }
});
