import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import plan from "../../docs/curriculum/formation-plan.json" with { type: "json" };
import { listUnits } from "./curriculum.js";
import { loadTrailContent } from "./trail-content.js";

test("formation covers modules, units and topics without inventing prepared material", () => {
  assert.equal(plan.modules.length,67);
  assert.equal(new Set(plan.days.map((day) => day.id)).size,plan.totalDays);
  assert.equal(plan.days.filter((day) => day.cycle === "core").length,plan.coreDays);
  assert.equal(plan.days.reduce((sum,day) => sum+day.technicalMinutes,0)/60,plan.technicalHours);
  assert.equal(plan.englishMinutes,plan.totalDays*20);
  const modules = new Set(plan.modules.map((module) => module.id));
  const phases = new Set(loadTrailContent().nodes.map((node) => node.phase));
  const units = new Map(listUnits().map((unit) => [unit.id,unit]));
  for (const module of plan.modules) {
    assert.ok(phases.has(module.phase),module.id);
    assert.ok(module.topics.length >= 4,module.id);
    for (const prereq of module.prerequisites) assert.ok(modules.has(prereq),prereq);
    for (const id of module.unitIds) assert.ok(units.has(id),id);
    if (!["optional","parallel","trail"].includes(module.mode)) {
      assert.ok(module.sessionIds.length,module.id);
      const topics = new Set(plan.days.filter((day) => module.sessionIds.includes(day.id)).flatMap((day) => day.topics));
      for (const topic of module.topics) assert.ok(topics.has(topic),`${module.id}: ${topic}`);
    }
  }
  for (const day of plan.days) {
    assert.ok(day.practice.length > 30 && day.english.length > 20 && plan.notebookGuide.length > 30,day.id);
    assert.ok(day.topics.length,day.id);
    for (const id of day.unitIds) assert.ok(units.has(id),`${day.id}: ${id}`);
  }
  for (const unit of units.values()) {
    assert.ok(plan.days.some((day) => day.unitIds.includes(unit.id)) || unit.track === "dsa",unit.id);
    const snapshot=plan.inventory.find((entry) => entry.id === unit.id);
    assert.equal(snapshot?.missions,unit.exercises.length,unit.id);
  }
});

test("379 original activities retain identity and framework prerequisites are explicit", () => {
  const legacy=plan.days.filter((day) => day.legacyDay !== null);
  assert.deepEqual(legacy.map((day) => day.legacyDay),Array.from({length:379},(_,index)=>index+1));
  const old=readFileSync(new URL("../../docs/curriculum/archive/study-sessions-379.md",import.meta.url),"utf8");
  const rows=[...old.matchAll(/^\| (\d+) \| (.+?) \|/gm)];
  for (const [index,row] of rows.entries()) assert.equal(legacy[index].focus,row[2].replaceAll("`",""));
  const first=(module) => plan.days.find((day) => day.moduleIds.includes(module)).number;
  assert.ok(first("m13")<first("m14"));
  const spring=plan.days.find((day) => day.legacyDay===44).number;
  assert.ok(first("m25")<spring);
  assert.ok(first("m32")<first("m33"));
  const jenkins=plan.days.find((day) => day.legacyDay===125).number;
  assert.ok(plan.days.find((day) => day.id.startsWith("foundation-") && day.moduleIds.includes("m36")).number<jenkins);
  assert.ok(first("m38")<plan.coreDays);
});

test("SQL missions survive removal of learner TODO comments", () => {
  const unit=listUnits().find((entry)=>entry.id==="sql-01");
  assert.deepEqual(unit.exercises.map((mission)=>mission.id),["sql-ex-1","sql-ex-2","sql-ex-3","sql-ex-4"]);
});

test("módulos da trilha AI Engineer usam o modo trail e ficam nas fases novas", () => {
  const byId = new Map(plan.modules.map((module) => [module.id, module]));
  for (let number = 61; number <= 67; number += 1) {
    const module = byId.get(`m${number}`);
    assert.ok(module, `m${number}`);
    assert.equal(module.mode, "trail", module.id);
    assert.ok([8, 11, 34, 35, 36].includes(module.phase), module.id);
    assert.ok(module.topics.length >= 4, module.id);
    assert.deepEqual(module.unitIds, [], module.id);
  }
  for (const id of ["m21", "m22", "m23", "m24", "m25", "m26", "m27", "m32", "m33"]) {
    assert.equal(byId.get(id).mode, "optional", id);
  }
  assert.ok(byId.get("m38").topics.includes("AWS"));
  assert.ok(!byId.get("m38").topics.includes("GCP"));
});
