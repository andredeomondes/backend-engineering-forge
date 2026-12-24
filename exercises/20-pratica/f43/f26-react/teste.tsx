import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { act, fireEvent, render, waitFor } from "@testing-library/react";

import { TicketsScreen } from "./exercicio.tsx";

function servidor(inicial: string[] = ["Impressora"]) {
  const dados = inicial.map((title, i) => ({ id: i + 1, title }));
  const s = { criados: 0, falha: "", soltar: null as null | (() => void), segurar: false,
    api: { list: async () => [...dados], create: async (title: string) => { s.criados += 1; if (s.segurar) await new Promise<void>((ok) => { s.soltar = ok; }); if (s.falha) throw new Error(s.falha); const t = { id: dados.length + 1, title }; dados.push(t); return t; } } };
  return s;
}
const digitar = (ui: any, value: string) => fireEvent.change(ui.getByLabelText("Título"), { target: { value } });
const botao = (ui: any) => ui.getByRole("button", { name: "Abrir chamado" }) as HTMLButtonElement;

test("abre, limpa o campo e atualiza a lista", async () => {
  const s = servidor();
  const ui = render(<TicketsScreen api={s.api} />);
  assert.ok(await ui.findByText("Impressora"));
  digitar(ui, " Sem rede ");
  fireEvent.click(botao(ui));
  assert.ok(await ui.findByText("Sem rede"));
  assert.equal((ui.getByLabelText("Título") as HTMLInputElement).value, "");
});
test("dois envios abrem um chamado, sem a lista sumir", async () => {
  const s = servidor();
  s.segurar = true;
  const ui = render(<TicketsScreen api={s.api} />);
  await ui.findByText("Impressora");
  digitar(ui, "Sem rede");
  fireEvent.click(botao(ui));
  await waitFor(() => assert.equal(botao(ui).disabled, true));
  fireEvent.submit(botao(ui).closest("form")!);
  assert.ok(ui.getByText("Impressora"));
  await act(async () => s.soltar!());
  assert.equal(s.criados, 1);
  assert.equal(botao(ui).disabled, false);
});
test("falha ao abrir mantém o que foi digitado", async () => {
  const s = servidor();
  s.falha = "Sem conexão";
  const ui = render(<TicketsScreen api={s.api} />);
  await ui.findByText("Impressora");
  digitar(ui, "Sem rede");
  fireEvent.click(botao(ui));
  assert.match((await ui.findByRole("alert")).textContent!, /Sem conexão/);
  assert.equal((ui.getByLabelText("Título") as HTMLInputElement).value, "Sem rede");
  assert.ok(ui.getByText("Impressora"));
});
