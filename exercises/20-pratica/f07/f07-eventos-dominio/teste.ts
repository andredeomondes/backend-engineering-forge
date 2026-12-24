import assert from "node:assert/strict";
import test from "node:test";

import { criarEvento, lerEvento } from "./exercicio.ts";

const extra = { id: "e1", agora: new Date("2026-12-24T10:00:00Z") };
const bom = () => criarEvento("ticket.created", { ticketId: 7, requesterId: 1 }, extra);
const ler = (mudancas = {}) => lerEvento(JSON.stringify({ ...bom(), ...mudancas }));

test("cria e lê de volta", () => {
  assert.deepEqual(bom(), { eventId: "e1", type: "ticket.created", version: 1, occurredAt: "2026-12-24T10:00:00.000Z", data: { ticketId: 7, requesterId: 1 } });
  assert.deepEqual(ler(), { kind: "ok", event: bom() });
});
test("quem escreve não deixa passar dado a mais nem errado", () => {
  assert.equal(bom().data.ticketId, 7);
  for (const dados of [{ ticketId: 7 }, { ticketId: 7, requesterId: 1, email: "a@x.dev" }, { ticketId: "7", requesterId: 1 }, { ticketId: 0, requesterId: 1 }]) assert.throws(() => criarEvento("ticket.created", dados, extra));
});
test("quem lê ignora o novo e aceita campo extra sem repassar", () => {
  assert.deepEqual(ler({ type: "ticket.merged", data: null }), { kind: "ignore" });
  assert.deepEqual(ler({ version: 2, data: {} }), { kind: "ignore" });
  assert.deepEqual(ler({ data: { ticketId: 7, requesterId: 1, canal: "web" } }), { kind: "ok", event: bom() });
});
test("quem lê separa o que está quebrado", () => {
  for (const r of [lerEvento("{"), lerEvento("null"), ler({ data: { ticketId: 7 } }), ler({ eventId: "" }), ler({ occurredAt: "ontem" })]) {
    assert.equal(r.kind, "invalid");
    assert.ok((r as any).reason);
  }
});
