import assert from "node:assert/strict";
import test from "node:test";

import { criarJogo } from "./exercicio.js";

test("as nove combinações", () => {
  const ganha = { pedra: "tesoura", papel: "pedra", tesoura: "papel" };
  for (const eu of Object.keys(ganha)) for (const ela of Object.keys(ganha))
    assert.deepEqual(criarJogo(() => ela).jogar(eu), { maquina: ela, resultado: eu === ela ? "empate" : ganha[eu] === ela ? "vitória" : "derrota" });
});
test("termina em 3 pontos e só volta reiniciando", () => {
  const jogo = criarJogo(() => "tesoura");
  jogo.jogar("tesoura");
  for (let i = 0; i < 3; i += 1) jogo.jogar("pedra");
  assert.deepEqual(jogo.estado, { voce: 3, maquina: 0, rodadas: 4, fim: "você" });
  assert.throws(() => jogo.jogar("pedra"), /acabou|fim|rein/i);
  jogo.reiniciar();
  assert.deepEqual(jogo.estado, { voce: 0, maquina: 0, rodadas: 0, fim: null });
});
test("escolha inválida não conta rodada", () => {
  const jogo = criarJogo(() => "papel");
  for (const ruim of ["fogo", "", undefined, "toString"]) assert.throws(() => jogo.jogar(ruim));
  assert.equal(jogo.estado.rodadas, 0);
});
