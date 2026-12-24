import assert from "node:assert/strict";
import test from "node:test";

import { listTickets, nextId } from "./exercicio.ts";

const base = (): Ticket[] => [
  { id: 1, title: "Impressora parada", status: "open", createdAt: 10 },
  { id: 5, title: "Sem rede", status: "closed", createdAt: 30 },
  { id: 3, title: "Trocar IMPRESSORA", status: "open", createdAt: 20 },
];
type Ticket = import("./exercicio.ts").Ticket;

test("listar não bagunça a lista de quem chamou", () => {
  const tickets = base();
  assert.deepEqual(listTickets(tickets).map((ticket) => ticket.id), [5, 3, 1]);
  assert.deepEqual(tickets.map((ticket) => ticket.id), [1, 5, 3]);
});

test("a busca por texto ignora maiúsculas e espaços nas pontas", () => {
  assert.deepEqual(listTickets(base(), { text: " impressora " }).map((ticket) => ticket.id), [3, 1]);
});

test("um id nunca se repete, mesmo com buracos na numeração", () => {
  assert.equal(nextId(base()), 6);
  assert.equal(nextId([]), 1);
});
