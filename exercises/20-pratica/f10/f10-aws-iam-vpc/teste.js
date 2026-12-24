import assert from "node:assert/strict";
import test from "node:test";

import { permitido, exageros, expostos } from "./exercicio.js";

const guias = { Effect: "Allow", Action: ["s3:GetObject", "s3:List*"], Resource: "arn:aws:s3:::guias/*" };
const segredo = { Effect: "Deny", Action: "s3:*", Resource: "arn:aws:s3:::guias/rh/*" };

test("negado por padrão, e a negação vence", () => {
  const pode = (acao, recurso) => permitido([[guias], [segredo]], { acao, recurso });
  assert.equal(pode("s3:getobject", "arn:aws:s3:::guias/a.md"), true);
  assert.equal(pode("s3:ListBucket", "arn:aws:s3:::guias/a"), true);
  assert.equal(pode("s3:PutObject", "arn:aws:s3:::guias/a.md"), false);
  assert.equal(pode("s3:GetObject", "arn:aws:s3:::GUIAS/a.md"), false);
  assert.equal(pode("s3:GetObject", "arn:aws:s3:::guias/rh/salarios.md"), false);
  assert.equal(permitido([[{ ...guias, Resource: "arn:aws:s3:::g.ias/*" }]], { acao: "s3:GetObject", recurso: "arn:aws:s3:::gxias/a" }), false);
});
test("acha permissão ampla demais", () => {
  assert.deepEqual(exageros([guias, segredo, { Effect: "Allow", Action: "s3:*", Resource: "x" }, { Effect: "Allow", Action: "s3:GetObject", Resource: "*" }, { Effect: "Allow", Action: "*", Resource: "x" }]), [2, 3, 4]);
});
test("acha porta aberta para o mundo", () => {
  assert.deepEqual(expostos({ web: [{ porta: 443, origem: "0.0.0.0/0" }], banco: [{ porta: 5432, origem: "0.0.0.0/0" }], api: [{ porta: 3000, origem: "sg-web" }], admin: [{ porta: 443, origem: "x" }, { porta: 22, origem: "::/0" }] }), ["admin", "banco"]);
});
