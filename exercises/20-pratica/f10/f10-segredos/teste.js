import assert from "node:assert/strict";
import test from "node:test";
import { inspect } from "node:util";

import { Segredo, criarAssinador, procurar } from "./exercicio.js";

test("o segredo não aparece por acidente", () => {
  const s = new Segredo("abc-123");
  assert.equal(s.revelar(), "abc-123");
  for (const texto of [String(s), `${s}`, JSON.stringify({ s }), inspect({ s }), inspect(s, { showHidden: true }), Object.values(s).join()]) assert.doesNotMatch(texto, /abc-123/);
  assert.equal(`${s}`, "[segredo]");
});
test("a troca de chave não invalida o que já foi assinado", () => {
  const antes = criarAssinador({ v1: "um" }, "v1").assinar("sessao-7");
  const durante = criarAssinador({ v1: "um", v2: "dois" }, "v2");
  assert.equal(durante.conferir("sessao-7", antes), true);
  assert.match(durante.assinar("x"), /^v2\./);
  const depois = criarAssinador({ v2: "dois" }, "v2");
  assert.equal(depois.conferir("sessao-7", antes), false);
  for (const ruim of ["", "v2", "v2.", "toString.abc", durante.assinar("outro"), "v2.a.b"]) assert.equal(depois.conferir("sessao-7", ruim), false);
  assert.throws(() => criarAssinador({ v1: "um" }, "v9"));
});
test("acha segredo em arquivo, sem repetir o valor", () => {
  const achados = procurar({ "a.ts": `ok\nconst k = "AKIA${"A1".repeat(8)}";`, "compose.yaml": "u: postgres://app:${DB}@db/x\nv: postgres://app:s3nha@db/x", "id": "-----BEGIN RSA PRIVATE KEY-----", "limpo.md": "https://exemplo.dev:443/a@b" });
  assert.deepEqual(achados, [{ arquivo: "a.ts", linha: 2, tipo: "aws" }, { arquivo: "compose.yaml", linha: 2, tipo: "url com senha" }, { arquivo: "id", linha: 1, tipo: "chave privada" }]);
});
