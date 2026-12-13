import assert from "node:assert/strict";
import test from "node:test";
import {
  assertOpenTickets,
  canChangeStatus,
  handleTicketRequest,
  listTickets,
  parseTicketInput,
  summarizeTicket,
  type Ticket,
} from "./exercises.ts";

const openTicket: Ticket = { id: 1, title: "Falha no login", status: "open" };
const closedTicket: Ticket = { id: 2, title: "Senha redefinida", status: "closed" };
const tickets: readonly Ticket[] = Object.freeze([Object.freeze(openTicket), Object.freeze(closedTicket)]);

test("parseTicketInput aceita um título e remove espaços das pontas", () => {
  assert.deepEqual(parseTicketInput({ title: " Falha no login  ", status: "closed" }), {
    title: "Falha no login",
  });
});

test("parseTicketInput rejeita JSON com formato ou título inválido", () => {
  for (const input of [null, [], "Falha no login", {}, { title: 4 }, { title: " " }, { title: "x".repeat(81) }]) {
    assert.equal(parseTicketInput(input), null);
  }
});

test("listTickets devolve apenas os chamados do estado pedido", () => {
  assert.deepEqual(listTickets(tickets, "open"), [openTicket]);
  assert.deepEqual(listTickets(tickets, "in_progress"), []);
});

test("listTickets sem filtro preserva a sequência e devolve outra lista", () => {
  const result = listTickets(tickets);
  assert.deepEqual(result, tickets);
  assert.notEqual(result, tickets);
});

test("assertOpenTickets aceita um filtro que devolve os chamados corretos", () => {
  assert.doesNotThrow(() => assertOpenTickets((entries) => entries.filter((entry) => entry.status === "open")));
});

test("assertOpenTickets detecta filtro invertido, filtro ausente e resultado sempre vazio", () => {
  const faulty: Array<typeof listTickets> = [
    (entries) => entries.filter((entry) => entry.status !== "open"),
    (entries) => [...entries],
    () => [],
  ];
  for (const list of faulty) assert.throws(() => assertOpenTickets(list));
});

test("summarizeTicket entrega texto válido sem espaços nas pontas", async () => {
  assert.equal(await summarizeTicket(openTicket, async () => ({ summary: "  Revisar login " })), "Revisar login");
});

test("summarizeTicket oferece o título diante de saída inválida ou falha", async () => {
  for (const output of [null, [], {}, { summary: 42 }, { summary: "  " }]) {
    assert.equal(await summarizeTicket(openTicket, async () => output), openTicket.title);
  }
  const fail = async () => { throw new Error("provedor indisponível"); };
  assert.equal(await summarizeTicket(openTicket, fail), openTicket.title);
});

test("canChangeStatus aceita a sequência prevista", () => {
  assert.equal(canChangeStatus("open", "in_progress"), true);
  assert.equal(canChangeStatus("in_progress", "closed"), true);
});

test("canChangeStatus recusa salto, retorno, reabertura e repetição", () => {
  assert.equal(canChangeStatus("open", "closed"), false);
  assert.equal(canChangeStatus("in_progress", "open"), false);
  assert.equal(canChangeStatus("closed", "open"), false);
  assert.equal(canChangeStatus("open", "open"), false);
});

const url = "http://ticketatlas.test/tickets";
const post = (body: string) => new Request(url, {
  method: "POST",
  body,
  headers: { "content-type": "application/json" },
});

test("handleTicketRequest abre chamado e a listagem reflete a criação", async () => {
  const saved = [{ ...closedTicket }];
  const created = await handleTicketRequest(post('{"title":" Falha no login ","status":"closed"}'), saved);
  const expected = { id: 3, title: "Falha no login", status: "open" };
  assert.equal(created.status, 201);
  assert.deepEqual(await created.json(), expected);
  const listed = await handleTicketRequest(new Request(url), saved);
  assert.equal(listed.status, 200);
  assert.deepEqual(await listed.json(), [closedTicket, expected]);
});

test("handleTicketRequest recusa JSON malformado ou inválido sem criar chamados", async () => {
  const saved: Ticket[] = [];
  for (const body of ["{", '{"title":" "}']) {
    const response = await handleTicketRequest(post(body), saved);
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error: "invalid_ticket" });
  }
  const listed = await handleTicketRequest(new Request(url), saved);
  assert.deepEqual(await listed.json(), []);
});

test("handleTicketRequest diferencia rota ausente de método não aceito", async () => {
  const missing = await handleTicketRequest(new Request(url + "/unknown"), []);
  assert.equal(missing.status, 404);
  const unsupported = await handleTicketRequest(new Request(url, { method: "DELETE" }), []);
  assert.equal(unsupported.status, 405);
  assert.equal(unsupported.headers.get("Allow"), "GET, POST");
});
