import assert from "node:assert/strict";
import test from "node:test";

import { criarAvisador } from "./exercicio.ts";

const canal = (campo: "email" | "telefone", log: string[], quebra = false) => ({
  aceita: (d: any) => Boolean(d[campo]),
  enviar: async (d: any, texto: string) => { if (quebra) throw new Error("fora"); log.push(`${d[campo]}: ${texto}`); },
});

test("envia por todos os canais compatíveis", async () => {
  const log: string[] = [];
  const { avisar } = criarAvisador({ email: canal("email", log), sms: canal("telefone", log) });
  assert.deepEqual(await avisar({ email: "ana@x.dev" }, "Resolvido"), { enviados: ["email"], falhas: [] });
  assert.deepEqual(log, ["ana@x.dev: Resolvido"]);
});
test("um canal quebrado não impede o outro", async () => {
  const log: string[] = [];
  const { avisar } = criarAvisador({ email: canal("email", log, true), sms: canal("telefone", log) });
  assert.deepEqual(await avisar({ email: "a@x.dev", telefone: "71" }, "Oi"), { enviados: ["sms"], falhas: ["email"] });
});
test("um canal inventado agora entra sem mudar o avisador", async () => {
  const log: string[] = [];
  const { avisar } = criarAvisador({ mural: { aceita: () => true, enviar: async (_d, texto) => { log.push(texto); } } });
  assert.deepEqual((await avisar({}, "Oi")).enviados, ["mural"]);
});
test("sem canal compatível, avisa quem chamou", async () => {
  await assert.rejects(criarAvisador({ sms: canal("telefone", []) }).avisar({ email: "a@x.dev" }, "Oi"), /canal/i);
});
