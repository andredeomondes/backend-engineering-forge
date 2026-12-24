import assert from "node:assert/strict";
import test from "node:test";
import { start } from "./start.ts";

test("com o repositório quebrado, a resposta é 500 e não mostra o detalhe", async () => {
  const api = await start({ list: async () => { throw new Error("senha do banco: 123"); } });
  try {
    const response = await fetch(`${api.url}/tickets`);
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { error: "Erro interno" });
  } finally {
    await api.stop();
  }
});

test("o service usa o repositório injetado", async () => {
  const api = await start({ list: async () => [{ id: 9, title: "Falso", status: "open" }] });
  try {
    assert.deepEqual(await (await fetch(`${api.url}/tickets`)).json(), [{ id: 9, title: "Falso", status: "open" }]);
  } finally {
    await api.stop();
  }
});
