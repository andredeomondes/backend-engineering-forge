import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as esperar } from "node:timers/promises";

import { criarWorker } from "./exercicio.ts";

const montar = (jobs: any[], processar: any) => {
  const falhas: any[] = [];
  return { falhas, worker: criarWorker({ pegar: async () => jobs.shift() ?? null, processar, falhou: async (job, erro, destino) => { falhas.push([job.id, erro.message, destino]); }, maxTentativas: 3 }) };
};
const job = (id: string, tentativa = 1) => ({ id, tentativa, dados: null });

test("separa falha passageira de definitiva e segue em frente", async () => {
  const feitos: string[] = [];
  const { worker, falhas } = montar([job("a"), job("b"), job("c", 3), job("d")], async (j: any) => {
    if (j.id === "b") throw Object.assign(new Error("dado inválido"), { definitivo: true });
    if (j.id === "a" || j.id === "c") throw new Error("503");
    feitos.push(j.id);
  });
  await worker.iniciar();
  assert.deepEqual(falhas, [["a", "503", "tentar"], ["b", "dado inválido", "definitivo"], ["c", "503", "definitivo"]]);
  assert.deepEqual(feitos, ["d"]);
});
test("encerrar termina o atual e não pega outro", async () => {
  const log: string[] = [];
  const jobs = [job("a"), job("b")];
  const { worker } = montar(jobs, async (j: any) => { log.push(`início ${j.id}`); await esperar(20); log.push(`fim ${j.id}`); });
  const rodando = worker.iniciar();
  await esperar(5);
  await worker.encerrar();
  assert.deepEqual(log, ["início a", "fim a"]);
  assert.equal(jobs.length, 1);
  await rodando;
});
test("encerrar é seguro antes de iniciar e repetido", async () => {
  const { worker } = montar([], async () => {});
  await worker.encerrar();
  await worker.encerrar();
});
