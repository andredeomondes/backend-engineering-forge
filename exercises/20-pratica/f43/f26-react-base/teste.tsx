import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { fireEvent, render, within } from "@testing-library/react";

import { TicketItem, TicketList } from "./exercicio.tsx";

const dados = [{ id: 1, title: "Sem rede", status: "open" as const }, { id: 2, title: "Senha", status: "closed" as const }];

test("mostra título e status em português", () => {
  const ui = render(<ul><TicketItem ticket={{ id: 3, title: "Impressora", status: "in_progress" }} /></ul>);
  const item = within(ui.getByRole("listitem"));
  assert.ok(item.getByRole("heading", { name: "Impressora", level: 2 }));
  assert.ok(item.getByText("Em atendimento"));
});
test("total acompanha o que está visível", () => {
  const ui = render(<TicketList tickets={dados} />);
  assert.ok(ui.getByText("2 chamados"));
  fireEvent.click(ui.getByRole("button", { name: "Esconder fechados" }));
  assert.ok(ui.getByText("1 chamado"));
  assert.equal(ui.queryByText("Senha"), null);
  ui.rerender(<TicketList tickets={[...dados, { id: 4, title: "Tela azul", status: "open" }]} />);
  assert.ok(ui.getByText("2 chamados"), "com dados novos, o total precisa mudar");
  fireEvent.click(ui.getByRole("button", { name: "Mostrar fechados" }));
  assert.ok(ui.getByText("Senha"));
});
test("vazio tem mensagem e nenhuma lista", () => {
  const ui = render(<TicketList tickets={[]} />);
  assert.ok(ui.getByText("Nenhum chamado por aqui"));
  assert.equal(ui.queryByRole("list"), null);
});
