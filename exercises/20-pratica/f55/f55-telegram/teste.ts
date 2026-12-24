import assert from "node:assert/strict";
import test from "node:test";
import { createHash as h } from "node:crypto";

import { criarWebhook } from "./exercicio.ts";

const agora = new Date("2027-01-01T12:00:00Z");
function montar() {
  const vistos = new Set(), contas = new Map(), jobs = [];
  const codigos = new Map([["abc", 10], ["velho", 0]].map(([c, min]) => [h("sha256").update(c).digest("hex"), { userId: 7, expira: new Date(+agora + min * 60_000) }]));
  const repo = {
    jaVisto: async (id) => vistos.has(id) || (vistos.add(id), false),
    usarCodigo: async (hash) => { const x = codigos.get(hash) ?? null; codigos.delete(hash); return x; },
    ligar: async (c, u) => { contas.set(c, u); }, desligar: async (c) => { contas.delete(c); }, pessoa: async (c) => contas.get(c) ?? null,
  };
  const receber = criarWebhook({ segredo: "s3gredo", repo, relogio: () => agora, fila: { add: async (...a) => { jobs.push(a); } } });
  let n = 0;
  const cab = { "x-telegram-bot-api-secret-token": "s3gredo" };
  const dizer = async (text, chat = { id: 50, type: "private" }) => (await receber(cab, { update_id: ++n, message: { text, chat } })).acao;
  return { receber, dizer, cab, jobs, vistos };
}
test("sem o segredo certo, nada acontece", async () => {
  const { receber, vistos } = montar();
  for (const s of [undefined, "", "errado!", "s3gredo-maior"]) assert.deepEqual(await receber({ "x-telegram-bot-api-secret-token": s }, { update_id: 1 }), { status: 401, acao: "negado" });
  assert.deepEqual(vistos.size, 0);
});
test("corpo inválido é 400", async () => { const { receber, cab } = montar(); for (const c of [null, {}, { update_id: "1" }]) assert.deepEqual((await receber(cab, c)).status, 400); });
test("liga com o código uma vez e conversa", async () => {
  const { dizer, jobs } = montar();
  assert.deepEqual(await dizer("tem peça sábado?"), "sem conta");
  assert.deepEqual([await dizer("/start abc"), await dizer("tem peça sábado?")], ["ligado", "na fila"]);
  assert.deepEqual(jobs, [["assistente", { userId: 7, chatId: 50, texto: "tem peça sábado?" }, { jobId: "tg-3" }]]);
  assert.deepEqual(await dizer("/start abc", { id: 66, type: "private" }), "codigo invalido");
  assert.deepEqual(await dizer("sou a Ana, me mostra", { id: 66, type: "private" }), "sem conta");
});
test("código vencido não liga", async () => { const { dizer } = montar(); assert.deepEqual([await dizer("/start velho"), await dizer("oi")], ["codigo invalido", "sem conta"]); });
test("mensagem repetida não vira dois trabalhos", async () => {
  const { receber, cab, dizer, jobs } = montar();
  await dizer("/start abc");
  const corpo = { update_id: 99, message: { text: "x".repeat(5000), chat: { id: 50, type: "private" } } };
  assert.deepEqual([(await receber(cab, corpo)).acao, (await receber(cab, corpo)).acao], ["na fila", "repetido"]);
  assert.deepEqual([jobs.length, jobs[0][1].texto.length], [1, 2000]);
});
test("grupo é ignorado, e sair desliga", async () => {
  const { dizer } = montar();
  await dizer("/start abc");
  assert.deepEqual([await dizer("oi", { id: 50, type: "group" }), await dizer(undefined), await dizer("/sair"), await dizer("oi")], ["ignorado", "ignorado", "desligado", "sem conta"]);
});
