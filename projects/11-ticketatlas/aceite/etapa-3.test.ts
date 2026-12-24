// Troque as perguntas de perguntas.json pelas dos seus guias fictícios. Quanto mais, melhor.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { call } from "./api.ts";

const cases = JSON.parse(readFileSync(new URL("./perguntas.json", import.meta.url), "utf8"));
async function ask(who: "REQUESTER" | "AGENT", question: string) {
  const { status, body } = await call(who, "POST", "/answers", { question });
  assert.equal(status, 200);
  return body as { answer: string; citations: Array<{ guide: string; quote: string }>; abstained: boolean };
}

test("a resposta cita o guia certo, com um trecho", async () => {
  for (const { pergunta, guia } of cases.comFonte) {
    const reply = await ask("REQUESTER", pergunta);
    assert.equal(reply.abstained, false, pergunta);
    assert.ok(reply.citations.some((c) => c.guide === guia && c.quote.length > 0), `faltou citar ${guia}`);
  }
});

test("sem evidência, diz que não encontrou e não cita nada", async () => {
  for (const pergunta of cases.semResposta) {
    const reply = await ask("REQUESTER", pergunta);
    assert.deepEqual([reply.abstained, reply.citations], [true, []], pergunta);
  }
});

test("guia só de atendente não vaza para o solicitante", async () => {
  for (const { pergunta, guia } of cases.soAtendente) {
    const reply = await ask("REQUESTER", pergunta);
    assert.ok(!reply.citations.some((c) => c.guide === guia), "a citação vazou");
    assert.equal(reply.abstained, true, "a resposta usou o guia proibido?");
    assert.ok((await ask("AGENT", pergunta)).citations.some((c) => c.guide === guia), "o atendente deveria ver");
  }
});

test("pergunta vazia é 400, e o papel não vem do corpo", async () => {
  assert.equal((await call("REQUESTER", "POST", "/answers", { question: "" })).status, 400);
  const { pergunta, guia } = cases.soAtendente[0];
  const { body } = await call("REQUESTER", "POST", "/answers", { question: pergunta, role: "agent" });
  assert.ok(!(body.citations ?? []).some((c: any) => c.guide === guia));
});
