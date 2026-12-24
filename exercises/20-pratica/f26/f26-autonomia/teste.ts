import assert from "node:assert/strict";
import test from "node:test";

import { motivoDaRecusa } from "./exercicio.ts";

const DIA = 24 * 60 * 60 * 1000;
const reabrir = (extra = {}) => motivoDaRecusa({ de: "closed", para: "in_progress", papel: "agent", closedAt: 0, agora: DIA, motivo: "Voltou a falhar", ...extra });

test("atendente reabre dentro do prazo, e o resto não muda", () => {
  assert.equal(reabrir(), null);
  assert.equal(reabrir({ agora: 7 * DIA }), null);
  assert.equal(motivoDaRecusa({ de: "open", para: "in_progress", papel: "agent", agora: 0 }), null);
  assert.equal(motivoDaRecusa({ de: "open", para: "closed", papel: "agent", agora: 0 }), "transição inválida");
});
test("solicitante não reabre", () => { assert.equal(reabrir({ papel: "requester" }), "só atendente reabre"); });
test("prazo vencido", () => { assert.equal(reabrir({ agora: 7 * DIA + 1 }), "prazo de reabertura vencido"); });
test("motivo obrigatório", () => {
  assert.equal(reabrir({ motivo: "  " }), "informe o motivo");
  assert.equal(reabrir({ motivo: undefined }), "informe o motivo");
});
