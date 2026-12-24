import assert from "node:assert/strict";
import test from "node:test";
import { call, hold, newEvent } from "./api.ts";

const seconds = Number(process.env.HOLD_SECONDS ?? 2);
const statuses = async (id: number) => Object.fromEntries((await call(null, "GET", `/events/${id}/seats`)).body.map((s: any) => [s.id, s.status]));

test("cria a sala completa e recusa evento inválido", async () => {
  const { seats } = await newEvent({ rows: 2, seatsPerRow: 3 });
  assert.deepEqual(seats.map((s) => s.label).toSorted(), ["A1", "A2", "A3", "B1", "B2", "B3"]);
  assert.ok(seats.every((s) => s.status === "free"));
  const startsAt = new Date(Date.now() + 86_400_000).toISOString();
  for (const bad of [{ title: "" }, { rows: 0 }, { seatsPerRow: 1.5 }, { startsAt: "amanhã" }])
    assert.equal((await call("ORGANIZER", "POST", "/events", { title: "x", startsAt, rows: 1, seatsPerRow: 1, ...bad })).status, 400, JSON.stringify(bad));
});

test("sem login é 401, e comprador não cria evento", async () => {
  const { id, seats } = await newEvent();
  assert.equal((await hold(null, id, [seats[0].id])).status, 401);
  assert.equal((await call("BUYER", "POST", "/events", { title: "x" })).status, 403);
});

test("evento não publicado não aparece para ninguém de fora", async () => {
  const startsAt = new Date(Date.now() + 86_400_000).toISOString();
  const { id } = (await call("ORGANIZER", "POST", "/events", { title: "Segredo", startsAt, rows: 1, seatsPerRow: 1 })).body;
  assert.equal((await call("BUYER", "GET", `/events/${id}/seats`)).status, 404);
  assert.equal((await call("RIVAL", "POST", `/events/${id}/publish`)).status, 404);
});

test("quarenta pedidos pela mesma cadeira: um consegue", async () => {
  const { id, seats } = await newEvent();
  const replies = await Promise.all(Array.from({ length: 40 }, (_, i) => hold(i % 2 ? "BUYER" : "OTHER", id, [seats[0].id])));
  const winners = new Set(replies.filter((r) => r.status === 201).map((r) => r.body.id));
  assert.ok(replies.every((r) => [201, 409].includes(r.status)));
  assert.ok(winners.size >= 1);
  const people = new Set(replies.map((r, i) => (r.status === 201 ? i % 2 : null)).filter((x) => x !== null));
  assert.equal(people.size, 1, "duas pessoas ficaram com a mesma cadeira");
});

test("tudo ou nada, e sem impasse quando a ordem é trocada", async () => {
  const { id, seats } = await newEvent();
  const [a, b, c] = seats.map((s) => s.id);
  const [x, y] = await Promise.all([hold("BUYER", id, [a, b]), hold("OTHER", id, [b, a])]);
  assert.deepEqual([x.status, y.status].toSorted(), [201, 409]);
  const loser = x.status === 409 ? "BUYER" : "OTHER";
  assert.equal((await hold(loser, id, [a, c])).status, 409);
  assert.equal((await statuses(id))[c], "free");
});

test("pedido inválido é 400", async () => {
  const { id, seats } = await newEvent();
  const ids = seats.map((s) => s.id);
  for (const bad of [[], ids.slice(0, 7), [ids[0], ids[0]], "todos", undefined]) assert.equal((await hold("BUYER", id, bad)).status, 400, JSON.stringify(bad));
});

test("a reserva vence, o lugar volta e confirmar tarde é 410", async () => {
  const { id, seats } = await newEvent();
  const first = await hold("BUYER", id, [seats[0].id]);
  assert.ok(Math.abs(Date.parse(first.body.expiresAt) - Date.now() - seconds * 1000) < 1500, "a API usa o mesmo HOLD_SECONDS do teste?");
  await new Promise((done) => setTimeout(done, seconds * 1000 + 300));
  assert.equal((await call("BUYER", "POST", `/holds/${first.body.id}/confirm`)).status, 410);
  assert.equal((await hold("OTHER", id, [seats[0].id])).status, 201);
});

