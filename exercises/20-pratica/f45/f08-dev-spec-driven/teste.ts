import assert from "node:assert/strict";
import test from "node:test";

import { criterios, fecharChamado } from "./exercicio.ts";

test("a spec cobre os cinco casos", () => {
  assert.ok(criterios.length >= 5, `há ${criterios.length} critério(s)`);
  const tem = (nome: string, filtro: (c: (typeof criterios)[number]) => boolean) => assert.ok(criterios.some(filtro), `falta o caso: ${nome}`);
  tem("fechamento válido", (c) => c.esperado.ok);
  tem("quem não é atendente", (c) => c.entrada.papel === "requester");
  tem("chamado open", (c) => c.entrada.papel === "agent" && c.entrada.status === "open");
  tem("chamado closed", (c) => c.entrada.papel === "agent" && c.entrada.status === "closed");
  tem("motivo só com espaços", (c) => c.entrada.status === "in_progress" && c.entrada.motivo.trim() === "");
});

test("cada critério passa como teste", () => {
  assert.ok(criterios.length > 0);
  for (const c of criterios)
    assert.deepEqual(fecharChamado({ status: c.entrada.status }, { papel: c.entrada.papel }, c.entrada.motivo), c.esperado, `${c.dado}, quando ${c.quando}`);
});

test("com vários problemas, vale a ordem combinada", () => {
  assert.deepEqual(fecharChamado({ status: "open" }, { papel: "requester" }, ""), { ok: false, erro: "papel" });
  assert.deepEqual(fecharChamado({ status: "open" }, { papel: "agent" }, ""), { ok: false, erro: "status" });
});
