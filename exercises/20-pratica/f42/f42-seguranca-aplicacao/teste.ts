import assert from "node:assert/strict";
import test from "node:test";

import { escaparHtml, destinoSeguro, origemPermitida, podeAlterar } from "./exercicio.ts";

test("texto do usuário vira texto, não HTML", () => {
  assert.equal(escaparHtml(`<img src=x onerror="alert('1')"> & fim`), "&lt;img src=x onerror=&quot;alert(&#39;1&#39;)&quot;&gt; &amp; fim");
});
test("só redireciona para dentro do site", () => {
  assert.equal(destinoSeguro("/tickets/7?aba=notas#fim"), "/tickets/7?aba=notas#fim");
  for (const ruim of ["https://falso.com", "//falso.com", "/\\falso.com", "javascript:alert(1)", "", "http://[", "\t//falso.com"]) assert.equal(destinoSeguro(ruim), "/", ruim);
});
test("CORS compara a origem inteira", () => {
  const ok = ["https://app.exemplo.dev"];
  assert.equal(origemPermitida("https://app.exemplo.dev", ok), true);
  for (const ruim of ["https://app.exemplo.dev.falso.com", "http://app.exemplo.dev", "null", undefined]) assert.equal(origemPermitida(ruim, ok), false);
});
test("CSRF ausente ou errado é recusado", () => {
  assert.equal(podeAlterar({ csrf: "abc123" }, "abc123"), true);
  for (const ruim of ["abc124", "abc", "", undefined]) assert.equal(podeAlterar({ csrf: "abc123" }, ruim), false);
  assert.equal(podeAlterar({ csrf: "" }, ""), false);
});
