import assert from "node:assert/strict";
import test from "node:test";

import { lerPedido, montarResposta } from "./exercicio.js";

test("lê método, caminho, busca e headers", () => {
  const pedido = lerPedido("GET /tickets?status=open&page=2 HTTP/1.1\r\nHost: localhost:3000\r\nAccept: application/json\r\n\r\n");
  assert.equal(pedido.method, "GET");
  assert.equal(pedido.path, "/tickets");
  assert.deepEqual(pedido.query, { status: "open", page: "2" });
  assert.equal(pedido.headers.host, "localhost:3000");
  assert.equal(pedido.body, "");
});

test("não corta o corpo que tem linha vazia dentro", () => {
  assert.equal(lerPedido("POST /tickets HTTP/1.1\r\nHost: x\r\n\r\nlinha 1\r\n\r\nlinha 2").body, "linha 1\r\n\r\nlinha 2");
});

test("conta o tamanho em bytes, não em caracteres", () => {
  const [cabeca, corpo] = montarResposta(201, { title: "Conexão" }).split("\r\n\r\n");
  assert.match(cabeca, /^HTTP\/1\.1 201 Created\r\n/);
  assert.match(cabeca, /Content-Length: 20(\r\n|$)/);
  assert.deepEqual(JSON.parse(corpo), { title: "Conexão" });
});
