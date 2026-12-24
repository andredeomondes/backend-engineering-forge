import assert from "node:assert/strict";
import test from "node:test";
import "reflect-metadata";
import { FastifyAdapter, type NestFastifyApplication } from "@nestjs/platform-fastify";
import { Test } from "@nestjs/testing";

import { TicketsService, TicketsModule } from "./exercicio.ts";

async function subir() {
  const modulo = await Test.createTestingModule({ imports: [TicketsModule] }).compile();
  const app = modulo.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
  await app.init();
  return app;
}

test("abre e lista pela rota", async () => {
  const app = await subir();
  const aberto = await app.inject({ method: "POST", url: "/tickets", payload: { title: "Sem rede" } });
  assert.equal(aberto.statusCode, 201);
  assert.deepEqual(aberto.json(), { id: 1, title: "Sem rede", status: "open" });
  assert.deepEqual((await app.inject("/tickets")).json(), [{ id: 1, title: "Sem rede", status: "open" }]);
  await app.close();
});

test("o controller usa o service do container, e cada app tem o seu", async () => {
  const app = await subir();
  (app.get(TicketsService) as any).open("Direto pelo service");
  assert.equal((await app.inject("/tickets")).json().length, 1);
  await app.close();
  const outro = await subir();
  assert.deepEqual((await outro.inject("/tickets")).json(), []);
  await outro.close();
});
