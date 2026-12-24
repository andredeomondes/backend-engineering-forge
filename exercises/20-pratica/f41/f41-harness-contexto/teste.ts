import assert from "node:assert/strict";
import test from "node:test";

import { montarContexto } from "./exercicio.ts";

type Mensagem = import("./exercicio.ts").Mensagem;
const m = (id: string, custo: number, tipo: any = "assistente", extra = {}): Mensagem => ({ id, tipo, texto: "x".repeat(custo), ...extra });
const montar = (lista: Mensagem[], orcamento: number, tamanhoResumo = 1) => {
  let fora: string[] = [];
  const saida = montarContexto(lista, { orcamento, tokens: (s) => s.length, resumir: (d) => { fora = d.map((x) => x.id); return "r".repeat(tamanhoResumo); } });
  return { ids: saida.map((x) => x.id), fora };
};
const base = [m("sys", 5, "instrucao"), m("pedido", 5, "usuario", { fixo: true }), m("a", 5), m("b", 5), m("c", 5)];

test("se tudo cabe, nada muda", () => {
  assert.deepEqual(montar(base, 25).ids, ["sys", "pedido", "a", "b", "c"]);
});
test("guarda o obrigatório e o mais recente, e resume o resto", () => {
  assert.deepEqual(montar(base, 21), { ids: ["sys", "resumo", "pedido", "b", "c"], fora: ["a"] });
  assert.deepEqual(montar([base[0], base[1], m("a", 1), m("b", 20), m("c", 5)], 17).fora, ["a", "b"], "não pule uma grande para encaixar uma velha");
});
test("tool e resultado não se separam", () => {
  const par = [m("p", 2, "tool_pedido", { toolId: "t1" }), m("r", 8, "tool_resultado", { toolId: "t1" })];
  assert.deepEqual(montar([base[0], ...par, m("z", 5)], 16).fora, ["p", "r"]);
  assert.deepEqual(montar([base[0], ...par, m("z", 5)], 20).ids, ["sys", "p", "r", "z"]);
});
test("o resumo também paga, e o obrigatório tem de caber", () => {
  assert.deepEqual(montar(base, 20, 4), { ids: ["sys", "resumo", "pedido", "c"], fora: ["a", "b"] });
  assert.throws(() => montar(base, 9), /orçamento/);
});
