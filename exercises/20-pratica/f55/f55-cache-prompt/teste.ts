import assert from "node:assert/strict";
import test from "node:test";

import { montar, ondeQuebrou, resumir, type Entrada } from "./exercicio.ts";

const base: Entrada = {
  ferramentas: [{ nome: "ver_lugares", descricao: "mapa" }, { nome: "buscar_eventos", descricao: "lista" }],
  regras: "Você é o Ponto.",
  historico: ["oi"],
  pergunta: "Quem paga meia?",
};
const perto = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} e ${b}`);

test("o fixo vem primeiro, e a pergunta por último", () => {
  const blocos = montar(base);
  assert.deepEqual(blocos.map((b) => b.parte), ["ferramenta", "ferramenta", "regras", "historico", "pergunta"]);
  assert.deepEqual(blocos.map((b) => b.cache), [false, false, true, false, false]);
  assert.equal(blocos[0].texto, '{"nome":"buscar_eventos","descricao":"lista"}');
  assert.equal(blocos.at(-1)?.texto, "Quem paga meia?");
});
test("a ordem de chegada das ferramentas e dos campos não muda o começo", () => {
  const outra = { ...base, ferramentas: [{ descricao: "lista", nome: "buscar_eventos" }, { descricao: "mapa", nome: "ver_lugares" }] };
  const antes = structuredClone(base);
  assert.deepEqual(montar(outra), montar(base));
  assert.deepEqual(base, antes);
});
test("pergunta e conversa novas não quebram o cache", () => {
  assert.equal(ondeQuebrou(montar(base), montar({ ...base, historico: ["oi", "tudo bem?"], pergunta: "E criança?" })), null);
});
test("o detetive aponta o primeiro bloco que mudou", () => {
  assert.deepEqual(ondeQuebrou(montar(base), montar({ ...base, regras: "Você é o Ponto. Agora são 14h32." })), { posicao: 2, parte: "regras" });
  const nova = { ...base, ferramentas: [...base.ferramentas, { nome: "abrir_chamado", descricao: "suporte" }] };
  assert.deepEqual(ondeQuebrou(montar(base), montar(nova)), { posicao: 0, parte: "ferramenta" });
  assert.deepEqual(ondeQuebrou(montar(base), montar(base).slice(0, 2)), { posicao: 2, parte: "regras" });
});
test("a conta soma os três campos", () => {
  const preco = { entrada: 2, escrita: 2.5, leitura: 0.2 };
  const escreveu = { input_tokens: 100, cache_creation_input_tokens: 900, cache_read_input_tokens: 0 };
  const leu = { input_tokens: 100, cache_creation_input_tokens: 0, cache_read_input_tokens: 900 };
  const r = resumir([escreveu, leu], preco);
  perto(r.acerto, 0.45);
  perto(r.usd, (200 * 2 + 900 * 2.5 + 900 * 0.2) / 1e6);
  perto(r.semCache, (2000 * 2) / 1e6);
  perto(r.ganho, r.semCache - r.usd);
  assert.ok(resumir([escreveu], preco).ganho < 0, "escrever e nunca ler custa mais");
  assert.equal(resumir([], preco).acerto, 0);
});
