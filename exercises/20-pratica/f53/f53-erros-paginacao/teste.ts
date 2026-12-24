import assert from "node:assert/strict";
import test from "node:test";

import { ApiError, paginar } from "./exercicio.ts";

const dados = () => [{ id: 1, createdAt: 10 }, { id: 4, createdAt: 30 }, { id: 2, createdAt: 20 }, { id: 3, createdAt: 20 }, { id: 5, createdAt: 40 }];
const ids = (pagina: any) => pagina.items.map((x: any) => x.id);

test("percorre tudo uma vez, com desempate por id", () => {
  const vistos: number[] = [];
  let cursor: string | undefined;
  for (let i = 0; i < 10; i += 1) {
    const pagina = paginar(dados(), { limit: 2, cursor });
    vistos.push(...ids(pagina));
    if (!pagina.nextCursor) break;
    cursor = pagina.nextCursor;
  }
  assert.deepEqual(vistos, [5, 4, 3, 2, 1]);
});
test("um chamado novo no meio do caminho não repete itens", () => {
  const primeira = paginar(dados(), { limit: 2 });
  const segunda = paginar([...dados(), { id: 6, createdAt: 50 }], { limit: 2, cursor: primeira.nextCursor! });
  assert.deepEqual(ids(segunda), [3, 2]);
});
test("última página exata não promete outra", () => {
  assert.equal(paginar(dados(), { limit: 5 }).nextCursor, null);
  assert.deepEqual(paginar([]), { items: [], nextCursor: null });
});
test("limite e cursor inválidos são 400 com código", () => {
  const erro = (code: string) => (e: any) => e instanceof ApiError && e.status === 400 && e.code === code;
  for (const limit of [0, 101, 1.5]) assert.throws(() => paginar(dados(), { limit }), erro("INVALID_LIMIT"));
  for (const cursor of ["", "???", Buffer.from("{}").toString("base64url"), Buffer.from("[1]").toString("base64url")]) assert.throws(() => paginar(dados(), { cursor }), erro("INVALID_CURSOR"));
});
