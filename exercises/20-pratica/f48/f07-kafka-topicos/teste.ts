import assert from "node:assert/strict";
import test from "node:test";

import { Topico } from "./exercicio.ts";

const montar = (n = 3): any => new Topico(n);

test("mesma chave fica na mesma partição, em ordem", () => {
  const topico = montar();
  const idas = [1, 2, 3].map((v) => topico.publicar("ticket-7", v));
  assert.equal(new Set(idas.map((i) => i.particao)).size, 1);
  assert.deepEqual(idas.map((i) => i.offset), [0, 1, 2]);
  assert.deepEqual(topico.ler("g", idas[0].particao, 9).map((r: any) => r.valor), [1, 2, 3]);
  const usadas = new Set(Array.from({ length: 200 }, (_, i) => topico.publicar(`ticket-${i}`, 0).particao));
  assert.equal(usadas.size, 3);
});
test("grupos independentes, e só avança quem confirma", () => {
  const topico = montar(1);
  for (const v of ["a", "b", "c"]) topico.publicar("x", v);
  const valores = (g: string) => topico.ler(g, 0, 2).map((r: any) => r.valor);
  assert.deepEqual([valores("custo"), valores("custo")], [["a", "b"], ["a", "b"]]);
  topico.confirmar("custo", 0, 1);
  topico.confirmar("custo", 0, 0);
  assert.deepEqual([valores("custo"), valores("qualidade")], [["c"], ["a", "b"]]);
  assert.deepEqual([topico.atraso("custo"), topico.atraso("qualidade")], [1, 3]);
});
test("voltar relê o histórico", () => {
  const topico = montar(1);
  topico.publicar("x", "a");
  topico.confirmar("g", 0, 0);
  topico.voltar("g", 0);
  assert.equal(topico.ler("g", 0, 9)[0].valor, "a");
});
test("consumidor a mais fica parado", () => {
  assert.deepEqual(montar(3).distribuir(["a", "b", "c", "d"]), { a: [0], b: [1], c: [2], d: [] });
  const cargas = Object.values(montar(5).distribuir(["a", "b"])) as number[][];
  assert.deepEqual(cargas.flat().toSorted(), [0, 1, 2, 3, 4]);
  assert.deepEqual(cargas.map((c) => c.length).toSorted(), [2, 3]);
});
