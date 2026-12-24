import assert from "node:assert/strict";
import test from "node:test";
import versoes from "./versoes.js";
import { abrirVersoes } from "../../_apoio/versoes.js";

import { verificacoes } from "./exercicio.ts";

const { correta, comDefeito } = await abrirVersoes(versoes);
const falha = (buscar: any) => verificacoes.some((verificar) => { try { verificar(buscar); return false; } catch { return true; } });
const achados = () => {
  assert.ok(!falha(correta), "alguma verificação recusa uma versão que cumpre a spec");
  return comDefeito.filter(falha).length;
};

for (const meta of [1, 2, 3])
  test(`suas verificações pegam ${meta} de 4 defeitos`, () => assert.ok(achados() >= meta, `até agora: ${achados()} de 4`));
