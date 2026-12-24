import assert from "node:assert/strict";
import test from "node:test";

import { criarApp } from "./exercicio.ts";

const agente = { "x-user-id": "2", "x-role": "agent" };
const mudar = async (id: string | number, payload: any, headers: any = agente) => {
  const app = criarApp([{ id: 7, title: "Sem rede", status: "open" }]);
  const res = await app.inject({ method: "PATCH", url: `/tickets/${id}/status`, headers, payload });
  return { code: res.statusCode, body: res.json() };
};
const recusa = async (code: number, ...args: Parameters<typeof mudar>) => {
  const res = await mudar(...args);
  assert.equal(res.code, code);
  assert.equal(typeof res.body.error, "string");
  assert.deepEqual(Object.keys(res.body), ["error"]);
};

test("muda o status e devolve o chamado", async () => {
  assert.deepEqual(await mudar(7, { status: "in_progress" }), { code: 200, body: { id: 7, title: "Sem rede", status: "in_progress" } });
});
test("401 sem identidade e 403 sem papel", async () => {
  await recusa(401, 7, { status: "in_progress" }, {});
  await recusa(403, 7, { status: "in_progress" }, { "x-user-id": "1", "x-role": "requester" });
});
test("400 para entrada inválida", async () => {
  for (const id of ["abc", "0", "-1", "1.5"]) await recusa(400, id, { status: "in_progress" });
  for (const payload of [{}, { status: "feito" }, { status: 3 }, { status: "toString" }]) await recusa(400, 7, payload);
});
test("404 e 409", async () => {
  await recusa(404, 99, { status: "in_progress" });
  await recusa(409, 7, { status: "closed" });
});
