import assert from "node:assert/strict";
import test from "node:test";

import { RespostaInvalida, gerarResumo } from "./exercicio.ts";

const bom = '{"summary":" Rede fora no 3º andar ","priority":"high"}';
const falso = (...textos: string[]) => {
  const chamadas: any[] = [];
  return { chamadas, modelo: async (m: any) => { chamadas.push(m); return textos[chamadas.length - 1]; } };
};

test("aceita JSON puro ou cercado, já limpo", async () => {
  assert.deepEqual(await gerarResumo(falso(bom).modelo, "x"), { summary: "Rede fora no 3º andar", priority: "high" });
  assert.equal((await gerarResumo(falso("Claro!\n```json\n" + bom + "\n```").modelo, "x")).priority, "high");
});
test("corrige na segunda tentativa, mostrando o erro", async () => {
  const f = falso('{"summary":"ok","priority":"urgente"}', bom);
  assert.equal((await gerarResumo(f.modelo, "Sem rede")).priority, "high");
  assert.deepEqual(f.chamadas[1].map((m: any) => m.role), ["user", "assistant", "user"]);
  assert.match(f.chamadas[1][2].content, /priority/);
});
test("desiste depois de duas", async () => {
  for (const ruim of ["não sei", '{"summary":"  ","priority":"low"}', '{"summary":"ok","priority":"low","extra":1}']) {
    const f = falso(ruim, ruim, bom);
    await assert.rejects(gerarResumo(f.modelo, "x"), RespostaInvalida);
    assert.equal(f.chamadas.length, 2);
  }
});
test("falha do provedor não vira resposta inválida", async () => {
  let n = 0;
  await assert.rejects(gerarResumo(async () => { n += 1; throw new Error("503"); }, "x"), /503/);
  assert.equal(n, 1);
});
