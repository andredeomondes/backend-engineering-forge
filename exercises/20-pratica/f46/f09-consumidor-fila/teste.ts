import assert from "node:assert/strict";
import test from "node:test";

import { processarResumo } from "./exercicio.ts";

function preparar(ticket: any = { id: 7, text: "Sem rede", version: 1 }) {
  const estado: any = { ticket, resumo: null, geracoes: 0, durante: () => {} };
  const deps = {
    tickets: { buscar: async () => (estado.ticket ? { ...estado.ticket } : null) },
    resumos: { buscar: async () => estado.resumo, salvar: async (_id: number, r: any) => { if (r.version !== estado.ticket.version) return false; estado.resumo = r; return true; } },
    gerar: async (texto: string) => { estado.geracoes += 1; estado.durante(); return `Resumo: ${texto}`; },
  };
  return { estado, rodar: () => processarResumo({ ticketId: 7 }, deps) };
}

test("gera uma vez, mesmo com o job repetido", async () => {
  const { estado, rodar } = preparar();
  assert.deepEqual([await rodar(), await rodar()], ["feito", "repetido"]);
  assert.equal(estado.geracoes, 1);
  assert.deepEqual(estado.resumo, { texto: "Resumo: Sem rede", version: 1 });
});
test("texto novo gera resumo novo; chamado apagado é ignorado", async () => {
  const { estado, rodar } = preparar();
  await rodar();
  estado.ticket = { id: 7, text: "Sem rede no 3º", version: 2 };
  assert.equal(await rodar(), "feito");
  assert.equal(estado.resumo.version, 2);
  estado.ticket = null;
  assert.equal(await rodar(), "ignorado");
});
test("se o texto mudar no meio, tenta de novo com o novo", async () => {
  const { estado, rodar } = preparar();
  estado.durante = () => { estado.ticket = { id: 7, text: "Novo texto", version: 2 }; };
  await assert.rejects(rodar());
  assert.equal(estado.resumo, null);
  estado.durante = () => {};
  assert.equal(await rodar(), "feito");
  assert.equal(estado.resumo.texto, "Resumo: Novo texto");
});
