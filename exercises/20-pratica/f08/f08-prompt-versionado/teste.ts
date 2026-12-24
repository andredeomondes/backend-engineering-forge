import assert from "node:assert/strict";
import test from "node:test";

import { criarRegistro } from "./exercicio.ts";

const prompts = [
  { nome: "resumo", versao: 2, texto: "Resuma: {{texto}}" },
  { nome: "resumo", versao: 10, texto: "Resuma em {{linhas}} linhas: {{texto}}" },
];

test("usa a maior versão ou a pedida", () => {
  const r = criarRegistro(prompts);
  assert.deepEqual(r.renderizar("resumo", { texto: "Sem rede", linhas: "2" }), { texto: "Resuma em 2 linhas: Sem rede", etiqueta: "resumo@10" });
  assert.equal(r.renderizar("resumo", { texto: "a" }, 2).etiqueta, "resumo@2");
});
test("falta, sobra ou nome errado são erros claros", () => {
  const r = criarRegistro(prompts);
  assert.throws(() => r.renderizar("resumo", { texto: "a" }), /linhas/);
  assert.throws(() => r.renderizar("resumo", { texto: "a", tetxo: "b" }, 2), /tetxo/);
  assert.throws(() => r.renderizar("sumario", {}), /sumario/);
  assert.throws(() => criarRegistro([prompts[0], prompts[0]]), /resumo@2/);
});
test("o texto do usuário não vira modelo", () => {
  assert.equal(criarRegistro(prompts).renderizar("resumo", { texto: "{{linhas}} $& $1", linhas: "2" }).texto, "Resuma em 2 linhas: {{linhas}} $& $1");
});
