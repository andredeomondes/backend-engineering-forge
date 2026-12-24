import assert from "node:assert/strict";
import test from "node:test";

import { criarGateway } from "./exercicio.ts";

const falha = (status: number) => Object.assign(new Error(`status ${status}`), { status });
function montar(comportamentos: Array<() => Promise<{ texto: string; custo: number }>>, orcamento = 100) {
  const chamadas: string[] = [], registros: any[] = [];
  const modelos = comportamentos.map((f, i) => ({ nome: `m${i + 1}`, custoMaximo: 10, chamar: async () => { chamadas.push(`m${i + 1}`); return f(); } }));
  return { chamadas, registros, gateway: criarGateway({ rotas: { resumo: modelos }, orcamento, registrar: (r) => registros.push(r) }) };
}
const bom = (custo = 4) => async () => ({ texto: "resumo", custo });

test("usa o principal e registra sem o texto", async () => {
  const { gateway, chamadas, registros } = montar([bom(), bom()]);
  assert.deepEqual(await gateway.gerar("acme", "resumo", "segredo"), "resumo");
  assert.deepEqual(chamadas, ["m1"]);
  assert.deepEqual(registros, [{ empresa: "acme", capacidade: "resumo", modelo: "m1", custo: 4, tentativas: 1 }]);
  assert.deepEqual([gateway.gasto("acme"), gateway.gasto("outra")], [4, 0]);
});
test("troca em queda, limite e tempo esgotado", async () => {
  for (const erro of [falha(503), falha(429), Object.assign(new Error("tempo"), { name: "TimeoutError" })]) {
    const { gateway, registros } = montar([async () => { throw erro; }, bom(6)]);
    assert.deepEqual(await gateway.gerar("acme", "resumo", "x"), "resumo");
    assert.deepEqual([registros[0].modelo, registros[0].tentativas, gateway.gasto("acme")], ["m2", 2, 6]);
  }
});
test("erro do pedido não troca de provedor", async () => {
  const { gateway, chamadas } = montar([async () => { throw falha(400); }, bom()]);
  await assert.rejects(gateway.gerar("acme", "resumo", "x"), /status 400/);
  assert.deepEqual(chamadas, ["m1"]);
});
test("todos fora e capacidade desconhecida têm códigos próprios", async () => {
  const { gateway } = montar([async () => { throw falha(500); }, async () => { throw falha(502); }]);
  await assert.rejects(gateway.gerar("acme", "resumo", "x"), { codigo: "indisponivel" });
  await assert.rejects(gateway.gerar("acme", "toString", "x"), { codigo: "capacidade" });
  assert.deepEqual(gateway.gasto("acme"), 0);
});
test("20 chamadas juntas não furam o orçamento", async () => {
  const { gateway, chamadas } = montar([async () => { await new Promise((done) => setTimeout(done, 5)); return { texto: "ok", custo: 10 }; }], 50);
  const fim = await Promise.allSettled(Array.from({ length: 20 }, () => gateway.gerar("acme", "resumo", "x")));
  assert.deepEqual([fim.filter((f) => f.status === "fulfilled").length, chamadas.length, gateway.gasto("acme")], [5, 5, 50]);
  await assert.rejects(gateway.gerar("acme", "resumo", "x"), { codigo: "orcamento" });
  assert.deepEqual(await gateway.gerar("outra", "resumo", "x"), "ok");
});
test("a reserva que sobrou e a que falhou voltam", async () => {
  const { gateway } = montar([bom(1)], 12);
  for (let i = 0; i < 3; i += 1) await gateway.gerar("acme", "resumo", "x");
  assert.deepEqual(gateway.gasto("acme"), 3);
  const quebrado = montar([async () => { throw falha(500); }], 10).gateway;
  for (let i = 0; i < 3; i += 1) await assert.rejects(quebrado.gerar("acme", "resumo", "x"), { codigo: "indisponivel" });
});
