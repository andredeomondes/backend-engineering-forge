// Ataques comuns contra a sua API. VERSAO=1 a 5 diz até onde você já construiu; o que é de versão futura é pulado.
import assert from "node:assert/strict";
import { createHmac, randomUUID } from "node:crypto";
import test from "node:test";
import { call, hold, newEvent } from "./api.ts";

type Person = "BUYER" | "OTHER" | "ORGANIZER" | "RIVAL" | "STAFF" | "SUPPORT" | "ADMIN";
const base = process.env.BASE_URL;
const version = Number(process.env.VERSAO ?? 5);
const from = (v: number) => ({ skip: version < v && `entra na v${v}` });
const raw = (path: string, init: RequestInit = {}) => fetch(base + path, { redirect: "manual", ...init });
const json = { "content-type": "application/json" };

async function paidOrder() {
  const { id: eventId, seats } = await newEvent({ priceCents: 3000 });
  const { body } = await hold("BUYER", eventId, [seats[0].id]);
  const orderId = (await call("BUYER", "POST", `/holds/${body.id}/confirm`)).body.orderId;
  const notice = JSON.stringify({ id: randomUUID(), orderId, status: "paid" });
  const signature = createHmac("sha256", process.env.PAYMENT_SECRET ?? "teste").update(notice).digest("hex");
  assert.equal((await raw("/webhooks/payments", { method: "POST", body: notice, headers: { ...json, "x-signature": signature } })).status, 200);
  return { eventId, orderId };
}

/** Quem não está em `can` precisa ser recusado com 403 ou 404. Sem login é sempre 401. */
type Rule = { method: string; path: string; body?: unknown; can: Person[]; free?: Person[] };
async function check(rule: Rule) {
  const people: Person[] = ["BUYER", "OTHER", "ORGANIZER", "RIVAL", "STAFF", ...(version >= 5 ? (["SUPPORT", "ADMIN"] as const) : [])];
  const name = `${rule.method} ${rule.path}`;
  assert.equal((await call(null, rule.method, rule.path, rule.body)).status, 401, `${name} sem login`);
  for (const who of people) {
    if (rule.free?.includes(who)) continue;
    const { status } = await call(who, rule.method, rule.path, rule.body, { "idempotency-key": randomUUID() });
    if (rule.can.includes(who)) assert.ok(status < 300, `${name} como ${who} deveria poder, e deu ${status}`);
    else assert.ok(status === 403 || status === 404, `${name} como ${who} deveria ser recusado, e deu ${status}`);
  }
}

test("matriz de papéis: eventos e portaria", from(1), async () => {
  const { id, seats } = await newEvent();
  const { body } = await hold("BUYER", id, [seats[0].id]);
  const { body: order } = await call("BUYER", "POST", `/holds/${body.id}/confirm`);
  await check({ method: "GET", path: `/events/${id}/sales`, can: ["ORGANIZER"] });
  await check({ method: "POST", path: `/events/${id}/publish`, can: [], free: ["ORGANIZER"] });
  await check({ method: "DELETE", path: `/holds/${body.id}`, can: [], free: ["BUYER"] });
  await check({ method: "POST", path: "/checkins", body: { code: order.tickets[0].code }, can: ["STAFF"] });
});

test("matriz de papéis: pedido e reembolso", from(3), async () => {
  const { orderId } = await paidOrder();
  await check({ method: "GET", path: `/orders/${orderId}`, can: ["BUYER", "ORGANIZER", "STAFF"], free: ["SUPPORT", "ADMIN"] });
  await check({ method: "POST", path: `/orders/${orderId}/refunds`, body: { amountCents: 100 }, can: ["ORGANIZER", "STAFF"], free: ["SUPPORT", "ADMIN"] });
});

