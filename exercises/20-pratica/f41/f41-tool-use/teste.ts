import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";

import { LimiteDeChamadas, criarExecutor } from "./exercicio.ts";

const ana = { userId: 1, role: "requester" };
function montar(limites = { chamadas: 10, caracteres: 100 }) {
  const log: any[] = [];
  const tools = {
    get_ticket: { schema: z.strictObject({ ticketId: z.number().int() }), escrita: false, run: async (a: any, u: any) => { log.push([a, u]); if (a.ticketId === 99) throw new Error("ECONNREFUSED 10.0.0.5"); return { id: a.ticketId, texto: "x".repeat(a.ticketId === 5 ? 500 : 1) }; } },
    propose_refund: { schema: z.strictObject({ ticketId: z.number(), cents: z.number().positive() }), escrita: true, run: async () => { log.push("EXECUTOU"); } },
  };
  return { log, x: criarExecutor(tools, limites) };
}
const ver = (ticketId: unknown) => ({ name: "get_ticket", args: { ticketId } });

test("executa leitura com o usuário da sessão, uma vez só", async () => {
  const { x, log } = montar();
  const a = await x.executar(ver(7), ana);
  assert.deepEqual([a.ok, JSON.parse(a.content).id], [true, 7]);
  assert.deepEqual(await x.executar(ver(7), ana), a);
  assert.deepEqual(log, [[{ ticketId: 7 }, ana]]);
});
test("devolve erros curtos e úteis ao modelo", async () => {
  const { x, log } = montar();
  const desconhecida = await x.executar({ name: "run_sql", args: {} }, ana);
  assert.equal(desconhecida.ok, false); assert.match(desconhecida.content, /get_ticket/);
  const invalida = await x.executar(ver("7"), ana);
  assert.equal(invalida.ok, false); assert.match(invalida.content, /ticketId/);
  assert.equal((await x.executar({ name: "get_ticket", args: { ticketId: 7, userId: 2 } }, ana)).ok, false);
  assert.equal(log.length, 0);
  assert.deepEqual(await x.executar(ver(99), ana), { ok: false, content: "A ferramenta falhou" });
});
test("escrita vira proposta e nunca executa", async () => {
  const { x, log } = montar();
  const r = await x.executar({ name: "propose_refund", args: { ticketId: 7, cents: 500 } }, ana);
  assert.deepEqual(r.proposta, { name: "propose_refund", args: { ticketId: 7, cents: 500 } });
  assert.deepEqual(log, []);
  assert.equal((await x.executar({ name: "propose_refund", args: { ticketId: 7, cents: -1 } }, ana)).proposta, undefined);
});
test("limita tamanho e quantidade, contando as inválidas", async () => {
  const { x } = montar({ chamadas: 2, caracteres: 50 });
  const grande = await x.executar(ver(5), ana);
  assert.ok(grande.content.endsWith("[cortado]") && grande.content.length < 80);
  await x.executar(ver("ruim"), ana);
  await assert.rejects(x.executar(ver(7), ana), LimiteDeChamadas);
});
