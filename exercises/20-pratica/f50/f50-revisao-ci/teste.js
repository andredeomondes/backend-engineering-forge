import assert from "node:assert/strict";
import test from "node:test";

import { linhasDoDiff, filtrar } from "./exercicio.js";

const diff = `diff --git a/src/a.ts b/src/a.ts
--- a/src/a.ts
+++ b/src/a.ts
@@ -10,3 +10,4 @@ function x() {
 contexto
-velha
+nova 11
+++ nova 12
 fim
@@ -40 +41,2 @@
 igual
+nova 42
diff --git a/velho.ts b/velho.ts
--- a/velho.ts
+++ /dev/null
@@ -1,2 +0,0 @@
-um
-dois
`;
const c = (linha, extra = {}) => ({ arquivo: "src/a.ts", linha, gravidade: "media", entrada: "limit=0", texto: "x", ...extra });

test("acha as linhas adicionadas na numeração nova", () => {
  assert.deepEqual([...linhasDoDiff(diff)].map(([f, s]) => [f, [...s]]), [["src/a.ts", [11, 12, 42]]]);
});
test("descarta o que está fora do diff, sem prova ou de estilo", () => {
  const r = filtrar([c(10), c(11), c(12, { entrada: " " }), c(42, { gravidade: "baixa" }), c(1, { arquivo: "velho.ts" })], { diff });
  assert.deepEqual(r.map((x) => x.linha), [11]);
});
test("não repete, põe o grave primeiro e respeita o máximo", () => {
  const r = filtrar([c(11), c(11, { gravidade: "alta" }), c(12), c(42, { gravidade: "alta" })], { diff, jaPublicados: [{ arquivo: "src/a.ts", linha: 12 }] });
  assert.deepEqual(r.map((x) => [x.linha, x.gravidade]), [[42, "alta"], [11, "media"]]);
  assert.equal(filtrar([c(11), c(12), c(42)], { diff, maximo: 2 }).length, 2);
});
