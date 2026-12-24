import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

import { resposta, linhaDoTempo, primeiroErro } from "./exercicio.js";

const { logs } = JSON.parse(readFileSync(path.join(import.meta.dirname, "incidente.json"), "utf8"));
// As respostas ficam em hash para você não lê-las sem querer.
const certo = { inicio: "a15e9df27027bfeb", deploy: "0c96d1273d9aad2c", servico: "8499a3863e22faf1", causa: "8fe5292fd6cb2764", naoFoi: "e6921763b1ae7e2b" };

test("você achou quando, onde e por quê", () => {
  const erradas = Object.keys(certo).filter((campo) => createHash("sha256").update(`forge:${campo}:${String(resposta[campo]).trim().toLowerCase()}`).digest("hex").slice(0, 16) !== certo[campo]);
  assert.equal(erradas.length, 0, `${erradas.length} de 5 respostas ainda não batem com as evidências`);
});
test("a linha do tempo junta os serviços", () => {
  const exemplo = [{ t: "2026-01-01T09:00:02.000Z", service: "ia", requestId: "a", msg: "b" }, { t: "2026-01-01T09:00:01.500Z", service: "api", requestId: "a", msg: "a" }, { t: "2026-01-01T09:00:01.000Z", service: "api", requestId: "z", msg: "x" }];
  assert.deepEqual(linhaDoTempo(exemplo, "a"), ["09:00:01.500 api a", "09:00:02.000 ia b"]);
  assert.equal(exemplo[0].msg, "b", "não altere a lista recebida");
});
test("o primeiro erro aponta a origem, não o eco", () => {
  const e = (t, service, requestId, level = "error") => ({ t, service, requestId, level, msg: "" });
  assert.deepEqual(primeiroErro([e("3", "api", "a"), e("1", "ia", "a"), e("2", "worker", "a"), e("1", "api", "b"), e("0", "ia", "c", "info")]), { ia: 1, api: 1 });
  const real = primeiroErro(logs);
  assert.equal(Object.values(real).reduce((a, b) => a + b, 0), new Set(logs.filter((l) => l.level === "error" && l.requestId).map((l) => l.requestId)).size);
});
