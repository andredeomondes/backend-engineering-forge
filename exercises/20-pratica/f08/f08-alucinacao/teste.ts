import assert from "node:assert/strict";
import test from "node:test";

import { conferir } from "./exercicio.ts";

const trechos = [{ id: "g1", text: "Reembolso em até 15 dias\n úteis, com nota fiscal." }, { id: "g2", text: "O limite é de 300 reais." }];
const r = (text: string, citations: any[] = [], abstained = false) => conferir({ text, citations, abstained }, trechos);

test("aceita resposta apoiada na fonte e abstenção limpa", () => {
  assert.deepEqual(r("O prazo é de 15 dias.", [{ id: "g1", quote: "ATÉ 15 dias úteis" }]), { ok: true, motivo: null });
  assert.deepEqual(r("", [], true), { ok: true, motivo: null });
});
test("recusa resposta sem fonte, mesmo marcada como abstenção", () => {
  assert.equal(r("Acho que são 10 dias.").motivo, "sem_fonte");
  assert.equal(r("Não sei, mas costuma ser 10.", [], true).motivo, "sem_fonte");
});
test("recusa fonte ou trecho inventado", () => {
  assert.equal(r("Ok", [{ id: "g9", quote: "x" }]).motivo, "fonte_inexistente");
  assert.equal(r("Ok", [{ id: "g1", quote: "em até 5 dias" }]).motivo, "citacao_falsa");
  assert.equal(r("Ok", [{ id: "g1", quote: " " }]).motivo, "citacao_falsa");
});
test("recusa número que não está no trecho citado", () => {
  assert.equal(r("São 5 dias.", [{ id: "g1", quote: "dias úteis" }]).motivo, "numero_sem_fonte");
  assert.equal(r("O limite é 300.", [{ id: "g1", quote: "nota fiscal" }]).motivo, "numero_sem_fonte");
});
