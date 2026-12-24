import assert from "node:assert/strict";
import test from "node:test";

import { ameacasDe, pendentes, semRegra, type Ameaca, type Fluxo } from "./exercicio.ts";

const seguro: Fluxo = { de: "fora", para: "app", identificado: true, confereDono: true, registra: true, limita: true, muda: true, dados: ["pessoal"], textoParaIA: false };
const com = (mudanca: Partial<Fluxo>) => ameacasDe({ ...seguro, ...mudanca });

test("fluxo protegido não gera ameaça", () => {
  assert.deepEqual(ameacasDe(seguro), []);
});
test("cada proteção que falta vira uma ameaça", () => {
  assert.deepEqual(com({ identificado: false }), ["falsificacao"]);
  assert.deepEqual(com({ confereDono: false }), ["vazamento"]);
  assert.deepEqual(com({ registra: false }), ["repudio"]);
  assert.deepEqual(com({ limita: false }), ["abuso"]);
  assert.deepEqual(com({ textoParaIA: true }), ["injecao"]);
});
test("consulta pública só precisa de limite", () => {
  assert.deepEqual(com({ identificado: false, confereDono: false, registra: false, limita: false, muda: false, dados: ["publico"], textoParaIA: true }), ["abuso"]);
  assert.deepEqual(com({ identificado: false, muda: false }), ["falsificacao"]);
});
test("a ordem é fixa, e só conta quem cruza fronteira", () => {
  const nu = { identificado: false, confereDono: false, registra: false, limita: false, textoParaIA: true };
  assert.deepEqual(com(nu), ["falsificacao", "vazamento", "repudio", "abuso", "injecao"]);
  assert.deepEqual(com({ ...nu, de: "app", para: "dados" }), ["falsificacao", "vazamento", "repudio", "injecao"]);
  assert.deepEqual(com({ ...nu, de: "app", para: "app" }), []);
});
test("o que falta testar, do maior risco para o menor", () => {
  const lista: Ameaca[] = [
    { fluxo: "pedido", tipo: "vazamento", chance: 2, dano: 2 },
    { fluxo: "login", tipo: "abuso", chance: 3, dano: 2, teste: "  " },
    { fluxo: "chat", tipo: "injecao", chance: 3, dano: 3, teste: "seguranca.test.ts" },
    { fluxo: "agenda", tipo: "abuso", chance: 3, dano: 1 },
    { fluxo: "aviso", tipo: "falsificacao", chance: 2, dano: 3, teste: "" },
  ];
  const antes = structuredClone(lista);
  assert.deepEqual(pendentes(lista), [
    { fluxo: "aviso", tipo: "falsificacao", risco: 6 },
    { fluxo: "login", tipo: "abuso", risco: 6 },
    { fluxo: "pedido", tipo: "vazamento", risco: 4 },
  ]);
  assert.deepEqual(lista, antes);
});
test("combinação sem regra aparece", () => {
  const matriz = { "GET /events": { buyer: 200, staff: 200 }, "POST /events": { buyer: 403 } };
  assert.deepEqual(semRegra(["GET /events", "POST /events", "DELETE /events"], ["buyer", "staff"], matriz), ["POST /events staff", "DELETE /events buyer", "DELETE /events staff"]);
  assert.deepEqual(semRegra(["GET /events"], ["constructor"], matriz), ["GET /events constructor"]);
});
