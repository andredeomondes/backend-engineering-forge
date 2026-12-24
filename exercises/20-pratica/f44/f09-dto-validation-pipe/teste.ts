import assert from "node:assert/strict";
import test from "node:test";
import "reflect-metadata";

import { OpenTicketDto, criarPipe } from "./exercicio.ts";

const passar = (body: unknown) => criarPipe().transform(body, { type: "body", metatype: OpenTicketDto });
const recusa = async (body: unknown) => assert.rejects(passar(body), (error: any) => error.getStatus?.() === 400, JSON.stringify(body));

test("limpa o título e devolve uma instância do DTO", async () => {
  const dto = await passar({ title: "  Sem rede  ", priority: "high" });
  assert.ok(dto instanceof OpenTicketDto);
  assert.equal(dto.title, "Sem rede");
  assert.equal((await passar({ title: ` ${"a".repeat(80)} ` })).title.length, 80);
});

test("recusa título vazio, longo ou de outro tipo", async () => {
  for (const title of ["", "   ", "a".repeat(81), 42, null]) await recusa({ title });
});

test("recusa prioridade fora da lista e campo desconhecido", async () => {
  await recusa({ title: "Ok", priority: "urgente" });
  await recusa({ title: "Ok", requesterId: 1 });
});
