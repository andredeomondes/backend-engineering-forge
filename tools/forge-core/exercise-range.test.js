import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { listUnits } from "./curriculum.js";
import { exerciseSnippet, getExerciseRanges, replaceExerciseSnippet } from "./exercise-range.js";
import { getExerciseSource } from "./exercise-source.js";

test("cada missão de código preparada tem seu próprio trecho", () => {
  const units = listUnits().filter((unit) => unit.missionTestable);
  for (const unit of units) {
    const source = readFileSync(unit.exercisePath, "utf8");
    const ranges = getExerciseRanges(source, unit.track);
    const exercises = unit.exercises.map(({ id }) => ({ id, range: ranges.get(id) }));
    for (const { id, range } of exercises) {
      assert.ok(range, `${unit.id}/${id}`);
      const overlapping = exercises.find((other) =>
        other.id !== id && other.range && other.range.from < range.to && range.from < other.range.to);
      assert.equal(overlapping, undefined, `${unit.id}/${id} se sobrepõe a ${overlapping?.id}`);
    }
  }
});

test("editar um exercício mantém os vizinhos e as terminações de linha", () => {
  const original = [
    "export function alpha() {", "  return 1;", "}", "",
    "export function beta() { return 2; }", "",
  ].join("\r\n");
  const draft = "export function alpha() {\n  return 3;\n}";
  assert.equal(replaceExerciseSnippet(original, "javascript", "alpha", ["alpha", "beta"], draft),
    original.replace("return 1", "return 3"));
  assert.throws(() => replaceExerciseSnippet(original, "javascript", "alpha", ["alpha", "beta"],
    draft + "\nexport const gamma = 4;"), /Mantenha o nome/);
  assert.throws(() => replaceExerciseSnippet(original, "javascript", "alpha", ["alpha", "beta"],
    "export function alpha() {"), /Mantenha o nome/);
});

test("Java exibe o método do enum sem a indentação externa", () => {
  const source = "public enum Day { MONDAY;\n    public int example() {\n        return 1;\n    }\n}\n";
  const range = getExerciseRanges(source, "java").get("example");
  assert.equal(exerciseSnippet(source, range).content, "public int example() {\n    return 1;\n}");
  assert.equal(replaceExerciseSnippet(source, "java", "example", ["example"], "public int example() {\n    return 2;\n}"),
    source.replace("return 1", "return 2"));
});

test("o contexto de análise fica fora do trecho editável da missão", () => {
  const first = getExerciseSource("js-01", "classifyValue");
  const second = getExerciseSource("js-01", "isTruthyManually");
  assert.equal(first.filename, "classifyValue.js");
  assert.match(first.content, /function classifyValue/);
  assert.doesNotMatch(first.content, /function isTruthyManually/);
  assert.notEqual(first.revision, second.revision);
  const unit = listUnits().find(({ id }) => id === "js-01");
  const source = readFileSync(unit.exercisePath, "utf8").replace(/\r\n/g, "\n");
  assert.equal(first.context.before + first.content + first.context.after, source);
  assert.equal(second.context.before + second.content + second.context.after, source);
});
