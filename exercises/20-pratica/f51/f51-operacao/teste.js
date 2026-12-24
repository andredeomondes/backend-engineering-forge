import assert from "node:assert/strict";
import test from "node:test";

import { medir, conferir, aprovado } from "./exercicio.js";

const M = 60_000;
const ensaio = () => [{ tipo: "no_ar", em: 129 * M }, { tipo: "incidente", em: 100 * M }, { tipo: "ultimo_dado", em: 98 * M }, { tipo: "banco_pronto", em: 121 * M }, { tipo: "conferido", em: 124.5 * M }];

test("mede o ensaio da aula", () => {
  assert.deepEqual(medir(ensaio()), { rpoMin: 2, rtoMin: 29, etapas: { restaurar: 21, conferir: 3.5, religar: 4.5 } });
});
test("não inventa número com dado faltando ou trocado", () => {
  assert.throws(() => medir(ensaio().filter((e) => e.tipo !== "conferido")), /conferido/);
  assert.throws(() => medir(ensaio().map((e) => (e.tipo === "conferido" ? { ...e, em: 200 * M } : e))), /no_ar/);
});
const original = { tabelas: { tickets: 1000, refunds: 50, vazia: 0 }, maisRecente: 100 * M };
test("confere o que voltou", () => {
  assert.deepEqual(conferir(original, { tabelas: { tickets: 990, refunds: 50, vazia: 0 }, maisRecente: 95 * M }, { toleranciaMin: 5 }), []);
  assert.deepEqual(conferir(original, { tabelas: { tickets: 989, refunds: 0 }, maisRecente: 90 * M }, { toleranciaMin: 5 }), ["tickets: perdeu 11 linhas", "refunds: perdeu 50 linhas", "tabela ausente: vazia", "dado mais recente: 10 min atrás"]);
});
test("só aprova com metas e dados certos", () => {
  const medido = { rpoMin: 2, rtoMin: 29 };
  assert.equal(aprovado(medido, { rpoMin: 5, rtoMin: 30 }, []), true);
  assert.equal(aprovado(medido, { rpoMin: 5, rtoMin: 20 }, []), false);
  assert.equal(aprovado(medido, { rpoMin: 1, rtoMin: 30 }, []), false);
  assert.equal(aprovado(medido, { rpoMin: 5, rtoMin: 30 }, ["x"]), false);
});
