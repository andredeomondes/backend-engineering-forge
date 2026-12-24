import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { fireEvent, render } from "@testing-library/react";

import { StatusTabs, Board } from "./exercicio.tsx";

test("as abas obedecem ao pai, sem estado próprio", () => {
  const pedidos: string[] = [];
  const ui = render(<StatusTabs value="open" onChange={(v) => pedidos.push(v)} counts={{ all: 3, open: 1, in_progress: 0, closed: 2 }} />);
  fireEvent.click(ui.getByRole("button", { name: "Fechados (2)" }));
  assert.deepEqual(pedidos, ["closed"]);
  assert.equal(ui.getByRole("button", { name: "Abertos (1)" }).getAttribute("aria-pressed"), "true", "quem muda o valor é o pai");
});
test("o quadro filtra e conta", () => {
  const ui = render(<Board tickets={[{ id: 1, title: "a", status: "open" }, { id: 2, title: "b", status: "closed" }]} />);
  assert.equal(ui.getAllByRole("listitem").length, 2);
  fireEvent.click(ui.getByRole("button", { name: "Fechados (1)" }));
  assert.deepEqual(ui.getAllByRole("listitem").map((li) => li.textContent), ["b"]);
  assert.equal(ui.getByRole("button", { name: "Fechados (1)" }).getAttribute("aria-pressed"), "true");
  assert.ok(ui.getByRole("button", { name: "Todos (2)" }));
});
