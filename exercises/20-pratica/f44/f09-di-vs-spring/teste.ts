import assert from "node:assert/strict";
import test from "node:test";

import { Container } from "./exercicio.ts";

test("monta um objeto com as dependências dele", () => {
  const c: any = new Container();
  c.registrar("banco", () => ({ nome: "postgres" }));
  c.registrar("servico", (x: any) => ({ banco: x.resolver("banco") }));
  assert.equal(c.resolver("servico").banco.nome, "postgres");
});

test("único reaproveita, novo cria outro", () => {
  const c: any = new Container();
  c.registrar("a", () => ({}));
  c.registrar("b", () => ({}), { escopo: "novo" });
  assert.equal(c.resolver("a"), c.resolver("a"));
  assert.notEqual(c.resolver("b"), c.resolver("b"));
});

test("registrar de novo substitui, como num teste", () => {
  const c: any = new Container();
  c.registrar("banco", () => "real");
  assert.equal(c.resolver("banco"), "real");
  c.registrar("banco", () => "falso");
  assert.equal(c.resolver("banco"), "falso");
});

test("explica o que falta e onde está o ciclo", () => {
  const c: any = new Container();
  c.registrar("a", (x: any) => x.resolver("b"));
  c.registrar("b", (x: any) => x.resolver("a"));
  assert.throws(() => c.resolver("fila"), /fila/);
  assert.throws(() => c.resolver("a"), /a -> b -> a/);
  c.registrar("b", () => 1);
  assert.equal(c.resolver("a"), 1, "um erro anterior não pode deixar sujeira");
});
