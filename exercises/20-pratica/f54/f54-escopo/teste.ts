import assert from "node:assert/strict";
import test from "node:test";

import { revisarEscopo } from "./exercicio.ts";

const bom = () => ({ dores: ["lugar vendido duas vezes", "fila na porta"], entra: [{ item: "Mapa de lugares", dor: "Lugar vendido duas vezes" }, { item: "Ingresso com código", dor: "fila na porta" }], fora: ["pagamento"], meta: { nome: "lugares duplicados", hoje: 2, desejado: 0, comoMedir: "contar na porta" } });
test("um escopo bom não tem problemas", () => { assert.deepEqual(revisarEscopo(bom()), []); });
test("aponta item sem dor e item dos dois lados", () => {
  const e = bom(); e.entra.push({ item: "Pagamento ", dor: "" });
  assert.deepEqual(revisarEscopo(e), ["sem dor: Pagamento ", "dentro e fora: Pagamento "]);
});
test("vazio e grande demais", () => {
  assert.deepEqual(revisarEscopo({ dores: [], entra: [], fora: [], meta: null }), ["sem itens", "nada ficou fora", "sem meta"]);
  const e = bom(); e.entra = Array.from({ length: 6 }, (_, i) => ({ item: `i${i}`, dor: "fila na porta" }));
  assert.deepEqual(revisarEscopo(e), ["itens demais: 6"]);
});
test("meta precisa de dois números diferentes e de medição", () => {
  const com = (m) => revisarEscopo({ ...bom(), meta: { ...bom().meta, ...m } });
  assert.deepEqual(com({ hoje: "muitos" }), ["meta sem número"]);
  assert.deepEqual(com({ desejado: NaN, comoMedir: " " }), ["meta sem número", "meta sem medição"]);
  assert.deepEqual(com({ desejado: 2 }), ["meta igual a hoje"]);
});
