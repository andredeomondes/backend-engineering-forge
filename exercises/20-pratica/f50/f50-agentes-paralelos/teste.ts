import assert from "node:assert/strict";
import test from "node:test";
import versoes from "./versoes.js";
import { abrirVersoes } from "../../_apoio/versoes.js";

import { verificacoes } from "./exercicio.ts";

const { correta, comDefeito } = await abrirVersoes(versoes);
const falha = async (processar: any) => {
  for (const verificar of verificacoes) try { await verificar(processar); } catch { return true; }
  return false;
};
const achados = async () => {
  assert.equal(await falha(correta), false, "alguma verificação recusa uma versão que cumpre a spec");
  return (await Promise.all(comDefeito.map(falha))).filter(Boolean).length;
};

for (const meta of [1, 2, 3])
  test(`suas verificações pegam ${meta} de 4 defeitos`, async () => { const n = await achados(); assert.ok(n >= meta, `até agora: ${n} de 4`); });
