import assert from "node:assert/strict";
import test from "node:test";

import { chaveDoArquivo, tipoReal, conexoes } from "./exercicio.js";

test("a chave não carrega nada do usuário", () => {
  assert.equal(chaveDoArquivo({ dono: "u-1", nome: "../../Nota Fiscal.PDF", id: "abc-9" }), "uploads/u-1/abc-9.pdf");
  for (const nome of ["virus.exe", "sem-extensao", "a.pdf.html", "a.pdf/"]) assert.throws(() => chaveDoArquivo({ dono: "u", nome, id: "a" }), /tipo/i);
  assert.throws(() => chaveDoArquivo({ dono: "../x", nome: "a.pdf", id: "a" }), /inválid/);
});
test("confere o conteúdo, e não o nome", () => {
  assert.equal(tipoReal(Buffer.from("%PDF-1.7 ...")), "pdf");
  assert.equal(tipoReal(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0])), "png");
  assert.equal(tipoReal(Buffer.from([0xff, 0xd8, 0xff, 0xe0])), "jpg");
  for (const ruim of ["<html>", "", "%PD"]) assert.equal(tipoReal(Buffer.from(ruim)), null);
});
test("o pool considera as tarefas a mais do deploy", () => {
  assert.equal(conexoes({ limite: 100, reservadas: 10, tarefas: 3, picoDeDeploy: 2 }), 15);
  assert.equal(conexoes({ limite: 100, reservadas: 0, tarefas: 3, picoDeDeploy: 1.5 }), 20);
  assert.throws(() => conexoes({ limite: 10, reservadas: 5, tarefas: 10, picoDeDeploy: 2 }), /aguenta/);
});
