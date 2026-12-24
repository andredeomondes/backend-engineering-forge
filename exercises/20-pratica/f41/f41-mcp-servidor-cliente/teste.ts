import assert from "node:assert/strict";
import test from "node:test";

import { criarServidor } from "./exercicio.ts";

const ana = { userId: 1, role: "requester" }, bia = { userId: 2, role: "agent" };
const execucoes: any[] = [];
const servidor = criarServidor({ nome: "ticketatlas", versao: "1.0.0", tools: {
  get_ticket: { description: "Lê um chamado", inputSchema: { type: "object" }, roles: ["requester", "agent"], run: async (a, u) => { execucoes.push([a, u]); if (a.ticketId === 99) throw new Error("O chamado 99 não existe"); return { id: a.ticketId }; } },
  list_queue: { description: "Fila do time", inputSchema: { type: "object" }, roles: ["agent"], run: async () => "vazia" },
} });
const pedir = (method: string, params?: any, usuario = ana, id: any = 1) => servidor(JSON.stringify({ jsonrpc: "2.0", id, method, params }), usuario);

test("se apresenta e fica em silêncio nas notificações", async () => {
  assert.deepEqual(await pedir("initialize", { protocolVersion: "2025-06-18" }, ana, 0), { jsonrpc: "2.0", id: 0, result: { protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "ticketatlas", version: "1.0.0" } } });
  assert.equal(await servidor(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }), ana), null);
});
test("lista só o que o papel pode usar", async () => {
  assert.deepEqual((await pedir("tools/list")).result.tools, [{ name: "get_ticket", description: "Lê um chamado", inputSchema: { type: "object" } }]);
  assert.equal((await pedir("tools/list", undefined, bia)).result.tools.length, 2);
});
test("chama com o usuário e devolve o erro da tool ao modelo", async () => {
  assert.deepEqual((await pedir("tools/call", { name: "get_ticket", arguments: { ticketId: 7 } }, ana, "x")), { jsonrpc: "2.0", id: "x", result: { content: [{ type: "text", text: '{"id":7}' }] } });
  assert.deepEqual(execucoes.at(-1), [{ ticketId: 7 }, ana]);
  assert.deepEqual((await pedir("tools/call", { name: "get_ticket", arguments: { ticketId: 99 } })).result, { content: [{ type: "text", text: "O chamado 99 não existe" }], isError: true });
  assert.equal((await pedir("tools/call", { name: "list_queue" }, bia)).result.content[0].text, "vazia");
});
test("tool proibida e inexistente são iguais por fora", async () => {
  const proibida = (await pedir("tools/call", { name: "list_queue" })).error;
  const falsa = (await pedir("tools/call", { name: "nada" })).error;
  assert.equal(proibida.code, -32602);
  assert.equal(proibida.message.replace("list_queue", "X"), falsa.message.replace("nada", "X"));
});
test("erros de protocolo", async () => {
  assert.equal((await pedir("tools/apagar")).error.code, -32601);
  const quebrado = await servidor("{", ana);
  assert.deepEqual([quebrado.id, quebrado.error.code], [null, -32700]);
});
