import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as esperar } from "node:timers/promises";

import { criarRastreador } from "./exercicio.ts";

function montar(exportar?: (s: any) => void) {
  const spans: any[] = [];
  let relogio = 0, id = 0;
  return { spans, r: criarRastreador({ agora: () => (relogio += 10), novoId: () => `i${(id += 1)}`, exportar: exportar ?? ((s) => { spans.push(structuredClone(s)); }) }) };
}

test("monta a árvore, mesmo com passos em paralelo", async () => {
  const { spans, r } = montar();
  const valor = await r.rodar("responder", { papel: "agent" }, async () => {
    await esperar(1);
    await Promise.all([r.rodar("vetorial", {}, () => esperar(3)), r.rodar("textual", {}, async () => { await esperar(1); await r.rodar("sql", {}, () => 1); })]);
    return "ok";
  });
  assert.equal(valor, "ok");
  const por = Object.fromEntries(spans.map((s) => [s.nome, s]));
  assert.equal(por.responder.parentId, null);
  assert.deepEqual([por.vetorial.parentId, por.textual.parentId, por.sql.parentId], [por.responder.id, por.responder.id, por.textual.id]);
  assert.equal(new Set(spans.map((s) => s.traceId)).size, 1);
  assert.ok(spans.every((s) => s.fim > s.inicio && s.status === "ok"));
  await r.rodar("outro", {}, () => 1);
  assert.notEqual(spans.at(-1).traceId, por.responder.traceId);
});
test("registra o erro e o deixa subir", async () => {
  const { spans, r } = montar();
  await assert.rejects(r.rodar("modelo", {}, async () => { throw new Error("429"); }), /429/);
  assert.deepEqual([spans[0].status, spans[0].atributos.erro], ["erro", "429"]);
});
test("guarda o tamanho, nunca o texto", async () => {
  const { spans, r } = montar();
  await r.rodar("modelo", { prompt: "CPF 529", modelo: "m1" }, (span) => { span.anotar({ resposta: "olá", tokens: 9 }); });
  assert.deepEqual(spans[0].atributos, { prompt_chars: 7, modelo: "m1", resposta_chars: 3, tokens: 9 });
});
test("telemetria fora do ar não derruba nada", async () => {
  const { r } = montar(() => { throw new Error("sem rede"); });
  assert.equal(await r.rodar("x", {}, () => 7), 7);
});
