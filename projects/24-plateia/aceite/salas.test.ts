import assert from "node:assert/strict";
import test from "node:test";
import { call, hold } from "./api.ts";

type Kind = "common" | "wheelchair" | "companion" | "reduced";
type Place = { section: string; row: string; number: number; x: number; y: number; angle: number; kind: Kind };

const day = 86_400_000;
const at = (hours: number, minutes = 0) => new Date(Math.ceil(Date.now() / day) * day + 30 * day + (hours * 60 + minutes) * 60_000).toISOString();

/** Plateia reta na frente e balcão atrás. A última cadeira de cada fila pode ser especial. */
function layout(rows = 2, perRow = 5, kinds: Record<string, Kind> = {}): Place[] {
  return Array.from({ length: rows }, (_, r) => Array.from({ length: perRow }, (_, i) => {
    const row = String.fromCharCode(65 + r);
    return { section: r < rows / 2 ? "Plateia" : "Balcão", row, number: i + 1, x: i * 34, y: r * 36, angle: 0, kind: kinds[`${row}${i + 1}`] ?? "common" };
  })).flat();
}
async function venue(who: "ORGANIZER" | "RIVAL" = "ORGANIZER") {
  const { status, body } = await call(who, "POST", "/venues", { name: "Shopping Ladeira Nova", address: "Rua do Mercado, 200" });
  assert.equal(status, 201);
  return body.id;
}
const room = (venueId: unknown, extra: Record<string, unknown> = {}, who: "ORGANIZER" | "RIVAL" | "BUYER" = "ORGANIZER") =>
  call(who, "POST", `/venues/${venueId}/rooms`, { name: "Sala 1", format: "cinema", layout: layout(), ...extra });
const session = (roomId: unknown, startsAt: string, endsAt: string, extra: Record<string, unknown> = {}, who: "ORGANIZER" | "RIVAL" = "ORGANIZER") =>
  call(who, "POST", "/events", { title: "Caiçara", startsAt, endsAt, roomId, ...extra });
async function open(roomId: unknown, startsAt: string, endsAt: string, extra = {}) {
  const { status, body } = await session(roomId, startsAt, endsAt, extra);
  assert.equal(status, 201);
  assert.equal((await call("ORGANIZER", "POST", `/events/${body.id}/publish`)).status, 200);
  return { id: body.id as number, seats: (await call(null, "GET", `/events/${body.id}/seats`)).body as Array<Place & { id: number; label: string; status: string; priceCents: number }> };
}

test("um espaço tem várias salas, e cada formato guarda o lugar das cadeiras", async () => {
  const id = await venue();
  for (const [name, format] of [["Sala 1", "cinema"], ["Teatro", "italian"], ["Pátio", "arena"], ["Café", "tables"]]) assert.equal((await room(id, { name, format })).status, 201, format);
  const { body } = await call(null, "GET", `/venues/${id}`);
  assert.deepEqual(body.rooms.map((r: any) => [r.name, r.format, r.capacity]), [["Sala 1", "cinema", 10], ["Teatro", "italian", 10], ["Pátio", "arena", 10], ["Café", "tables", 10]]);
});

test("mapa inválido é 400", async () => {
  const id = await venue();
  const good = layout(1, 2);
  for (const [why, extra] of Object.entries({
    vazio: { layout: [] }, repetida: { layout: [good[0], { ...good[1], number: 1 }] }, formato: { format: "piscina" },
    tipo: { layout: [{ ...good[0], kind: "trono" }] }, posicao: { layout: [{ ...good[0], x: "meio" }] }, nome: { name: "" },
  })) assert.equal((await room(id, extra)).status, 400, why);
});

test("só o dono mexe no espaço", async () => {
  const id = await venue();
  assert.equal((await call("BUYER", "POST", "/venues", { name: "x", address: "y" })).status, 403);
  assert.equal((await room(id, {}, "BUYER")).status, 403);
  assert.equal((await room(id, {}, "RIVAL")).status, 404);
  const mine = (await room(id)).body.id;
  assert.equal((await session(mine, at(10), at(12), {}, "RIVAL")).status, 404);
});

test("a API conta os lugares reservados que faltam", async () => {
  const id = await venue();
  const none = (await room(id, { layout: layout(10, 10) })).body;
  assert.deepEqual(none.missing, [{ kind: "wheelchair", count: 2 }, { kind: "companion", count: 2 }, { kind: "reduced", count: 2 }]);
  const kinds: Record<string, Kind> = { A1: "wheelchair", A2: "companion", J1: "wheelchair", J2: "companion", B1: "reduced", C1: "reduced" };
  assert.deepEqual((await room(id, { name: "Sala 2", layout: layout(10, 10, kinds) })).body.missing, []);
});

