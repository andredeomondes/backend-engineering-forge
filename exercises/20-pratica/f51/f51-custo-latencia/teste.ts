import assert from "node:assert/strict";
import test from "node:test";

import { chaveDeCache, rotear, valeRotear } from "./exercicio.ts";

const base = { pergunta: "Qual é o prazo?", papel: "agent", versaoGuias: "g7", prompt: "rag@3", modelo: "m1" };
const perto = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test("mesma pergunta, mesma chave; permissão muda tudo", () => {
  const chave = chaveDeCache(base);
  assert.equal(chaveDeCache({ ...base, pergunta: "  qual é  o PRAZO ?! " }), chave);
  for (const outro of [{ papel: "requester" }, { versaoGuias: "g8" }, { prompt: "rag@4" }, { modelo: "m2" }, { pergunta: "Qual e o prazo?" }]) assert.notEqual(chaveDeCache({ ...base, ...outro }), chave);
  assert.notEqual(chaveDeCache({ ...base, papel: "a-b", versaoGuias: "c" }), chaveDeCache({ ...base, papel: "a", versaoGuias: "b-c" }));
  assert.throws(() => chaveDeCache({ ...base, papel: undefined as any }), /papel/);
});
const modelo = (saida: string, usd: number, log: string[], nome: string) => async () => { log.push(nome); return { saida, usd }; };
const rodar = async (saidaBarata: any, caso = {}) => {
  const log: string[] = [];
  const barato = saidaBarata instanceof Error ? async () => { log.push("b"); throw saidaBarata; } : modelo(saidaBarata, 1, log, "b");
  return { ...(await rotear({ caso, barato: barato as any, caro: modelo("bom", 10, log, "c"), valido: (s: string) => s === "bom" })), log: log.join("") };
};
test("o caro só entra quando precisa, e a conta soma", async () => {
  assert.deepEqual(await rodar("bom"), { saida: "bom", modelo: "barato", usd: 1, log: "b" });
  assert.deepEqual(await rodar("ruim"), { saida: "bom", modelo: "caro", usd: 11, log: "bc" });
  assert.deepEqual(await rodar(Object.assign(new Error("x"), { usd: 0.5 })), { saida: "bom", modelo: "caro", usd: 10.5, log: "bc" });
  assert.deepEqual(await rodar(new Error("rede")), { saida: "bom", modelo: "caro", usd: 10, log: "bc" });
  assert.deepEqual(await rodar("bom", { dificil: true }), { saida: "bom", modelo: "caro", usd: 10, log: "c" });
});
test("rotear pode sair mais caro", () => {
  const bom = valeRotear({ usdBarato: 1, usdCaro: 10, fracaoQueSobe: 0.2 });
  perto(bom.medio, 3); perto(bom.economia, 0.7);
  perto(valeRotear({ usdBarato: 4, usdCaro: 10, fracaoQueSobe: 0.7 }).economia, -0.1);
});
