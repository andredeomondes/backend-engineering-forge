import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { completedRoadmapDays, migrateFormationDays, formationDays, readFormationDays, formationStorageKey } from "../forge-web/src/lib/roadmap-progress.ts";
import plan from "../../docs/curriculum/formation-plan.json" with { type: "json" };

test("bridge insertion keeps completions on their original activities", () => {
  assert.deepEqual(completedRoadmapDays([1, 16, 17, 180, 365], true), [1, 16, 31, 194, 379]);
  assert.deepEqual(completedRoadmapDays([17, 31, 379]), [17, 31, 379]);
});

test("invalid saved days are ignored without coercing data", () => {
  assert.deepEqual(completedRoadmapDays(null), []);
  assert.deepEqual(completedRoadmapDays([0, 1, 1, "17", 1.5, 380]), [1]);
});

test("documented days match the full schedule and preserve browser-before-React", () => {
  const source = readFileSync(new URL("../../docs/curriculum/study-sessions.md", import.meta.url), "utf8");
  const rows = [...source.matchAll(/^\| (\d+) \| (.+?) \| (.+?) \| (.+?) \|$/gm)];
  assert.deepEqual(rows.map((row) => Number(row[1])), plan.days.map((day) => day.number));
  const migrated = (old) => plan.days.find((day) => day.legacyDay === old).number - 1;
  assert.match(rows[migrated(17)][2], /HTML/);
  assert.match(rows[migrated(22)][2], /Eventos/);
  assert.match(rows[migrated(26)][2], /Formulários/);
  assert.match(rows[migrated(31)][2], /React/);
  assert.equal(rows.reduce((hours, row) => hours + (Number(row[1]) % 7 === 0 ? 3 : 2), 0), plan.technicalHours);
});

test("both legacy keys migrate by activity; new sessions never inherit completion", () => {
  const expected = [1,17,31,379].map((old) => plan.days.find((day) => day.legacyDay === old).number);
  assert.deepEqual(migrateFormationDays([1,17,31,379]), expected);
  assert.deepEqual(migrateFormationDays([1,17,365],true), [1,31,379].map((old) => plan.days.find((day) => day.legacyDay === old).number));
  assert.ok(migrateFormationDays(Array.from({length:379},(_,i)=>i+1)).every((number) => plan.days[number-1].legacyDay !== null));
  assert.deepEqual(formationDays([0,1,1,540,541,"2",1.2]),[1,540]);
  const storage = new Map([["forge-roadmap-browser-bridge-completed",JSON.stringify([1,17,31,379])]]);
  const browserStorage={getItem:(key)=>storage.get(key) ?? null};
  assert.deepEqual(readFormationDays(browserStorage),expected);
  storage.set(formationStorageKey,"[2]");
  assert.deepEqual(readFormationDays(browserStorage),[2]);
  assert.equal(storage.get("forge-roadmap-browser-bridge-completed"),JSON.stringify([1,17,31,379]));
});
