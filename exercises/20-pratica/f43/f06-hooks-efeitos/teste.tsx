import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { act, renderHook } from "@testing-library/react";

import { useTickets } from "./exercicio.tsx";

function preparar(inicial = "open") {
  const pedidos: Record<string, { resolve: (v: string[]) => void; reject: (e: Error) => void; signal: AbortSignal }> = {};
  const buscar = (status: string, signal: AbortSignal) => new Promise<string[]>((resolve, reject) => { pedidos[status] = { resolve, reject, signal }; });
  return { pedidos, hook: renderHook(({ status }) => useTickets(status, buscar), { initialProps: { status: inicial } }) };
}

test("carrega e entrega", async () => {
  const { pedidos, hook } = preparar();
  assert.deepEqual(hook.result.current, { state: "loading" });
  await act(async () => pedidos.open.resolve(["a"]));
  assert.deepEqual(hook.result.current, { state: "ready", tickets: ["a"] });
});
test("resposta antiga que chega por último é ignorada", async () => {
  const { pedidos, hook } = preparar();
  hook.rerender({ status: "closed" });
  assert.deepEqual(hook.result.current, { state: "loading" });
  assert.equal(pedidos.open.signal.aborted, true);
  await act(async () => pedidos.closed.resolve(["novo"]));
  await act(async () => pedidos.open.resolve(["velho"]));
  assert.deepEqual(hook.result.current, { state: "ready", tickets: ["novo"] });
});
test("erro real aparece; desmontar cancela", async () => {
  const { pedidos, hook } = preparar();
  await act(async () => pedidos.open.reject(new Error("rede")));
  assert.deepEqual(hook.result.current, { state: "error" });
  hook.unmount();
  assert.equal(pedidos.open.signal.aborted, true);
});