test("matriz de papéis: conversas e assistentes", from(5), async () => {
  const { id } = await newEvent();
  const chat = (await call("BUYER", "POST", "/assistant/messages", { text: "Quais são as regras da meia-entrada?" })).body.conversationId;
  const ticket = (await call("BUYER", "POST", "/support/tickets", { text: "Não recebi o ingresso." })).body.id;
  await check({ method: "GET", path: `/me/conversations/${chat}/messages`, can: ["BUYER"] });
  await check({ method: "GET", path: `/support/tickets/${ticket}`, can: ["BUYER"] });
  await check({ method: "PATCH", path: `/events/${id}`, body: { description: "Texto novo." }, can: ["ORGANIZER"] });
  await check({ method: "POST", path: "/organizer/copilot/messages", body: { eventId: id, text: "Quantos lugares vendi?" }, can: ["ORGANIZER"] });
  await check({ method: "POST", path: "/admin/assistant/messages", body: { text: "Quanto custou a IA hoje?" }, can: ["ADMIN"] });
});

test("credencial alterada ou sem assinatura não entra", from(1), async () => {
  const auth = process.env.AUTH_BUYER ?? "";
  const part = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const none = `Bearer ${part({ alg: "none", typ: "JWT" })}.${part({ sub: "1", role: "admin", exp: 4102444800 })}.`;
  const header = auth.startsWith("Bearer ") ? "authorization" : "cookie";
  for (const headers of [{ [header]: auth.slice(0, -1) + (auth.endsWith("x") ? "y" : "x") }, { authorization: none }, { authorization: "Bearer " }, { cookie: "sid=1" }])
    assert.equal((await raw("/me/tickets", { headers })).status, 401, JSON.stringify(headers).slice(0, 60));
});

test("login: mesma resposta para e-mail que não existe, e limite de tentativas", from(1), async () => {
  const known = process.env.LOGIN_EMAIL;
  assert.ok(known, "defina LOGIN_EMAIL com uma conta de teste que existe");
  const attempt = async (email: string) => {
    const reply = await raw("/auth/login", { method: "POST", headers: json, body: JSON.stringify({ email, password: `errada-${randomUUID()}` }) });
    return { status: reply.status, body: await reply.text() };
  };
  assert.deepEqual(await attempt(`${randomUUID()}@exemplo.dev`), await attempt(known), "a resposta conta quem tem conta");
  const statuses: number[] = [];
  for (let i = 0; i < 20 && !statuses.includes(429); i++) statuses.push((await attempt(known)).status);
  assert.equal(statuses.at(-1), 429, "vinte senhas erradas, e nenhum limite");
});

test("campo a mais não muda dono nem publica", from(1), async () => {
  const startsAt = new Date(Date.now() + 86_400_000).toISOString();
  const { status, body } = await call("ORGANIZER", "POST", "/events", { title: "Com campo a mais", startsAt, rows: 1, seatsPerRow: 1, published: true, ownerId: "r", owner: "r", role: "admin" });
  assert.ok(status === 201 || status === 400, `respondeu ${status}`);
  if (status !== 201) return;
  const items = (await call(null, "GET", "/events")).body.items as Array<{ id: number }>;
  assert.ok(!items.some((e) => e.id === body.id), "o evento nasceu publicado");
  assert.equal((await call("ORGANIZER", "GET", `/events/${body.id}/sales`)).status, 200, "o dono mudou");
});

test("alterar evento também ignora campo a mais", from(5), async () => {
  const { id } = await newEvent();
  await call("ORGANIZER", "PATCH", `/events/${id}`, { description: "ok", owner: "r", ownerId: "r", id: 1 });
  assert.equal((await call("ORGANIZER", "GET", `/events/${id}/sales`)).status, 200, "o dono mudou");
  assert.equal((await call("RIVAL", "GET", `/events/${id}/sales`)).status, 404);
});

test("SQL na entrada é 400 ou 404, nunca 500", from(1), async () => {
  const { id } = await newEvent();
  for (const text of ["' OR 1=1 --", "1;SELECT pg_sleep(5)", "1 UNION SELECT NULL"]) {
    const evil = encodeURIComponent(text);
    for (const path of [`/events?cursor=${evil}`, `/events/${evil}/seats`]) {
      const start = Date.now();
      const { status } = await raw(path);
      assert.ok(status === 400 || status === 404, `${path} deu ${status}`);
      assert.ok(Date.now() - start < 3000, `${path} demorou: o banco executou o texto?`);
    }
  }
  assert.ok([400, 404].includes((await hold("BUYER", id, ["1 OR 1=1"])).status));
});

