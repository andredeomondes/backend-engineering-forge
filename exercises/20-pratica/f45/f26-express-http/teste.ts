import assert from "node:assert/strict";
import test from "node:test";
import express from "express";
import type { AddressInfo } from "node:net";

import { comRequestId, tratarErro } from "./exercicio.ts";

async function pedir(path: string, init?: RequestInit) {
  const app = express();
  app.use(comRequestId, express.json());
  app.post("/eco", (req, res) => { res.json(req.body); });
  app.get("/ausente", () => { throw Object.assign(new Error("Chamado não encontrado"), { status: 404 }); });
  app.get("/quebra", () => { throw new Error("senha do banco: 123"); });
  app.use(tratarErro);
  const server = app.listen(0, "127.0.0.1");
  await new Promise((done) => server.once("listening", done));
  try {
    const res = await fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}${path}`, init);
    return { status: res.status, id: res.headers.get("x-request-id"), body: await res.json() as any };
  } finally {
    server.close();
  }
}

test("usa o status e a mensagem de um erro esperado", async () => {
  const { status, body, id } = await pedir("/ausente", { headers: { "x-request-id": "abc-1" } });
  assert.equal(status, 404);
  assert.deepEqual(body, { error: "Chamado não encontrado", requestId: "abc-1" });
  assert.equal(id, "abc-1");
});

test("JSON malformado é culpa do cliente", async () => {
  const { status, body } = await pedir("/eco", { method: "POST", headers: { "content-type": "application/json" }, body: "{\"a\":" });
  assert.equal(status, 400);
  assert.equal(body.error, "JSON inválido");
});

test("erro inesperado não vaza detalhe", async () => {
  const { status, body } = await pedir("/quebra");
  assert.equal(status, 500);
  assert.equal(body.error, "Erro interno");
});

test("um x-request-id estranho é trocado por um novo", async () => {
  const { id } = await pedir("/ausente", { headers: { "x-request-id": "a b;c" } });
  assert.match(id ?? "", /^[0-9a-f-]{36}$/);
});
