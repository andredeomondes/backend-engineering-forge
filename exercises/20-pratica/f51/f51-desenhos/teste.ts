import assert from "node:assert/strict";
import test from "node:test";

import { cargaDoChat, esperaParaReconectar, oQuePerdi } from "./exercicio.ts";

test("carga do enunciado", () => {
  assert.deepEqual(cargaDoChat({ conectados: 100_000, porMinuto: 3, mediaParticipantes: 6, porServidor: 10_000 }), { mensagensPorSegundo: 5000, entregasPorSegundo: 25_000, servidores: 11 });
  assert.equal(cargaDoChat({ conectados: 10_001, porMinuto: 1, mediaParticipantes: 2, porServidor: 10_000 }).servidores, 3);
});
test("reconexão cresce, tem teto e se espalha", () => {
  assert.deepEqual([1, 2, 3, 9].map((n) => esperaParaReconectar(n, 1)), [1000, 2000, 4000, 30_000]);
  assert.equal(esperaParaReconectar(3, 0.25), 1000);
});
test("entrega em ordem e para no buraco", () => {
  const m = (...seqs: number[]) => seqs.map((seq) => ({ seq, id: `m${seq}` }));
  const r = oQuePerdi(m(43, 41, 42, 42, 40), 40);
  assert.deepEqual([r.novas.map((x) => x.seq), r.buraco], [[41, 42, 43], null]);
  const falta = oQuePerdi(m(44, 42), 41);
  assert.deepEqual([falta.novas.map((x) => x.seq), falta.buraco], [[42], 43]);
  assert.deepEqual(oQuePerdi([], 5), { novas: [], buraco: null });
});
