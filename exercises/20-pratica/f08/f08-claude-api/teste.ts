import assert from "node:assert/strict";
import test from "node:test";

import { conversar } from "./exercicio.ts";

const roteiro = (respostas: any[]) => {
  const pedidos: any[] = [];
  return { pedidos, criar: async (pedido: any) => { pedidos.push(pedido); return respostas[Math.min(pedidos.length, respostas.length) - 1]; } };
};
const usa = (...blocos: any[]) => ({ stop_reason: "tool_use", content: blocos.map(([id, name, input]) => ({ type: "tool_use", id, name, input })) });
const fim = { stop_reason: "end_turn", content: [{ type: "text", text: "O chamado 7 está aberto." }] };

test("executa as tools pedidas e devolve a resposta final", async () => {
  const cliente = roteiro([usa(["a", "buscar", { id: 7 }], ["b", "buscar", { id: 8 }]), fim]);
  const texto = await conversar(cliente, "E o 7?", { buscar: ({ id }) => ({ id, status: "open" }) });
  assert.equal(texto, "O chamado 7 está aberto.");
  const [pergunta, assistente, resultado] = cliente.pedidos[1].messages;
  assert.equal(pergunta.content, "E o 7?");
  assert.equal(assistente.role, "assistant");
  assert.equal(resultado.role, "user");
  assert.deepEqual(resultado.content.map((b: any) => [b.type, b.tool_use_id, JSON.parse(b.content).id]), [["tool_result", "a", 7], ["tool_result", "b", 8]]);
});
test("erro da tool volta para o modelo, sem derrubar o laço", async () => {
  const cliente = roteiro([usa(["a", "apagar", {}], ["b", "quebra", {}]), fim]);
  await conversar(cliente, "?", { quebra: () => { throw new Error("banco fora"); } });
  const blocos = cliente.pedidos[1].messages[2].content;
  assert.ok(blocos.every((b: any) => b.is_error === true));
  assert.match(blocos[0].content, /apagar/);
  assert.match(blocos[1].content, /banco fora/);
});
test("para no limite de passos", async () => {
  const cliente = roteiro([usa(["a", "buscar", {}])]);
  await assert.rejects(conversar(cliente, "?", { buscar: () => 1 }, 3), /3 passos/);
  assert.equal(cliente.pedidos.length, 3);
});
