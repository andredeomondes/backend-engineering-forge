import assert from "node:assert/strict";
import test from "node:test";

import { aceita } from "./exercicio.js";

test("versão exata", () => {
  assert.equal(aceita("2.3.0", "2.3.0"), true);
  assert.equal(aceita("2.3.0", "2.3.1"), false);
});

test("til aceita só correções", () => {
  assert.equal(aceita("~2.3.4", "2.3.9"), true);
  assert.equal(aceita("~2.3.4", "2.3.3"), false);
  assert.equal(aceita("~2.3.4", "2.4.0"), false);
});

test("circunflexo aceita recursos da mesma versão principal", () => {
  assert.equal(aceita("^2.3.4", "2.10.0"), true);
  assert.equal(aceita("^2.10.0", "2.9.9"), false);
  assert.equal(aceita("^2.3.4", "3.0.0"), false);
});

test("em 0.x o circunflexo não aceita versão menor nova", () => {
  assert.equal(aceita("^0.3.1", "0.3.8"), true);
  assert.equal(aceita("^0.3.1", "0.4.0"), false);
});
