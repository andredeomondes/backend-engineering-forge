import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { novoBanco } from "../../_apoio/banco.js";

const ler = (nome) => readFileSync(path.join(import.meta.dirname, nome), "utf8");

async function preparar(linhas) {
  const db = await novoBanco({ vetor: true });
  await db.exec(ler("schema.sql"));
  const inserir = (id, guia, papeis, vetor, modelo = "m1") => db.query("INSERT INTO chunks (id, guide_id, body, allowed_roles, model, embedding) VALUES ($1, $2, 'texto', $3, $4, $5)", [id, guia, papeis, modelo, JSON.stringify(vetor)]);
  for (const linha of linhas) await inserir(...linha);
  return { inserir, buscar: async (vetor, papel, modelo = "m1", k = 5) => (await db.query(ler("busca.sql"), [JSON.stringify(vetor), papel, modelo, k])).rows };
}
const todos = ["requester", "agent"];

test("ordena por direção e mostra a similaridade", async () => {
  const { buscar } = await preparar([["a", "g1", todos, [10, 0, 0]], ["b", "g2", todos, [1, 1, 0]], ["c", "g3", todos, [0, 1, 0]]]);
  const rows = await buscar([1, 0, 0], "agent", "m1", 2);
  assert.deepEqual(rows.map((r) => r.id), ["a", "b"]);
  assert.ok(Math.abs(rows[0].similarity - 1) < 1e-6 && Math.abs(rows[1].similarity - 0.7071) < 1e-3);
});
test("nunca traz trecho proibido nem de outro modelo", async () => {
  const { buscar } = await preparar([["segredo", "g1", ["agent"], [1, 0, 0]], ["velho", "g2", todos, [1, 0, 0], "m0"], ["ok", "g3", todos, [0, 1, 0]]]);
  assert.deepEqual((await buscar([1, 0, 0], "requester")).map((r) => r.id), ["ok"]);
  assert.deepEqual((await buscar([1, 0, 0], "agent")).map((r) => r.id), ["segredo", "ok"]);
});
test("um guia ocupa no máximo duas posições", async () => {
  const { buscar } = await preparar([["a1", "g1", todos, [1, 0, 0]], ["a2", "g1", todos, [1, 0.1, 0]], ["a3", "g1", todos, [1, 0.2, 0]], ["b1", "g2", todos, [1, 1, 0]]]);
  assert.deepEqual((await buscar([1, 0, 0], "agent")).map((r) => r.id), ["a1", "a2", "b1"]);
});
test("o banco recusa trecho sem papel ou com outro tamanho de vetor", async () => {
  const { inserir, buscar } = await preparar([["a", "g1", todos, [1, 0, 0]]]);
  await assert.rejects(inserir("x", "g1", [], [1, 0, 0]), /check/i);
  await assert.rejects(inserir("y", "g1", todos, [1, 0]), /dimension/i);
  assert.equal((await buscar([1, 0, 0], "agent")).length, 1);
});