test("a sessão nasce com as cadeiras da sala, e o preço vem do setor", async () => {
  const { body } = await room(await venue());
  const { id, seats } = await open(body.id, at(19), at(21), { prices: { Plateia: 6000, "Balcão": 3500 } });
  assert.equal(seats.length, 10);
  const pick = (label: string) => seats.find((s) => s.label === label)!;
  assert.deepEqual([pick("A1").section, pick("A1").priceCents, pick("B5").section, pick("B5").priceCents], ["Plateia", 6000, "Balcão", 3500]);
  assert.deepEqual([pick("B5").x, pick("B5").y, pick("B5").angle, pick("B5").kind], [136, 36, 0, "common"]);
  const held = await hold("BUYER", id, [pick("A1").id, pick("B5").id]);
  const { orderId } = (await call("BUYER", "POST", `/holds/${held.body.id}/confirm`)).body;
  assert.equal((await call("BUYER", "GET", `/orders/${orderId}`)).body.totalCents, 9500);
});

test("meia paga metade, e quem calcula é a API", async () => {
  const { body } = await room(await venue());
  const { id, seats } = await open(body.id, at(19), at(21), { prices: { Plateia: 6000, "Balcão": 3500 } });
  const [a, b] = ["A1", "B5"].map((label) => seats.find((s) => s.label === label)!.id);
  const outside = seats.find((s) => s.label === "A2")!.id;
  const held = await hold("BUYER", id, [a, b]);
  const confirm = (tickets: unknown) => call("BUYER", "POST", `/holds/${held.body.id}/confirm`, { tickets });
  assert.equal((await confirm([{ seatId: a, kind: "vip" }, { seatId: b, kind: "full" }])).status, 400, "tipo que não existe");
  assert.equal((await confirm([{ seatId: a, kind: "full" }, { seatId: outside, kind: "student" }])).status, 400, "cadeira fora da reserva");
  const { status, body: order } = await confirm([{ seatId: a, kind: "full", priceCents: 1 }, { seatId: b, kind: "student", priceCents: 1 }]);
  assert.equal(status, 201);
  assert.equal((await call("BUYER", "GET", `/orders/${order.orderId}`)).body.totalCents, 6000 + 1750);
});

test("setor sem preço é 400", async () => {
  const { body } = await room(await venue());
  assert.equal((await session(body.id, at(19), at(21), { prices: { Plateia: 6000 } })).status, 400);
});

test("a mesma sala não recebe duas sessões juntas, e sobram 20 minutos para a limpeza", async () => {
  const id = await venue();
  const a = (await room(id)).body.id;
  const b = (await room(id, { name: "Sala 2" })).body.id;
  assert.equal((await session(a, at(19), at(20, 36))).status, 201);
  assert.equal((await session(a, at(20, 30), at(22))).status, 409, "começa antes de acabar");
  assert.equal((await session(a, at(20, 50), at(22))).status, 409, "sem tempo de limpeza");
  assert.equal((await session(a, at(17), at(18, 50))).status, 409, "acaba em cima da próxima");
  assert.equal((await session(a, at(18), at(23))).status, 409, "engole a outra");
  assert.equal((await session(b, at(20, 30), at(22))).status, 201, "outra sala não atrapalha");
  assert.equal((await session(a, at(20, 56), at(22))).status, 201, "com 20 minutos pode");
  assert.equal((await session(a, at(9), at(8))).status, 400, "acaba antes de começar");
});

test("dez pedidos juntos pelo mesmo horário: um consegue", async () => {
  const { body } = await room(await venue());
  const replies = await Promise.all(Array.from({ length: 10 }, () => session(body.id, at(14), at(16))));
  assert.deepEqual(replies.map((r) => r.status).toSorted(), [201, ...Array(9).fill(409)]);
});

test("mudar a sala não mexe em sessão já criada", async () => {
  const id = await venue();
  const { body } = await room(id);
  const { id: event } = await open(body.id, at(19), at(21));
  assert.equal((await call("RIVAL", "PUT", `/venues/${id}/rooms/${body.id}`, { layout: layout(1, 1) })).status, 404);
  assert.equal((await call("ORGANIZER", "PUT", `/venues/${id}/rooms/${body.id}`, { layout: layout(1, 3) })).status, 200);
  assert.equal((await call(null, "GET", `/events/${event}/seats`)).body.length, 10);
  assert.equal((await open(body.id, at(22), at(23))).seats.length, 3);
});
