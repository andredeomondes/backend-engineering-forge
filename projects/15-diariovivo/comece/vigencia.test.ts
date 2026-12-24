import assert from "node:assert/strict";
import test from "node:test";
import { readRelation, validOn, type Relation } from "./vigencia.ts";

const act = { id: "decreto-12-2024", validFrom: "2024-03-01", text: "Prazo de 10 dias" };
const altera: Relation = { type: "altera", from: "decreto-30-2025", to: act.id, on: "2025-06-01", text: "Prazo de 15 dias" };

test("a resposta depende da data, e o passado não some", () => {
  assert.deepEqual(validOn(act, [altera], "2024-02-28"), { status: "nao_publicado" });
  assert.deepEqual(validOn(act, [altera], "2025-05-31"), { status: "vigente", text: "Prazo de 10 dias", since: "2024-03-01", by: act.id });
  assert.deepEqual(validOn(act, [altera], "2025-06-01"), { status: "vigente", text: "Prazo de 15 dias", since: "2025-06-01", by: "decreto-30-2025" });
});

test("a ordem de chegada das relações não importa", () => {
  const segunda: Relation = { ...altera, from: "decreto-40-2026", on: "2026-01-01", text: "Prazo de 20 dias" };
  assert.deepEqual(validOn(act, [segunda, altera], "2026-02-01"), validOn(act, [altera, segunda], "2026-02-01"));
  assert.equal((validOn(act, [segunda, altera], "2026-02-01") as any).text, "Prazo de 20 dias");
});

test("revogado não volta quando o revogador cai", () => {
  const relations: Relation[] = [{ type: "revoga", from: "lei-1-2026", to: act.id, on: "2026-02-01" }, { type: "revoga", from: "lei-2-2026", to: "lei-1-2026", on: "2026-03-01" }];
  assert.equal(validOn(act, relations, "2026-01-31").status, "vigente");
  assert.deepEqual(validOn(act, relations, "2026-04-01"), { status: "revogado", by: "lei-1-2026" });
});

test("prorrogar a tempo estende; depois do fim, não ressuscita", () => {
  const edital = { ...act, validTo: "2024-04-30" };
  const prorroga = (on: string): Relation => ({ type: "prorroga", from: "p", to: act.id, on, until: "2024-06-30" });
  assert.equal(validOn(edital, [], "2024-04-30").status, "vigente");
  assert.equal(validOn(edital, [], "2024-05-01").status, "vencido");
  assert.equal(validOn(edital, [prorroga("2024-04-20")], "2024-06-01").status, "vigente");
  assert.equal(validOn(edital, [prorroga("2024-05-10")], "2024-06-01").status, "vencido");
});

test("lê a relação do texto e se cala quando não é clara", () => {
  assert.deepEqual(readRelation("Altera o Decreto nº 12, de 1º de março de 2024."), { type: "altera", target: "decreto-12-2024" });
  assert.deepEqual(readRelation("Fica revogada a Lei nº 1.234, de 2 de maio de 2019."), { type: "revoga", target: "lei-1234-2019" });
  assert.equal(readRelation("Nos termos do Decreto nº 12, de 2024."), null);
  assert.equal(readRelation("Este ato não revoga a Lei nº 9, de 2020."), null);
});
