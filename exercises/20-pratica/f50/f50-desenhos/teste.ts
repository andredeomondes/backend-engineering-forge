import assert from "node:assert/strict";
import test from "node:test";

import { trechosDaBase, espacoDosVetoresMB, cabeNoOrcamento, minutosDoAvisoGeral } from "./exercicio.ts";

test("trechos da base do enunciado", () => {
  assert.equal(trechosDaBase({ guias: 8000, palavrasPorGuia: 1200, palavrasPorTrecho: 300, sobreposicao: 50 }), 40_000);
  assert.equal(trechosDaBase({ guias: 10, palavrasPorGuia: 100, palavrasPorTrecho: 300, sobreposicao: 50 }), 10);
});
test("espaço dos vetores", () => assert.ok(Math.abs(espacoDosVetoresMB({ trechos: 40_000, dimensoes: 1024 }) - 163.84) < 1e-9));
test("etapas em paralelo contam a mais lenta", () => {
  const etapas = [{ nome: "embedding", ms: 120 }, { nome: "vetorial", ms: 80, paralelo: "busca" }, { nome: "textual", ms: 40, paralelo: "busca" }, { nome: "rerank", ms: 300 }, { nome: "modelo", ms: 4500 }];
  assert.deepEqual(cabeNoOrcamento(etapas, 6000), { total: 5000, cabe: true, maior: "modelo" });
  assert.equal(cabeNoOrcamento(etapas, 4999).cabe, false);
});
test("o aviso geral deixa espaço para o urgente", () => {
  assert.ok(Math.abs(minutosDoAvisoGeral({ usuarios: 200_000, porSegundo: 500, reservado: 0.2 }) - 8.3333) < 0.001);
});
