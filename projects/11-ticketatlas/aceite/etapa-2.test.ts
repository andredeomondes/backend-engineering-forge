// Rode primeiro com o provedor DESLIGADO e PROVEDOR=fora. Depois ligue e rode com PROVEDOR=ligado.
import assert from "node:assert/strict";
import test from "node:test";
import { call, openTicket, until } from "./api.ts";

const mode = process.env.PROVEDOR ?? "ligado";
const summary = async (id: number) => (await call("AGENT", "GET", `/tickets/${id}`)).body.summary;

test("abrir o chamado não espera a IA", async () => {
  const started = performance.now();
  const { id } = await openTicket("A VPN cai toda manhã");
  assert.ok(performance.now() - started < 1000, "a resposta passou de 1 s: a IA está dentro da requisição?");
  assert.ok(["pending", "done"].includes((await summary(id)).status));
});

test("com o provedor fora, o chamado segue utilizável", { skip: mode !== "fora" }, async () => {
  const { id } = await openTicket("Sem provedor");
  assert.equal((await call("AGENT", "PATCH", `/tickets/${id}/status`, { status: "in_progress" })).status, 200);
  assert.notEqual((await summary(id)).status, "done");
});

test("com o provedor ligado, o resumo sai e a prioridade é da lista", { skip: mode === "fora" }, async () => {
  const { id } = await openTicket("Ninguém consegue emitir nota desde as 9h");
  const done = await until(() => summary(id), (s) => s.status === "done", 60_000, "o resumo não saiu em 60 s");
  assert.ok(done.text.length > 0 && done.text.length <= 500);
  assert.ok(["low", "medium", "high"].includes(done.suggestedPriority));
});

test("ao religar, os pendentes saem sem ninguém reenviar", { skip: mode === "fora" }, async () => {
  const pending = async () => (await call("AGENT", "GET", "/tickets?summary=pending")).body.items.length;
  await until(pending, (n) => n === 0, 60_000, "ainda há resumos pendentes");
});