test("confirmar gera um ingresso por lugar, uma vez só", async () => {
  const { id, seats } = await newEvent();
  const seatIds = seats.slice(0, 2).map((s) => s.id);
  const { body } = await hold("BUYER", id, seatIds);
  assert.equal((await call("OTHER", "POST", `/holds/${body.id}/confirm`)).status, 404);
  const replies = await Promise.all(Array.from({ length: 8 }, () => call("BUYER", "POST", `/holds/${body.id}/confirm`)));
  const created = replies.filter((r) => r.status === 201);
  assert.equal(created.length, 1);
  assert.ok(replies.every((r) => [201, 409].includes(r.status)));
  const { tickets } = created[0].body;
  assert.deepEqual(tickets.map((t: any) => t.seatId).toSorted((a: number, b: number) => a - b), seatIds.toSorted((a, b) => a - b));
  assert.ok(new Set(tickets.map((t: any) => t.code)).size === 2 && tickets.every((t: any) => t.code.length >= 16), "código fácil de adivinhar");
  assert.equal((await statuses(id))[seatIds[0]], "sold");
  const has = async (who: "BUYER" | "OTHER") => (await call(who, "GET", "/me/tickets")).body.some((t: any) => t.code === tickets[0].code);
  assert.deepEqual([await has("BUYER"), await has("OTHER")], [true, false]);
});

test("desistir libera na hora", async () => {
  const { id, seats } = await newEvent();
  const { body } = await hold("BUYER", id, [seats[0].id]);
  assert.equal((await call("OTHER", "DELETE", `/holds/${body.id}`)).status, 404);
  assert.equal((await call("BUYER", "DELETE", `/holds/${body.id}`)).status, 204);
  assert.equal((await hold("OTHER", id, [seats[0].id])).status, 201);
});

test("o ingresso entra uma vez, e só a portaria lê", async () => {
  const { id, seats } = await newEvent();
  const { body } = await hold("BUYER", id, [seats[0].id]);
  const { code } = (await call("BUYER", "POST", `/holds/${body.id}/confirm`)).body.tickets[0];
  const read = (who: "BUYER" | "STAFF", value = code) => call(who, "POST", "/checkins", { code: value });
  assert.equal((await read("BUYER")).status, 403);
  const replies = await Promise.all([read("STAFF"), read("STAFF"), read("STAFF")]);
  assert.deepEqual(replies.map((r) => r.status).toSorted(), [200, 409, 409]);
  assert.equal((await read("STAFF", "inventado")).status, 404);
});

test("um organizador não vê as vendas do outro", async () => {
  const { id } = await newEvent();
  assert.equal((await call("RIVAL", "GET", `/events/${id}/sales`)).status, 404);
  assert.deepEqual((await call("ORGANIZER", "GET", `/events/${id}/sales`)).body, { sold: 0, capacity: 10, totalCents: 0 });
});

test("a lista pagina sem repetir, mesmo com evento novo no meio", async () => {
  const mine: number[] = [];
  for (let i = 0; i < 22; i += 1) mine.push((await newEvent({ rows: 1, seatsPerRow: 1 })).id);
  const seen: number[] = [];
  let cursor = "";
  for (let page = 0; page < 200; page += 1) {
    const { status, body } = await call(null, "GET", `/events${cursor && `?cursor=${encodeURIComponent(cursor)}`}`);
    assert.equal(status, 200);
    seen.push(...body.items.map((e: any) => e.id));
    if (page === 0) await newEvent({ rows: 1, seatsPerRow: 1 });
    if (!body.nextCursor) break;
    cursor = body.nextCursor;
  }
  assert.equal(new Set(seen).size, seen.length);
  assert.ok(mine.every((id) => seen.includes(id)));
});

test("health e ready respondem sem login", async () => {
  assert.deepEqual([(await call(null, "GET", "/health")).status, (await call(null, "GET", "/ready")).status], [200, 200]);
});
