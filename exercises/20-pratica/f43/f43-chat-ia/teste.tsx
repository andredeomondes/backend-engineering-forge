import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { act, fireEvent, render } from "@testing-library/react";

import { Chat } from "./exercicio.tsx";

const nada = () => {};
/** Um servidor controlado pelo teste: cada `manda` entrega uma parte. */
function servidor() {
  const chamadas: Array<{ texto: string; sinal: AbortSignal }> = [];
  let acorda: (parte: any) => void = nada;
  let fila: any[] = [];
  return {
    chamadas,
    perguntar(texto: string, sinal: AbortSignal): AsyncIterable<any> {
      chamadas.push({ texto, sinal });
      fila = [];
      return (async function* () {
        for (;;) {
          const parte = fila.length ? fila.shift() : await new Promise<any>((done) => { acorda = done; });
          if (parte instanceof Error) throw parte;
          yield parte;
          if (parte.tipo === "fim") return;
        }
      })();
    },
    manda: (parte: any) => act(async () => { if (acorda !== nada) { const a = acorda; acorda = nada; a(parte); } else fila.push(parte); await new Promise((done) => setTimeout(done, 5)); }),
  };
}
async function comecar(avaliar: (id: string, util: boolean) => void = nada) {
  const s = servidor();
  const ui = render(<Chat perguntar={s.perguntar} avaliar={avaliar} />);
  fireEvent.change(ui.getByLabelText("Pergunta"), { target: { value: "Qual o prazo?" } });
  await act(async () => { fireEvent.click(ui.getByRole("button", { name: "Enviar" })); });
  return { s, ui };
}

test("pergunta vazia não envia", () => {
  const s = servidor();
  const ui = render(<Chat perguntar={s.perguntar} avaliar={nada} />);
  fireEvent.click(ui.getByRole("button", { name: "Enviar" }));
  assert.equal(s.chamadas.length, 0);
});
test("o texto cresce, e as fontes aparecem no fim", async () => {
  const { s, ui } = await comecar();
  assert.match(ui.getByRole("status").textContent!, /Respondendo/);
  assert.equal(ui.queryByRole("button", { name: "Enviar" }), null);
  await s.manda({ tipo: "texto", texto: "São " });
  assert.equal(ui.getByTestId("resposta").textContent, "São ");
  await s.manda({ tipo: "texto", texto: "<b>15 dias</b>" });
  await s.manda({ tipo: "fontes", fontes: [{ titulo: "Reembolso", url: "/guias/1" }] });
  await s.manda({ tipo: "fim", id: "r1" });
  assert.equal(ui.getByTestId("resposta").textContent, "São <b>15 dias</b>");
  assert.equal(ui.getByRole("link", { name: "Reembolso" }).getAttribute("href"), "/guias/1");
  assert.equal(ui.queryByRole("status"), null);
});
test("parar cancela, mantém o texto e ignora o resto", async () => {
  const { s, ui } = await comecar();
  await s.manda({ tipo: "texto", texto: "Metade" });
  fireEvent.click(ui.getByRole("button", { name: "Parar" }));
  assert.equal(s.chamadas[0].sinal.aborted, true);
  await s.manda({ tipo: "texto", texto: " atrasada" });
  assert.equal(ui.getByTestId("resposta").textContent, "Metade");
  assert.ok(ui.getByText("Resposta interrompida"));
  assert.equal(ui.queryByRole("alert"), null);
});
test("erro mantém o texto e refaz a mesma pergunta", async () => {
  const { s, ui } = await comecar();
  await s.manda({ tipo: "texto", texto: "Metade" });
  await s.manda(new Error("rede"));
  assert.match(ui.getByRole("alert").textContent!, /parou no meio/);
  assert.equal(ui.getByTestId("resposta").textContent, "Metade");
  await act(async () => { fireEvent.click(ui.getByRole("button", { name: "Tentar de novo" })); });
  assert.deepEqual(s.chamadas.map((c) => c.texto), ["Qual o prazo?", "Qual o prazo?"]);
  assert.equal(ui.getByTestId("resposta").textContent, "");
});
test("sem fonte avisa, e o voto vale uma vez", async () => {
  const votos: unknown[] = [];
  const { s, ui } = await comecar((id, util) => { votos.push([id, util]); });
  await s.manda({ tipo: "texto", texto: "Acho que sim" });
  await s.manda({ tipo: "fim", id: "r2" });
  assert.ok(ui.getByText("Resposta sem fonte"));
  fireEvent.click(ui.getByRole("button", { name: "Não ajudou" }));
  assert.deepEqual(votos, [["r2", false]]);
  assert.ok(ui.getByText("Obrigado pelo retorno"));
  assert.equal(ui.queryByRole("button", { name: "Ajudou" }), null);
});
