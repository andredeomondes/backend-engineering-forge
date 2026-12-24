import assert from "node:assert/strict";
import test from "node:test";

import { Chamado } from "./exercicio.ts";

const novo = (titulo = "Sem rede"): any => (Chamado as any).abrir({ id: 7, titulo, solicitanteId: 1 });

test("percorre o ciclo e guarda os eventos em ordem", () => {
  const c = novo("  Sem rede ");
  assert.equal(c.titulo, "Sem rede");
  c.assumir(2); c.comentar(2, "Vou olhar"); c.fechar(2);
  assert.equal(c.status, "closed");
  assert.deepEqual(c.retirarEventos().map((e: any) => e.tipo), ["ChamadoAberto", "ChamadoAssumido", "ComentarioAdicionado", "ChamadoFechado"]);
  assert.deepEqual(c.retirarEventos(), []);
});
test("recusa o que a regra proíbe, sem gerar evento", () => {
  assert.throws(() => novo("   "), /1 a 80/);
  const c = novo();
  c.retirarEventos();
  assert.throws(() => c.fechar(2));
  c.assumir(2);
  assert.throws(() => c.assumir(3));
  assert.throws(() => c.fechar(3));
  assert.throws(() => c.comentar(1, " "));
  c.fechar(2);
  assert.throws(() => c.comentar(1, "tarde"));
  assert.equal(c.retirarEventos().length, 2);
});
test("ninguém altera o estado por fora", () => {
  const c = novo();
  c.comentar(1, "oi");
  c.comentarios.push({ autorId: 9, texto: "intruso" });
  assert.equal(c.comentarios.length, 1);
  assert.throws(() => { c.status = "closed"; });
  assert.equal(c.status, "open");
});
