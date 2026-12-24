import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { act, fireEvent, render } from "@testing-library/react";

import { useSession, SessionProvider, Protected } from "./exercicio.tsx";

Object.defineProperty(globalThis, "location", { value: { pathname: "/tickets/7", search: "?aba=notas" }, configurable: true });
const Sair = () => { const { logout } = useSession(); return <button onClick={() => void logout()}>Sair</button>; };
const abrirTela = (me: () => Promise<any>, logout = async () => {}) => render(
  <SessionProvider api={{ me, logout }}><Sair /><Protected role="agent"><p>Painel secreto</p></Protected></SessionProvider>);

test("não mostra nada antes de verificar", async () => {
  let soltar!: (u: any) => void;
  const ui = abrirTela(() => new Promise((ok) => { soltar = ok; }));
  assert.ok(ui.getByText("Verificando sessão…"));
  assert.equal(ui.queryByText("Painel secreto"), null);
  await act(async () => soltar({ name: "Bia", role: "agent" }));
  assert.ok(ui.getByText("Painel secreto"));
});
test("sem sessão, leva ao login e lembra o caminho", async () => {
  const ui = abrirTela(async () => { throw new Error("401"); });
  assert.equal((await ui.findByRole("link", { name: "Entrar" })).getAttribute("href"), "/login?next=%2Ftickets%2F7%3Faba%3Dnotas");
});
test("papel errado não vê o conteúdo", async () => {
  const ui = abrirTela(async () => ({ name: "Ana", role: "requester" }));
  assert.match((await ui.findByRole("alert")).textContent!, /não tem acesso/);
  assert.equal(ui.queryByText("Painel secreto"), null);
});
test("sair funciona mesmo se o servidor falhar", async () => {
  const ui = abrirTela(async () => ({ name: "Bia", role: "agent" }), async () => { throw new Error("fora"); });
  await ui.findByText("Painel secreto");
  await act(async () => { fireEvent.click(ui.getByText("Sair")); });
  assert.equal(ui.queryByText("Painel secreto"), null);
});
