import assert from "node:assert/strict";
import test from "node:test";

import { resumir } from "./exercicio.js";

const r = (nome, grupo, situacao) => ({ nome, grupo, situacao });

test("exercício falhando não bloqueia", () => {
  assert.deepEqual(resumir([r("banco", "sistema", "passou"), r("js-19", "exercicio", "falhou")]), { liberado: true, motivo: null });
});

test("falha de sistema bloqueia e cita os nomes", () => {
  const { liberado, motivo } = resumir([r("banco", "sistema", "falhou"), r("trilha", "sistema", "falhou"), r("rotas", "sistema", "passou")]);
  assert.equal(liberado, false);
  assert.match(motivo, /banco/);
  assert.match(motivo, /trilha/);
  assert.doesNotMatch(motivo, /rotas/);
});

test("suíte vazia ou toda pulada não é sucesso", () => {
  const esperado = { liberado: false, motivo: "nenhum teste de sistema executado" };
  assert.deepEqual(resumir([]), esperado);
  assert.deepEqual(resumir([r("banco", "sistema", "pulado"), r("js-01", "exercicio", "passou")]), esperado);
});
