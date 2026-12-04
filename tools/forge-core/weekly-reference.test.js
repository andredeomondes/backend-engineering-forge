import assert from "node:assert/strict";
import test from "node:test";

import plan from "../../docs/curriculum/formation-plan.json" with { type: "json" };
import { listUnits } from "./curriculum.js";
import { dsaTopic, foundationalTopics, weeklyCompletion, weeklyReference } from "../forge-web/src/lib/weekly-reference.ts";
import { chooseStudyWeek, orderWeekUnits } from "../forge-web/src/lib/weekly-progress.ts";

test("each prepared Forge unit has one planned completion week", () => {
  const assigned = Object.values(weeklyCompletion).flat();
  const prepared = listUnits().map(({ id }) => id).sort();
  const inCurriculum = new Set(plan.modules.flatMap(({ unitIds }) => unitIds));
  assert.equal(new Set(assigned).size, assigned.length);
  assert.deepEqual([...assigned].sort(), prepared);
  assert.ok(assigned.every((id) => inCurriculum.has(id)));
  assert.deepEqual(weeklyCompletion[3].filter((id) => !id.startsWith("dsa-")), ["sql-01", "sql-02", "ts-01", "js-12", "js-09"]);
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

test("the opening week skips finished units and respects a pinned week", () => {
  const weeks = [
    { id: "first", start: 1, end: 7, unitTargets: [{ id: "js-01" }] },
    { id: "next", start: 8, end: 14, unitTargets: [{ id: "sql-01" }, { id: "sql-02" }] },
    { id: "project", start: 15, end: 21, unitTargets: [] },
  ];
  const units = [
    { id: "js-01", status: "completed", testsFailed: 1 },
    { id: "sql-01", status: "completed", testsFailed: 1 },
    { id: "sql-02", status: "available", testsFailed: 0 },
  ];
  assert.equal(chooseStudyWeek(weeks, units, 1).id, "next");
  assert.equal(chooseStudyWeek(weeks, units, 1, "first").id, "first");
  units[2].status = "completed";
  assert.equal(chooseStudyWeek(weeks, units, 1).id, "project");
  assert.equal(chooseStudyWeek(weeks, units, 15).id, "project");
});

test("the front lists failed suites, started units and new units before completed work", () => {
  const units = [
    { id: "js-09", status: "completed", testsFailed: 0 },
    { id: "ts-01", status: "available", testsFailed: 0 },
    { id: "sql-01", status: "completed", testsFailed: 1 },
    { id: "js-12", status: "available", testsFailed: 0, activeExerciseId: "parseJson" },
  ];
  assert.deepEqual(orderWeekUnits(units).map(({ id }) => id), ["sql-01", "js-12", "ts-01", "js-09"]);
});
