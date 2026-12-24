import assert from "node:assert/strict";
import test from "node:test";

import { escolherModo, diagnosticar } from "./exercicio.js";

const tarefa = (extra = {}) => ({ modo: "assistido", minutos: 60, retrabalho: 6, explicou: true, alterouTeste: false, ...extra });
const cinco = (...mudancas) => Array.from({ length: 5 }, (_, i) => tarefa(mudancas[i]));

test("conceito novo ou mal explicado é manual", () => {
  assert.deepEqual(escolherModo({ feitasSozinho: 0, explica: true, risco: "baixo", reversivel: true }), { modo: "manual", exigencias: [] });
  assert.equal(escolherModo({ feitasSozinho: 9, explica: false, risco: "baixo", reversivel: true }).modo, "manual");
});
test("o risco aumenta as exigências", () => {
  assert.deepEqual(escolherModo({ feitasSozinho: 2, explica: true, risco: "baixo", reversivel: true }).exigencias, ["diff pequeno"]);
  assert.deepEqual(escolherModo({ feitasSozinho: 2, explica: true, risco: "alto", reversivel: false }).exigencias, ["diff pequeno", "teste escrito por mim", "segunda revisão", "aprovação passo a passo"]);
});
test("alerta pelos números das assistidas", () => {
  assert.deepEqual(diagnosticar(cinco()), []);
  assert.deepEqual(diagnosticar([...cinco({ explicou: false }), tarefa({ modo: "manual", explicou: false, retrabalho: 900 })]), []);
  assert.deepEqual(diagnosticar(cinco({ explicou: false }, { explicou: false, retrabalho: 200 }, { alterouTeste: true })), ["voltar ao manual", "assistência não compensa", "teste alterado para passar"]);
});
test("poucos dados não viram conclusão", () => {
  assert.deepEqual(diagnosticar([tarefa({ alterouTeste: true })]), ["poucos dados"]);
});
