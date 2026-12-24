import assert from "node:assert/strict";
import test from "node:test";

import { criarApp } from "./exercicio.ts";

const abrir = (app: any, payload: unknown) => app.inject({ method: "POST", url: "/tickets", payload });

test("abre e filtra, sem mostrar o e-mail", async () => {
  const app = criarApp();
  const res = await abrir(app, { title: "Sem rede" });
  assert.equal(res.statusCode, 201);
  assert.deepEqual(res.json(), { id: 1, title: "Sem rede", status: "open" });
  assert.deepEqual((await app.inject("/tickets?status=open")).json(), [{ id: 1, title: "Sem rede", status: "open" }]);
  assert.deepEqual((await app.inject("/tickets?status=closed")).json(), []);
});

test("recusa título fora do contrato com um formato só", async () => {
  const app = criarApp();
  for (const payload of [{}, { title: "" }, { title: "a".repeat(81) }]) {
    const res = await abrir(app, payload);
    assert.equal(res.statusCode, 400);
    assert.deepEqual(res.json(), { error: "Dados inválidos" });
  }
});

test("recusa filtro que não existe", async () => {
  const res = await criarApp().inject("/tickets?status=aberto");
  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.json(), { error: "Dados inválidos" });
});
