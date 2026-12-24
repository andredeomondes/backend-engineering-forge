import assert from "node:assert/strict";
import test from "node:test";
import { call, openTicket } from "./api.ts";

test("abre com o título limpo e recusa título inválido", async () => {
  const ticket = await openTicket("  Sem rede ");
  assert.deepEqual([ticket.title, ticket.status], ["Sem rede", "open"]);
  for (const title of ["", "a".repeat(81), 7]) {
    const { status, body } = await call("REQUESTER", "POST", "/tickets", { title });
    assert.equal(status, 400);
    assert.equal(typeof body.error, "string");
  }
});

test("sem login é 401, sem o papel é 403, e o chamado de outra pessoa é 404", async () => {
  const { id } = await openTicket();
  assert.equal((await call(null, "GET", `/tickets/${id}`)).status, 401);
  assert.equal((await call("REQUESTER", "PATCH", `/tickets/${id}/status`, { status: "in_progress" })).status, 403);
  assert.equal((await call("OTHER", "GET", `/tickets/${id}`)).status, 404);
  assert.equal((await call("OTHER", "POST", `/tickets/${id}/comments`, { body: "oi" })).status, 404);
  assert.equal((await call("REQUESTER", "GET", `/tickets/${id}`)).status, 200);
});

test("dois atendentes assumem ao mesmo tempo, e só um consegue", async () => {
  const { id } = await openTicket();
  const assume = () => call("AGENT", "PATCH", `/tickets/${id}/status`, { status: "in_progress" });
  const replies = await Promise.all(Array.from({ length: 8 }, assume));
  assert.deepEqual(replies.map((r) => r.status).toSorted(), [200, 409, 409, 409, 409, 409, 409, 409]);
});

test("closed não volta, e open não pula para closed", async () => {
  const { id } = await openTicket();
  const change = async (status: string) => (await call("AGENT", "PATCH", `/tickets/${id}/status`, { status })).status;
  assert.deepEqual([await change("closed"), await change("in_progress"), await change("closed"), await change("open")], [409, 200, 200, 409]);
});

test("a lista pagina sem repetir, mesmo com chamado novo no meio", async () => {
  const mine = [];
  for (let i = 0; i < 25; i += 1) mine.push((await openTicket(`Página ${i}`)).id);
  const seen: number[] = [];
  let cursor = "";
  for (let page = 0; page < 200; page += 1) {
    const { status, body } = await call("AGENT", "GET", `/tickets${cursor && `?cursor=${encodeURIComponent(cursor)}`}`);
    assert.equal(status, 200);
    seen.push(...body.items.map((t: any) => t.id));
    if (page === 0) await openTicket("Chegou no meio");
    if (!body.nextCursor) break;
    cursor = body.nextCursor;
  }
  assert.equal(new Set(seen).size, seen.length, "um chamado apareceu em duas páginas");
  assert.ok(mine.every((id) => seen.includes(id)), "um chamado foi pulado");
  assert.equal((await call("AGENT", "GET", "/tickets?cursor=quebrado")).status, 400);
});

test("a lista do solicitante só tem os chamados dele", async () => {
  const other = await openTicket("Particular", "OTHER");
  const { body } = await call("REQUESTER", "GET", "/tickets");
  assert.ok(body.items.length > 0 && body.items.every((t: any) => t.id !== other.id));
});

test("health e ready respondem sem login", async () => {
  assert.deepEqual([(await call(null, "GET", "/health")).status, (await call(null, "GET", "/ready")).status], [200, 200]);
});
