import assert from "node:assert/strict";
import test from "node:test";

import { Broker } from "./exercicio.ts";

const montar = (ligacoes: Record<string, string[]>): any => {
  const b: any = new Broker();
  for (const [fila, padroes] of Object.entries(ligacoes)) { b.declararFila(fila); for (const p of padroes) b.ligar(fila, p); }
  return b;
};

test("roteia por padrão, com uma cópia por fila", () => {
  const b = montar({ email: ["ticket.*"], resumo: ["ticket.created", "#.created"], auditoria: ["#"] });
  assert.equal(b.publicar("ticket.created", 1), 3);
  assert.equal(b.publicar("ticket.status.changed", 2), 1);
  assert.equal(b.pegar("resumo").mensagem, 1);
  assert.equal(b.pegar("resumo"), null);
  assert.equal(montar({ a: ["guide.#"] }).publicar("guide", 0), 1);
  assert.equal(montar({ a: ["guide.*"] }).publicar("outro.x", 0), 0);
});
test("sem ack, a mensagem volta quando o consumidor cai", () => {
  const b = montar({ f: ["#"] });
  for (const n of [1, 2, 3]) b.publicar("x", n);
  b.pegar("f").ack();
  b.pegar("f"); 
  assert.equal(b.pegar("f").mensagem, 3);
  assert.equal(b.pegar("f"), null);
  b.cair("f");
  assert.deepEqual([b.pegar("f"), b.pegar("f")].map((e) => [e.mensagem, e.repetida]), [[2, true], [3, true]]);
});
test("nack recoloca ou descarta, e só vale uma vez", () => {
  const b = montar({ f: ["#"] });
  b.publicar("x", 1);
  const primeira = b.pegar("f");
  primeira.nack(true); primeira.nack(true);
  const de_novo = b.pegar("f");
  assert.deepEqual([de_novo.mensagem, de_novo.repetida], [1, true]);
  de_novo.nack(false);
  b.cair("f");
  assert.equal(b.pegar("f"), null);
});
