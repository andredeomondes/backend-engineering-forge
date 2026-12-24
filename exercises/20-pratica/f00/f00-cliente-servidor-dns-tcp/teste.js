import assert from "node:assert/strict";
import test from "node:test";
import net from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

import { criarServidor } from "./exercicio.js";

async function conversar(pedacos) {
  const servidor = criarServidor();
  await new Promise((pronto) => servidor.listen(0, "127.0.0.1", pronto));
  const cliente = net.connect(servidor.address().port, "127.0.0.1");
  let recebido = "";
  cliente.setEncoding("utf8").on("data", (texto) => { recebido += texto; });
  for (const pedaco of pedacos) {
    cliente.write(pedaco);
    await esperar(25);
  }
  cliente.destroy();
  servidor.close();
  return recebido;
}

test("responde uma linha", async () => {
  assert.equal(await conversar(["oi\n"]), "OK OI\n");
});

test("junta uma linha que chegou em pedaços", async () => {
  assert.equal(await conversar(["cha", "mado", " 7\n"]), "OK CHAMADO 7\n");
});

test("separa linhas que chegaram juntas e guarda a incompleta", async () => {
  assert.equal(await conversar(["a\nb\nc"]), "OK A\nOK B\n");
});
