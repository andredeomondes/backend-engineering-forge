import assert from "node:assert/strict";
import test, { after, before } from "node:test";
import { start } from "./start.ts";

let api: Awaited<ReturnType<typeof start>>;
before(async () => { api = await start(); });
after(async () => { await api?.stop(); });

async function call(method: string, path: string, body?: unknown) {
  const response = await fetch(api.url + path, {
    method,
    headers: body === undefined ? {} : { "content-type": "application/json" },
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
  return { status: response.status, body: (await response.json()) as any };
}
/** Todo erro tem o mesmo formato: { "error": "mensagem" }, e nada mais. */
function assertError(result: { status: number; body: any }, status: number) {
  assert.equal(result.status, status);
  assert.deepEqual(Object.keys(result.body), ["error"]);
  assert.ok(typeof result.body.error === "string" && result.body.error.length > 0);
}

test("POST /tickets abre com o título limpo", async () => {
  const { status, body } = await call("POST", "/tickets", { title: "  Sem rede " });
  assert.equal(status, 201);
  assert.deepEqual(body, { id: body.id, title: "Sem rede", status: "open" });
  assert.equal(typeof body.id, "number");
  assert.equal((await call("POST", "/tickets", { title: "a".repeat(80) })).status, 201);
});

test("POST /tickets recusa título inválido", async () => {
  for (const title of ["", "   ", "a".repeat(81), 42, undefined]) assertError(await call("POST", "/tickets", { title }), 400);
});

test("JSON malformado é 400, e corpo grande é 413", async () => {
  assertError(await call("POST", "/tickets", '{"title":'), 400);
  assertError(await call("POST", "/tickets", { title: "a", lixo: "x".repeat(20_000) }), 413);
});

test("GET /tickets filtra por status e recusa o desconhecido", async () => {
  const { body: ticket } = await call("POST", "/tickets", { title: "Para filtrar" });
  await call("PATCH", `/tickets/${ticket.id}/status`, { status: "in_progress" });
  const { status, body } = await call("GET", "/tickets?status=in_progress");
  assert.equal(status, 200);
  assert.ok(body.some((item: any) => item.id === ticket.id));
  assert.ok(body.every((item: any) => item.status === "in_progress"));
  assertError(await call("GET", "/tickets?status=aberto"), 400);
});

test("GET /tickets/:id devolve um chamado ou 404", async () => {
  const { body: ticket } = await call("POST", "/tickets", { title: "Um" });
  assert.deepEqual(await call("GET", `/tickets/${ticket.id}`), { status: 200, body: ticket });
  assertError(await call("GET", "/tickets/999999"), 404);
  assertError(await call("GET", "/tickets/abc"), 404);
});

test("PATCH segue open → in_progress → closed", async () => {
  const { body: ticket } = await call("POST", "/tickets", { title: "Ciclo" });
  const change = (status: unknown, id = ticket.id) => call("PATCH", `/tickets/${id}/status`, { status });
  assertError(await change("closed"), 409);
  assert.deepEqual(await change("in_progress"), { status: 200, body: { ...ticket, status: "in_progress" } });
  assert.equal((await change("closed")).status, 200);
  assertError(await change("in_progress"), 409);
  assertError(await change("feito"), 400);
  assertError(await change("in_progress", 999999), 404);
});

test("rota que não existe também responde no formato combinado", async () => {
  assertError(await call("GET", "/nada"), 404);
});
