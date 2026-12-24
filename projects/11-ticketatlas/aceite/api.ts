import assert from "node:assert/strict";

type Person = "REQUESTER" | "OTHER" | "AGENT" | "MANAGER";
export type Reply = { status: number; body: any };

const base = process.env.BASE_URL;

/** Chama a sua API como uma das pessoas do teste, ou como ninguém. */
export async function call(who: Person | null, method: string, path: string, body?: unknown, extra: Record<string, string> = {}): Promise<Reply> {
  assert.ok(base, "defina BASE_URL com o endereço da sua API");
  const headers: Record<string, string> = { ...extra };
  if (who) {
    const auth = process.env[`AUTH_${who}`];
    assert.ok(auth, `defina AUTH_${who}`);
    headers[auth.startsWith("Bearer ") ? "authorization" : "cookie"] = auth;
  }
  if (body !== undefined) headers["content-type"] = "application/json";
  const response = await fetch(base + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

export async function openTicket(title = "Impressora parada", who: Person = "REQUESTER") {
  const reply = await call(who, "POST", "/tickets", { title });
  assert.equal(reply.status, 201, `POST /tickets respondeu ${reply.status}`);
  return reply.body;
}

/** Repete até a condição valer, com prazo. */
export async function until<T>(read: () => Promise<T>, ok: (value: T) => boolean, ms: number, message: string): Promise<T> {
  const deadline = Date.now() + ms;
  for (;;) {
    const value = await read();
    if (ok(value)) return value;
    assert.ok(Date.now() < deadline, message);
    await new Promise((done) => setTimeout(done, 200));
  }
}
