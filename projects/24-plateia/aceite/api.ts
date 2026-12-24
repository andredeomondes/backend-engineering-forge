import assert from "node:assert/strict";

type Person = "BUYER" | "OTHER" | "ORGANIZER" | "RIVAL" | "STAFF" | "SUPPORT" | "ADMIN";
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

/** Cria e publica um evento de teste. Os lugares vêm em ordem. */
export async function newEvent(extra: Record<string, unknown> = {}, who: Person = "ORGANIZER") {
  const startsAt = new Date(Date.now() + 86_400_000).toISOString();
  const created = await call(who, "POST", "/events", { title: "Peça de teste", startsAt, rows: 2, seatsPerRow: 5, ...extra });
  assert.equal(created.status, 201, `POST /events respondeu ${created.status}`);
  assert.equal((await call(who, "POST", `/events/${created.body.id}/publish`)).status, 200);
  const seats = (await call(null, "GET", `/events/${created.body.id}/seats`)).body as Array<{ id: number; label: string; status: string }>;
  return { id: created.body.id as number, seats };
}

export const hold = (who: Person | null, eventId: number, seatIds: unknown) => call(who, "POST", `/events/${eventId}/holds`, { seatIds });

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
