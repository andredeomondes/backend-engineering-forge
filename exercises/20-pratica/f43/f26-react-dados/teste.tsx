import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";

import { useTickets, useCloseTicket } from "./exercicio.tsx";

function montar(api: any) {
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity }, mutations: { gcTime: Infinity } } });
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  return renderHook(() => ({ abertos: useTickets(api, "open"), fechados: useTickets(api, "closed"), fechar: useCloseTicket(api) }), { wrapper });
}
const ticket = (id: number, status: string) => ({ id, title: `Chamado ${id}`, status });

test("fechar um chamado atualiza as duas listas", async () => {
  const dados = [ticket(1, "open"), ticket(2, "closed")];
  const { result } = montar({ list: async (s: string) => dados.filter((x) => x.status === s).map((x) => ({ ...x })), close: async (id: number) => { dados.find((x) => x.id === id)!.status = "closed"; } });
  await waitFor(() => assert.deepEqual([result.current.abertos.data?.length, result.current.fechados.data?.length], [1, 1]));
  await act(async () => { await result.current.fechar.mutateAsync(1); });
  await waitFor(() => assert.deepEqual([result.current.abertos.data?.length, result.current.fechados.data?.length], [0, 2]));
});
test("resposta fora do contrato vira erro, não tela quebrada", async () => {
  let vezes = 0;
  const { result } = montar({ list: async (s: string) => { if (s === "open") { vezes += 1; return [ticket(1, "aberto")]; } return []; }, close: async () => {} });
  await waitFor(() => assert.equal(result.current.abertos.isError, true));
  assert.equal(result.current.abertos.data, undefined);
  assert.equal(vezes, 1);
});
