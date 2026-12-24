import assert from "node:assert/strict";
import test from "node:test";

import { verificar } from "./exercicio.js";

const certa = (v) => typeof v === "string" && v.trim().length >= 1 && v.trim().length <= 80;

const pega = (nome, errada) => test(`acha o defeito: ${nome}`, () => {
  assert.doesNotThrow(() => verificar(certa), "a versão correta foi recusada");
  assert.throws(() => verificar(errada), "seu teste não percebeu o defeito");
});

pega("limite de 79", (v) => typeof v === "string" && v.trim().length >= 1 && v.trim().length < 80);
pega("aceita só espaços", (v) => typeof v === "string" && v.length >= 1 && v.trim().length <= 80);
pega("conta os espaços das pontas", (v) => typeof v === "string" && v.trim().length >= 1 && v.length <= 80);
pega("aceita o que não é texto", (v) => String(v).trim().length >= 1 && String(v).trim().length <= 80);