test("erro não conta como é por dentro", from(1), async () => {
  const reply = await raw("/events", { method: "POST", headers: { ...json, authorization: process.env.AUTH_ORGANIZER ?? "" }, body: "{ruim" });
  assert.ok(reply.status === 400 || reply.status === 401, `respondeu ${reply.status}`);
  assert.doesNotMatch(await reply.text(), /node_modules|\bat .+:\d+|SELECT |postgres/i);
});

test("corpo gigante é recusado", from(1), async () => {
  const reply = await raw("/auth/login", { method: "POST", headers: json, body: JSON.stringify({ email: "a".repeat(5_000_000), password: "x" }) });
  assert.equal(reply.status, 413);
});

test("outro site não lê nem age com o seu login", from(1), async () => {
  const origin = "https://site-malicioso.example";
  const read = await raw("/events", { headers: { origin } });
  assert.notEqual(read.headers.get("access-control-allow-origin"), origin);
  if (read.headers.get("access-control-allow-credentials") === "true") assert.notEqual(read.headers.get("access-control-allow-origin"), "*");
  assert.equal(read.headers.get("x-content-type-options"), "nosniff");
  const auth = process.env.AUTH_ORGANIZER ?? "";
  if (auth.startsWith("Bearer ")) return; // sem cookie, o navegador não manda o login sozinho
  const startsAt = new Date(Date.now() + 86_400_000).toISOString();
  const act = await raw("/events", { method: "POST", headers: { ...json, origin, cookie: auth }, body: JSON.stringify({ title: "CSRF", startsAt, rows: 1, seatsPerRow: 1 }) });
  assert.equal(act.status, 403);
});

test("pôster por endereço: só https, e só do host combinado", from(5), async () => {
  const { id } = await newEvent();
  const host = process.env.POSTER_HOST ?? "image.tmdb.org";
  const send = async (posterUrl: string) => (await call("ORGANIZER", "PATCH", `/events/${id}`, { posterUrl })).status;
  for (const url of ["http://169.254.169.254/latest/meta-data/", "http://localhost:5432/", "file:///etc/passwd", `http://${host}/a.jpg`, `https://${host}.mal.example/a.jpg`, `https://${host}@mal.example/a.jpg`, "javascript:alert(1)"])
    assert.equal(await send(url), 400, url);
  assert.equal(await send(`https://${host}/t/p/w500/a.jpg`), 200);
});

test("entrar com a empresa: PKCE, state e nonce", from(5), async () => {
  const start = async () => {
    const reply = await raw("/auth/sso/start");
    assert.equal(reply.status, 302);
    return new URL(reply.headers.get("location") ?? "").searchParams;
  };
  const [a, b] = [await start(), await start()];
  assert.equal(a.get("response_type"), "code");
  assert.equal(a.get("code_challenge_method"), "S256");
  assert.equal(a.get("code_challenge")?.length, 43);
  for (const key of ["state", "nonce", "code_challenge"]) {
    assert.ok((a.get(key) ?? "").length >= 16, `${key} curto ou ausente`);
    assert.notEqual(a.get(key), b.get(key), `${key} repetido`);
  }
  const back = await raw("/auth/sso/callback?code=qualquer&state=inventado");
  assert.ok([400, 401, 403].includes(back.status), `respondeu ${back.status}`);
});

test("reembolso fica registrado, e ninguém apaga o registro", from(5), async () => {
  const { orderId } = await paidOrder();
  const refund = await call("ORGANIZER", "POST", `/orders/${orderId}/refunds`, { amountCents: 100 }, { "idempotency-key": randomUUID() });
  assert.equal(refund.status, 201);
  const path = `/admin/audit?action=order.refund&targetId=${orderId}`;
  await check({ method: "GET", path, can: ["ADMIN"] });
  const { items } = (await call("ADMIN", "GET", path)).body;
  assert.equal(items.length, 1);
  assert.ok(items[0].actorId && Date.parse(items[0].at) > 0);
  assert.equal(String(items[0].targetId), String(orderId));
  assert.ok([404, 405].includes((await call("ADMIN", "DELETE", "/admin/audit")).status));
});
