import assert from "node:assert/strict";
import test from "node:test";

import { lerEventos } from "./exercicio.ts";

async function* em(texto: string, tamanho: number) {
  const bytes = new TextEncoder().encode(texto);
  for (let i = 0; i < bytes.length; i += tamanho) yield bytes.slice(i, i + tamanho);
}
const juntar = async (fluxo: any) => { const partes: string[] = []; for await (const p of lerEventos(fluxo)) partes.push(p); return partes; };
const completo = 'data: {"text":"Não "}\n\n: ping\n\ndata: {"text":"há rede."}\n\ndata: [DONE]\n\n';

test("lê igual com qualquer tamanho de pedaço", async () => {
  for (const tamanho of [1, 3, 7, 1000]) assert.deepEqual(await juntar(em(completo, tamanho)), ["Não ", "há rede."]);
});
test("entrega o primeiro trecho sem esperar o fim", async () => {
  async function* lento() { yield new TextEncoder().encode('data: {"text":"oi"}\n\n'); await new Promise(() => {}); }
  const { value } = await lerEventos(lento()).next();
  assert.equal(value, "oi");
});
test("fluxo cortado é erro, não resposta curta", async () => {
  await assert.rejects(juntar(em('data: {"text":"Não "}\n\n', 5)), /interrompida/);
});
