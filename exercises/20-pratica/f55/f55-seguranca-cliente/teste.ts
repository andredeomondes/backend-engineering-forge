import assert from "node:assert/strict";
import test from "node:test";

import { chaveDaPessoa, conferirToken, papelDe, podeAdmin, registrar, type Token } from "./exercicio.ts";

const esperado = { iss: "https://login.teatro.dev", clientId: "plateia", nonce: "n1" };
const bom: Token = { iss: esperado.iss, sub: "42", aud: "plateia", iat: 1000, exp: 1300, nonce: "n1" };
const ver = (mudanca: Partial<Token>, agora = 1100) => conferirToken({ ...bom, ...mudanca }, esperado, agora);

test("token certo passa, com um ou mais destinos", () => {
  assert.equal(ver({}), null);
  assert.equal(ver({ aud: ["plateia"] }), null);
  assert.equal(ver({ aud: ["plateia", "outro"], azp: "plateia" }), null);
});
test("cada mentira tem o seu motivo", () => {
  assert.equal(ver({ iss: "https://login.teatro.dev.mal.com" }), "emissor");
  assert.equal(ver({ aud: "outro" }), "destino");
  assert.equal(ver({ aud: "plateia-teste" }), "destino");
  assert.equal(ver({ aud: ["plateia", "outro"] }), "destino");
  assert.equal(ver({ nonce: "n2" }), "nonce");
  assert.equal(ver({ nonce: undefined }), "nonce");
  assert.equal(conferirToken({ ...bom, nonce: undefined }, { ...esperado, nonce: undefined as never }, 1100), "nonce");
});
test("relógio com folga de um minuto, e a ordem importa", () => {
  assert.deepEqual([ver({}, 1359), ver({}, 1360), ver({}, 940), ver({}, 939)], [null, "validade", null, "validade"]);
  assert.equal(ver({ iss: "x", aud: "x", nonce: "x" }, 9999), "emissor");
  assert.equal(ver({ nonce: "x" }, 9999), "validade");
});
test("a pessoa é emissor mais sub", () => {
  assert.equal(chaveDaPessoa(bom), chaveDaPessoa({ ...bom }));
  assert.notEqual(chaveDaPessoa(bom), chaveDaPessoa({ iss: "https://outro.dev", sub: "42" }));
  assert.notEqual(chaveDaPessoa({ iss: "a|b", sub: "c" }), chaveDaPessoa({ iss: "a", sub: "b|c" }));
});
test("na dúvida, o papel menor", () => {
  const mapa = { Bilheteria: "staff", Producao: "organizer", TI: "admin" } as const;
  assert.equal(papelDe(["TI", "Bilheteria", "Coral"], mapa), "staff");
  assert.equal(papelDe(["TI"], mapa), "admin");
  assert.deepEqual([papelDe([], mapa), papelDe(["Coral", "toString"], mapa)], [null, null]);
});
test("admin só com segundo fator", () => {
  assert.deepEqual([podeAdmin({ amr: ["pwd", "mfa"] }, "admin"), podeAdmin({ amr: ["pwd"] }, "admin"), podeAdmin({}, "admin"), podeAdmin({ amr: ["mfa"] }, "organizer"), podeAdmin({ amr: ["mfa"] }, null)], [true, false, false, false, false]);
});
test("o registro guarda quem, o quê e quando, e nada além", () => {
  const evento = { at: "2026-12-24T12:00:00Z", actorId: "u1", action: "order.refund", targetId: "9", traceId: "t1" };
  const salvo = registrar({ ...evento, token: "segredo", email: "ana@x.dev", body: { cpf: "1" } });
  assert.deepEqual(salvo, evento);
  assert.ok(Object.isFrozen(salvo));
  assert.throws(() => registrar({ ...evento, actorId: "" }));
  assert.throws(() => registrar({ ...evento, traceId: undefined }));
});
