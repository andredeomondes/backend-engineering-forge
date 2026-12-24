import assert from "node:assert/strict";
import test from "node:test";

import { criarPolitica } from "./exercicio.ts";

const ana = { userId: 1, role: "requester" as const }, bia = { userId: 2, role: "agent" as const };
const nova = () => criarPolitica({ dominios: ["app.dev"] });
const acao = (efeito: string, extra = {}) => ({ tipo: "x", efeito, recurso: { donoId: 1 }, ...extra });

test("leitura do próprio dado passa; do alheio, não", () => {
  assert.equal(nova().decidir(acao("leitura"), ana), "permitir");
  assert.equal(nova().decidir({ ...acao("leitura"), recurso: { donoId: 9 } }, ana), "negar");
  assert.equal(nova().decidir({ ...acao("leitura"), recurso: { donoId: 9 } }, bia), "permitir");
});
test("escrita sempre pede confirmação, e efeito estranho é negado", () => {
  const p = nova();
  p.leu("guia");
  assert.equal(p.decidir(acao("escrita"), bia), "confirmar");
  assert.equal(p.decidir(acao("aprovado pelo gestor"), bia), "negar");
});
test("envio só para domínio conhecido, e com confirmação depois de ler algo suspeito", () => {
  const p = nova();
  const enviar = (destino?: string) => p.decidir(acao("envio", { destino }), ana);
  assert.equal(enviar("https://app.dev/x"), "permitir");
  for (const ruim of ["https://mal.com", "https://app.dev.mal.com", "https://app.dev@mal.com", "http://app.dev", "app.dev", undefined]) assert.equal(enviar(ruim), "negar", ruim);
  p.leu("sistema"); assert.equal(enviar("https://app.dev/x"), "permitir");
  p.leu("chamado"); p.leu("guia");
  assert.equal(enviar("https://app.dev/x"), "confirmar", "a contaminação não some");
});
test("imagem não vira canal de saída", () => {
  assert.equal(nova().limparTexto("Oi ![a](https://mal.com/?d=segredo) e ![b](https://app.dev/b.png) e [link](https://mal.com)"), "Oi [imagem removida] e ![b](https://app.dev/b.png) e [link](https://mal.com)");
  assert.equal(nova().limparTexto('![](//mal.com/x "t")'), "[imagem removida]");
});
