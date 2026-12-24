import assert from "node:assert/strict";
import test from "node:test";

import { criarExpiracao } from "./exercicio.ts";

const T = (min) => new Date(Date.UTC(2027, 2, 1, 20, min));
function montar(reservas, min = 0) {
  const estado = { min, jobs: [], soltar: null };
  const repo = {
    buscar: async (id) => reservas.find((r) => r.id === id) ?? null,
    soltar: async (id, ate) => { if (estado.soltar) return estado.soltar(id); const r = reservas.find((x) => x.id === id); if (r?.status !== "held" || +r.ate !== +ate) return false; r.status = "released"; return true; },
    vencidas: async (agora) => reservas.filter((r) => r.status === "held" && r.ate <= agora),
  };
  const fila = { add: async (...a) => { estado.jobs.push(a); } };
  return { estado, e: criarExpiracao({ fila, repo, relogio: () => T(estado.min) }) };
}
const job = (reservaId) => ({ data: { reservaId } });
test("agenda para a hora do prazo, só com o id", async () => {
  const { e, estado } = montar([]);
  await e.agendar({ id: 7, ate: T(10) });
  assert.deepEqual(estado.jobs, [["conferir", { reservaId: 7 }, { jobId: `reserva-7-${+T(10)}`, delay: 600_000, removeOnComplete: true }]]);
  estado.min = 30; await e.agendar({ id: 7, ate: T(10) });
  assert.deepEqual(estado.jobs[1][2].delay, 0);
});
test("solta uma vez só, e não mexe em quem já pagou", async () => {
  const { e } = montar([{ id: 1, status: "held", ate: T(10) }, { id: 2, status: "sold", ate: T(10) }], 10);
  assert.deepEqual([await e.processar(job(1)), await e.processar(job(1)), await e.processar(job(2)), await e.processar(job(99))], ["solta", "ignorada", "ignorada", "ignorada"]);
});
test("quem renovou ganha um job novo", async () => {
  const { e, estado } = montar([{ id: 1, status: "held", ate: T(20) }], 10);
  assert.deepEqual(await e.processar(job(1)), "adiada");
  assert.deepEqual([estado.jobs[0][2].jobId, estado.jobs[0][2].delay], [`reserva-1-${+T(20)}`, 600_000]);
});
test("se mudou entre ler e soltar, não finge que soltou", async () => {
  const { e, estado } = montar([{ id: 1, status: "held", ate: T(5) }], 10);
  estado.soltar = async () => false;
  assert.deepEqual(await e.processar(job(1)), "ignorada");
});
test("a varredura continua depois de um erro", async () => {
  const { e, estado } = montar([1, 2, 3].map((id) => ({ id, status: "held", ate: T(5) })), 10);
  estado.soltar = async (id) => { if (id === 2) throw new Error("banco"); return true; };
  assert.deepEqual(await e.varrer(), 2);
});
