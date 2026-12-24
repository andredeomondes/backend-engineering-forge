import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { fireEvent, render } from "@testing-library/react";

import { criarApi, TicketsPage } from "./exercicio.tsx";

test("a mensagem do servidor chega em quem chamou", async () => {
  const com = (r: Response) => criarApi((async () => r) as any).list();
  assert.deepEqual(await com(Response.json([{ id: 1, title: "a" }])), [{ id: 1, title: "a" }]);
  await assert.rejects(com(Response.json({ error: "Sessão vencida" }, { status: 401 })), /Sessão vencida/);
  await assert.rejects(com(new Response("<html>", { status: 502 })), /Erro 502/);
});
test("carregando, lista e vazio", async () => {
  const cheia = render(<TicketsPage api={{ list: async () => [{ id: 1, title: "Sem rede" }] }} />);
  assert.match(cheia.getByRole("status").textContent!, /Carregando/);
  assert.ok(await cheia.findByText("Sem rede"));
  cheia.unmount();
  const vazia = render(<TicketsPage api={{ list: async () => [] }} />);
  assert.ok(await vazia.findByText("Nenhum chamado por aqui"));
});
test("erro mostra o motivo e tenta de novo", async () => {
  let vez = 0;
  const api = { list: async () => { if (vez++ === 0) throw new Error("Sem conexão"); return [{ id: 1, title: "Voltou" }]; } };
  const ui = render(<TicketsPage api={api} />);
  assert.match((await ui.findByRole("alert")).textContent!, /Sem conexão/);
  fireEvent.click(ui.getByRole("button", { name: "Tentar de novo" }));
  assert.ok(ui.getByRole("status"));
  assert.ok(await ui.findByText("Voltou"));
});
test("sair da tela cancela a chamada", () => {
  let sinal: AbortSignal | undefined;
  const ui = render(<TicketsPage api={{ list: (signal) => { sinal = signal; return new Promise(() => {}); } }} />);
  ui.unmount();
  assert.equal(sinal?.aborted, true);
});
