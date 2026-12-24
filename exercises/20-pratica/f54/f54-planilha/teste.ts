import assert from "node:assert/strict";
import test from "node:test";

import { conferir } from "./exercicio.ts";

const livre = new Set();
test("lê com ponto e vírgula, BOM e colunas em outra ordem", () => {
  assert.deepEqual(conferir("\uFEFFNome;Lugar;Email\r\n Ana Lima ; b12 ;ANA@x.dev\r\n", livre), { validas: [{ lugar: "B12", nome: "Ana Lima", email: "ana@x.dev" }], erros: [] });
});
test("aspas protegem vírgula, aspa e quebra de linha", () => {
  const { validas, erros } = conferir('lugar,nome,email\nA1,"Lima, Ana ""Nana""\nda Silva",a@x.dev\nZZ,Bia,b@x.dev', livre);
  assert.deepEqual(validas[0].nome, 'Lima, Ana "Nana"\nda Silva');
  assert.deepEqual(erros, [{ linha: 4, motivo: "lugar inválido" }]);
});
test("mostra todos os erros, com a linha do arquivo", () => {
  const csv = "lugar,nome,email\nA0,Ana,a@x.dev\n\nA1,,a@x.dev\nA2,Ana,a@x\nA3,Ana,a@x.dev\na3,Bia,b@x.dev\nC9,Caio,c@x.dev";
  const { validas, erros } = conferir(csv, new Set(["C9"]));
  assert.deepEqual(erros, [[2, "lugar inválido"], [4, "nome vazio"], [5, "email inválido"], [7, "lugar repetido na planilha"], [8, "lugar já ocupado"]].map(([linha, motivo]) => ({ linha, motivo })));
  assert.deepEqual(validas.map((v) => v.lugar), ["A3"]);
});
test("linha com erro não prende o lugar", () => { assert.deepEqual(conferir("lugar,nome,email\nA1,,a@x.dev\nA1,Bia,b@x.dev", livre).validas.length, 1); });
test("sem a coluna, avisa e para", () => {
  assert.deepEqual(conferir("lugar,email\nA1,a@x.dev", livre), { validas: [], erros: [{ linha: 1, motivo: "falta a coluna nome" }] });
  assert.deepEqual(conferir("", livre).erros, [{ linha: 1, motivo: "falta a coluna lugar" }]);
});
