import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { fireEvent, render } from "@testing-library/react";

import { TicketForm } from "./exercicio.tsx";

const montar = () => {
  const enviados: unknown[] = [];
  const ui = render(<TicketForm onSubmit={(d) => enviados.push(d)} />);
  const titulo = () => ui.getByLabelText("Título") as HTMLInputElement;
  return { ui, enviados, titulo, digitar: (value: string) => fireEvent.change(titulo(), { target: { value } }), enviar: () => fireEvent.click(ui.getByRole("button", { name: "Abrir chamado" })) };
};

test("envia o título limpo com a prioridade", () => {
  const f = montar();
  f.digitar("  Sem rede ");
  fireEvent.change(f.ui.getByLabelText("Prioridade"), { target: { value: "high" } });
  f.enviar();
  assert.deepEqual(f.enviados, [{ title: "Sem rede", priority: "high" }]);
});
test("o erro espera a tentativa, explica e some quando corrigido", () => {
  const f = montar();
  f.digitar(""); assert.equal(f.ui.queryByRole("alert"), null);
  f.enviar();
  const alerta = f.ui.getByRole("alert");
  assert.equal(f.titulo().getAttribute("aria-describedby"), alerta.id);
  assert.ok(alerta.id);
  assert.equal(f.titulo().getAttribute("aria-invalid"), "true");
  f.digitar("ok");
  assert.equal(f.ui.queryByRole("alert"), null);
  assert.deepEqual(f.enviados, []);
});
test("conta os caracteres e barra 81", () => {
  const f = montar();
  f.digitar("a".repeat(81));
  assert.ok(f.ui.getByText("81/80"));
  f.enviar();
  assert.deepEqual(f.enviados, []);
});
