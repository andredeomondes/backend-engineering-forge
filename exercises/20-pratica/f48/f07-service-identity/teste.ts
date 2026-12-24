import assert from "node:assert/strict";
import test from "node:test";
import { generateKeyPairSync } from "node:crypto";

import { AcessoNegado, emitir, verificar } from "./exercicio.ts";

const api = generateKeyPairSync("ed25519"), intruso = generateKeyPairSync("ed25519");
const pedido = { iss: "api", aud: "estornos", scope: ["refunds:propose"] };
const regras = { aud: "estornos", scope: "refunds:propose", chaves: { api: api.publicKey }, agora: 1030 };
const nega = (motivo: string, token: string, mudancas = {}) => assert.throws(() => verificar(token, { ...regras, ...mudancas }), (e: any) => e instanceof AcessoNegado && e.motivo === motivo);

test("aceita o token certo, com um minuto de vida", () => {
  assert.deepEqual(verificar(emitir(pedido, api.privateKey, 1000), regras), { ...pedido, iat: 1000, exp: 1060 });
  nega("expirado", emitir(pedido, api.privateKey, 1000), { agora: 1060 });
});
test("recusa quem não é quem diz ser", () => {
  nega("token", emitir(pedido, intruso.privateKey, 1000));
  nega("token", emitir({ ...pedido, iss: "outro" }, api.privateKey, 1000));
  const [cabeca, , assinatura] = emitir(pedido, api.privateKey, 1000).split(".");
  nega("token", `${cabeca}.${Buffer.from(JSON.stringify({ ...pedido, scope: ["admin"], iat: 0, exp: 9e9 })).toString("base64url")}.${assinatura}`);
  for (const lixo of ["", "a.b.c", "x", emitir(pedido, api.privateKey, 1000) + ".y"]) nega("token", lixo);
});
test("token de um serviço não serve em outro", () => {
  nega("destino", emitir({ ...pedido, aud: "email" }, api.privateKey, 1000));
  nega("escopo", emitir(pedido, api.privateKey, 1000), { scope: "refunds:approve" });
});
