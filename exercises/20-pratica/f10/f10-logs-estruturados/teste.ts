import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as esperar } from "node:timers/promises";

import { comContexto, criarLogger } from "./exercicio.ts";

function montar(nivel: any = "info") {
  const linhas: string[] = [];
  return { linhas, ler: () => linhas.map((l) => JSON.parse(l)), log: criarLogger({ escrever: (l) => { linhas.push(l); }, agora: () => new Date(0), nivel }) };
}

test("uma linha JSON por chamada, a partir do nível", () => {
  const { log, ler, linhas } = montar("warn");
  log.debug("a"); log.info("b"); log.warn("c\nd", { ms: 5 }); log.error("e", { msg: "falso", level: "x" });
  assert.deepEqual(ler(), [{ level: "warn", time: "1970-01-01T00:00:00.000Z", msg: "c\nd", ms: 5 }, { level: "error", time: "1970-01-01T00:00:00.000Z", msg: "e" }]);
  assert.ok(linhas.every((l) => !l.includes("\n")));
});
test("o contexto segue o trabalho, sem misturar requisições", async () => {
  const { log, ler } = montar();
  await Promise.all(["r1", "r2"].map((requestId, i) => comContexto({ requestId }, async () => {
    await esperar(5 - i * 3);
    comContexto({ jobId: `j${i}` }, () => log.info("dentro"));
    log.info("fora");
  })));
  log.info("sem contexto");
  assert.deepEqual(ler().map((l) => [l.msg, l.requestId, l.jobId]), [["dentro", "r2", "j1"], ["fora", "r2", undefined], ["dentro", "r1", "j0"], ["fora", "r1", undefined], ["sem contexto", undefined, undefined]]);
});
test("remove segredos em qualquer lugar e resume erros", () => {
  const { log, linhas, ler } = montar();
  log.info("x", { headers: { Authorization: "Bearer abc" }, lista: [{ senha: "123" }], err: new TypeError("quebrou") });
  assert.doesNotMatch(linhas[0], /abc|123|teste\.ts/);
  assert.deepEqual(ler()[0].err, { name: "TypeError", message: "quebrou" });
});
test("um campo impossível não derruba o programa", () => {
  const { log, ler } = montar();
  const circulo: any = {}; circulo.eu = circulo;
  log.info("a", { circulo }); log.info("b", { n: 1n });
  assert.deepEqual(ler().map((l) => [l.msg, l.logError]), [["a", true], ["b", true]]);
});
