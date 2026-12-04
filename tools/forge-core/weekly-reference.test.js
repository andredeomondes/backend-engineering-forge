import assert from "node:assert/strict";
import test from "node:test";

import plan from "../../docs/curriculum/formation-plan.json" with { type: "json" };
import { listUnits } from "./curriculum.js";
import { dsaTopic, foundationalTopics, weeklyCompletion, weeklyReference } from "../forge-web/src/lib/weekly-reference.ts";

test("each prepared Forge unit has one planned completion week", () => {
  const assigned = Object.values(weeklyCompletion).flat();
  const prepared = listUnits().map(({ id }) => id).sort();
  const inCurriculum = new Set(plan.modules.flatMap(({ unitIds }) => unitIds));
  assert.equal(new Set(assigned).size, assigned.length);
  assert.deepEqual([...assigned].sort(), prepared);
  assert.ok(assigned.every((id) => inCurriculum.has(id)));
  assert.deepEqual(weeklyCompletion[3].filter((id) => !id.startsWith("dsa-")), ["js-09", "js-12", "ts-01", "sql-01", "sql-02"]);
});

test("the study reference advances through six stages with all seven fronts", () => {
  const fronts = ["ai", "backend", "cloud", "dsa", "interviews", "projects", "system-design"];
  assert.equal(weeklyReference.length, 6);
  for (const [index, stage] of weeklyReference.entries()) {
    assert.deepEqual(Object.keys(stage.fronts).sort(), fronts);
    assert.ok(!index || stage.from > weeklyReference[index - 1].from);
    assert.ok(plan.days.some(({ number }) => number === stage.from));
  }
  assert.match(foundationalTopics[3]["system-design"], /PK\/FK/);
  assert.match(dsaTopic(1), /arrays/);
  assert.match(dsaTopic(37), /dinâmica/);
});
