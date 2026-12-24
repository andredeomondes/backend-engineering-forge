import assert from "node:assert/strict";
import test from "node:test";

import { criarEscalador, chamadosEmMemoria } from "./exercicio.ts";

const H = 60 * 60 * 1000;

test("escala só quem passou de 24 h, do mais antigo ao mais novo", async () => {
  const avisos: Array<[number, number]> = [];
  const escalar = criarEscalador({
    chamados: { abertos: async () => [
      { id: 1, title: "a", updatedAt: 76 * H },
      { id: 2, title: "b", updatedAt: 50.5 * H },
      { id: 3, title: "c", updatedAt: 76 * H + 1 },
    ] },
    relogio: { agora: () => 100 * H },
    avisos: { escalar: async (id, horas) => { avisos.push([id, horas]); } },
  });
  assert.deepEqual(await escalar(), [2, 1]);
  assert.deepEqual(avisos, [[2, 49], [1, 24]]);
});

test("o adaptador em memória protege o que guarda", async () => {
  const origem = [{ id: 1, title: "a", updatedAt: 0 }];
  const porta = chamadosEmMemoria(origem);
  origem[0].title = "mudou fora";
  (await porta.abertos())[0].title = "mudou dentro";
  assert.equal((await porta.abertos())[0].title, "a");
});
