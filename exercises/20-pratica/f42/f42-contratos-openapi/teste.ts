import assert from "node:assert/strict";
import test from "node:test";

import { quebras } from "./exercicio.ts";

const base = (): Contrato => ({
  "POST /tickets": { body: { title: { type: "string", required: true }, tag: { type: "string" } }, response: { id: { type: "integer" }, title: { type: "string" } } },
  "GET /tickets": { response: { id: { type: "integer" } } },
});
type Contrato = import("./exercicio.ts").Contrato;

test("mudanças que só acrescentam são seguras", () => {
  const nova = base();
  nova["POST /tickets"].body!.priority = { type: "string" };
  delete nova["POST /tickets"].body!.tag;
  nova["POST /tickets"].response!.status = { type: "string" };
  nova["DELETE /tickets"] = {};
  assert.deepEqual(quebras(base(), nova), []);
});
test("acha o que quebra no envio", () => {
  const nova = base();
  nova["POST /tickets"].body!.priority = { type: "string", required: true };
  nova["POST /tickets"].body!.tag = { type: "integer", required: true };
  assert.deepEqual(quebras(base(), nova).sort(), [
    "POST /tickets: body.priority agora é obrigatório",
    "POST /tickets: body.tag agora é obrigatório",
    "POST /tickets: body.tag mudou de string para integer",
  ]);
});
test("acha o que quebra na leitura e a rota removida", () => {
  const nova = base();
  nova["POST /tickets"].response = { id: { type: "string" } };
  delete nova["GET /tickets"];
  assert.deepEqual(quebras(base(), nova).sort(), [
    "GET /tickets: rota removida",
    "POST /tickets: response.id mudou de integer para string",
    "POST /tickets: response.title removido",
  ]);
});
