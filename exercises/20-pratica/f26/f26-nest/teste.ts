import assert from "node:assert/strict";
import test from "node:test";
import "reflect-metadata";
import { BadRequestException, Controller, Get, Module, NotFoundException } from "@nestjs/common";
import { FastifyAdapter, type NestFastifyApplication } from "@nestjs/platform-fastify";
import { Test } from "@nestjs/testing";

import { ContratoDeErro } from "./exercicio.ts";

@Controller()
class Rotas {
  @Get("ausente") ausente() { throw new NotFoundException("Chamado não encontrado"); }
  @Get("lista") lista() { throw new BadRequestException(["título vazio", "prioridade inválida"]); }
  @Get("quebra") quebra() { throw new Error("connect ECONNREFUSED 10.0.0.5:5432"); }
}
@Module({ controllers: [Rotas] })
class App {}

async function pedir(url: string) {
  const app = (await Test.createTestingModule({ imports: [App] }).compile()).createNestApplication<NestFastifyApplication>(new FastifyAdapter(), { logger: false });
  app.useGlobalFilters(new ContratoDeErro());
  await app.init();
  let prazo: NodeJS.Timeout | undefined;
  const demorou = new Promise<never>((_, no) => { prazo = setTimeout(() => no(new Error("o filtro não respondeu")), 800); });
  const res = await Promise.race([app.inject(url), demorou]).finally(() => clearTimeout(prazo));
  await app.close();
  return { status: res.statusCode, body: res.json() };
}

test("mantém o status e usa o formato antigo", async () => {
  assert.deepEqual(await pedir("/ausente"), { status: 404, body: { error: "Chamado não encontrado" } });
});
test("junta a lista de problemas da validação", async () => {
  assert.deepEqual(await pedir("/lista"), { status: 400, body: { error: "título vazio; prioridade inválida" } });
});
test("não vaza o detalhe de um erro inesperado", async () => {
  assert.deepEqual(await pedir("/quebra"), { status: 500, body: { error: "Erro interno" } });
});
