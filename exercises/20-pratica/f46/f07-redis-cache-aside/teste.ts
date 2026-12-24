import assert from "node:assert/strict";
import test from "node:test";

import { criarCache } from "./exercicio.ts";

function preparar({ fora = false, inicial = null as string | null } = {}) {
  const estado = { valor: inicial, sets: [] as any[], cargas: 0, erro: "" };
  const talvez = () => { if (fora) throw new Error("ECONNREFUSED"); };
  const redis = { get: async () => { talvez(); return estado.valor; }, set: async (...a: any[]) => { talvez(); estado.sets.push(a); estado.valor = a[1]; }, del: async () => { talvez(); estado.valor = null; } };
  const cache = criarCache({ redis: redis as any, ttl: 60, carregar: async () => { estado.cargas += 1; await new Promise((ok) => setTimeout(ok, 5)); if (estado.erro) throw new Error(estado.erro); return { open: estado.cargas }; } });
  return { estado, cache };
}

test("grava com prazo, reaproveita e recarrega depois de invalidar", async () => {
  const { estado, cache } = preparar();
  assert.deepEqual([await cache.obter(), await cache.obter()], [{ open: 1 }, { open: 1 }]);
  assert.deepEqual(estado.sets[0], ["tickets:summary:v1", '{"open":1}', "EX", 60]);
  await cache.invalidar();
  assert.deepEqual(await cache.obter(), { open: 2 });
});
test("cem pedidos juntos fazem uma carga", async () => {
  const { estado, cache } = preparar();
  await Promise.all(Array.from({ length: 100 }, () => cache.obter()));
  assert.equal(estado.cargas, 1);
});
test("Redis fora do ar ou lixo na chave não derrubam a resposta", async () => {
  const fora = preparar({ fora: true });
  assert.deepEqual(await fora.cache.obter(), { open: 1 });
  await fora.cache.invalidar();
  assert.deepEqual(await preparar({ inicial: "{quebrado" }).cache.obter(), { open: 1 });
});
test("um erro da carga não fica preso", async () => {
  const { estado, cache } = preparar();
  estado.erro = "banco fora";
  await assert.rejects(cache.obter(), /banco fora/);
  estado.erro = "";
  assert.deepEqual(await cache.obter(), { open: 2 });
});
