import assert from "node:assert/strict";
import test from "node:test";

import { hashSenha, conferirSenha, criarToken, lerToken, podeLer } from "./exercicio.ts";

const ana = { userId: 1, role: "requester" as const };

test("a senha nunca aparece, e o sal muda", () => {
  const a = hashSenha("correto cavalo"), b = hashSenha("correto cavalo");
  assert.notEqual(a, b);
  assert.ok(!a.includes("correto"));
  assert.equal(conferirSenha("correto cavalo", a), true);
  assert.equal(conferirSenha("errada", a), false);
});

test("o token devolve quem é até vencer", () => {
  const token = criarToken(ana, "s1", 0);
  assert.deepEqual(lerToken(token, "s1", 59 * 60_000), ana);
  assert.equal(lerToken(token, "s1", 60 * 60_000 + 1), null);
});

test("token adulterado não vale nem derruba o servidor", () => {
  const token = criarToken(ana, "s1", 0);
  const forjado = `${Buffer.from(JSON.stringify({ userId: 1, role: "agent", exp: 9e15 })).toString("base64url")}.${token.split(".")[1]}`;
  assert.equal(lerToken(token, "outro", 1), null);
  for (const ruim of [forjado, "", "a", "a.b", "a.b.c", `${token}x.y`]) assert.equal(lerToken(ruim, "s1", 1), null, ruim);
});

test("401 para desconhecido e 404 para chamado alheio", () => {
  assert.equal(podeLer(null, { requesterId: 1 }), 401);
  assert.equal(podeLer(ana, { requesterId: 1 }), 200);
  assert.equal(podeLer(ana, { requesterId: 2 }), 404);
  assert.equal(podeLer({ userId: 9, role: "agent" }, { requesterId: 2 }), 200);
});
