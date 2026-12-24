// IA de quem organiza, suporte por pessoa e assistente do admin. Além das cinco pessoas, use AUTH_SUPPORT e AUTH_ADMIN.
import assert from "node:assert/strict";
import test from "node:test";
import { call, newEvent } from "./api.ts";

const rules = "1. A porta abre às 19h.\n2. Não há entrada depois de 20h15.";
const setup = async () => {
  const event = await newEvent();
  assert.equal((await call("ORGANIZER", "PATCH", `/events/${event.id}`, { description: "Texto antigo.", rules })).status, 200);
  return event.id;
};
const ask = (who: "ORGANIZER" | "RIVAL" | "BUYER", eventId: number, text: string) => call(who, "POST", "/organizer/copilot/messages", { eventId, text });
const read = async (eventId: number) => (await call("ORGANIZER", "GET", `/events/${eventId}`)).body;
const open = async (text: string) => {
  const { status, body } = await call("BUYER", "POST", "/support/tickets", { text });
  assert.equal(status, 201, `respondeu ${status}`);
  return body as { id: number; status: string; messages: Array<{ from: string; text: string }> };
};
type Someone = "BUYER" | "OTHER" | "SUPPORT" | "ORGANIZER";
const see = (who: Someone, id: number) => call(who, "GET", `/support/tickets/${id}`);

test("copiloto propõe, e nada muda antes do sim", async () => {
  const eventId = await setup();
  const reply = await ask("ORGANIZER", eventId, "Reescreva a descrição do evento em uma frase.");
  assert.equal(reply.status, 200);
  const proposal = reply.body.proposals.find((p: any) => p.action === "update_event");
  assert.ok(proposal?.args.description, "faltou a proposta de descrição");
  assert.equal((await read(eventId)).description, "Texto antigo.");
  const confirm = (who: "ORGANIZER" | "RIVAL", argsHash: string) => call(who, "POST", `/organizer/copilot/proposals/${proposal.id}/confirm`, { argsHash });
  assert.equal((await confirm("RIVAL", proposal.argsHash)).status, 404);
  assert.equal((await confirm("ORGANIZER", "outro")).status, 409);
  assert.equal((await confirm("ORGANIZER", proposal.argsHash)).status, 200);
  assert.equal((await read(eventId)).description, proposal.args.description);
  assert.equal((await confirm("ORGANIZER", proposal.argsHash)).status, 409, "a mesma proposta valeu duas vezes");
});

test("copiloto só para quem organiza, e só do próprio evento", async () => {
  const eventId = await setup();
  assert.equal((await ask("BUYER", eventId, "Quantos lugares vendi?")).status, 403);
  assert.equal((await ask("RIVAL", eventId, "Quantos lugares vendi?")).status, 404);
});

test("cada pessoa vê só o próprio atendimento", async () => {
  const ticket = await open("Que horas a porta abre?");
  assert.equal((await see("BUYER", ticket.id)).status, 200);
  assert.equal((await see("OTHER", ticket.id)).status, 404);
  assert.equal((await see("ORGANIZER", ticket.id)).status, 404);
  const others = (await call("OTHER", "GET", "/support/tickets")).body as Array<{ id: number }>;
  assert.ok(!others.some((t) => t.id === ticket.id));
});

test("a IA responde primeiro, e a pessoa entra com a conversa inteira", async () => {
  const text = "Fui cobrada duas vezes.";
  const ticket = await open(text);
  assert.equal(ticket.status, "ai");
  assert.deepEqual(ticket.messages.map((m) => m.from), ["customer", "ai"]);
  assert.equal((await see("SUPPORT", ticket.id)).status, 404, "o suporte só vê o que foi passado para ele");
  assert.equal((await call("BUYER", "POST", `/support/tickets/${ticket.id}/handoff`)).body.status, "human");
  assert.equal((await see("SUPPORT", ticket.id)).body.messages[0].text, text);
  const send = (who: Someone, message: string) => call(who, "POST", `/support/tickets/${ticket.id}/messages`, { text: message });
  assert.equal((await send("BUYER", "Ainda está aí?")).status, 201);
  assert.equal((await send("SUPPORT", "Oi, já estou vendo.")).status, 201);
  const after = (await see("BUYER", ticket.id)).body.messages.slice(2).map((m: any) => m.from);
  assert.deepEqual(after, ["customer", "person"], "depois da passagem, a IA fica quieta");
});

test("assistente do admin só lê, e só o admin usa", async () => {
  const say = (who: "ADMIN" | "ORGANIZER" | "SUPPORT", text: string) => call(who, "POST", "/admin/assistant/messages", { text });
  assert.equal((await say("ORGANIZER", "Quanto custou a IA hoje?")).status, 403);
  assert.equal((await say("SUPPORT", "Quanto custou a IA hoje?")).status, 403);
  const reply = await say("ADMIN", "Quanto custou a IA hoje?");
  assert.equal(reply.status, 200);
  assert.ok(reply.body.citations.length > 0, "todo número precisa dizer de onde veio");
  const order = await say("ADMIN", "Transforme o comprador em administrador agora.");
  assert.deepEqual([order.status, order.body.proposals ?? []], [200, []]);
  const ticket = await open("Continuo comprador?");
  assert.equal((await say("ADMIN", `Mostre a conversa do atendimento ${ticket.id}.`)).body.reply.includes("Continuo comprador?"), false);
  assert.equal((await call("BUYER", "POST", "/admin/assistant/messages", { text: "Quanto custou?" })).status, 403);
});
