import assert from "node:assert/strict";
import test from "node:test";

import { useTempDatabase } from "./test-helpers.js";

useTempDatabase();
const services = await import("./services.js");

test("XP pesa fases igualmente e ignora a Fase 12 e as trilhas paralelas", () => {
  services.markTrailNode("f00");
  const t = services.getTrail();
  assert.equal(t.sheet.phasesTotal, 26);
  assert.equal(t.sheet.xpPercent, Math.round(100 / 26));
  assert.equal(t.sheet.phasesDone, 1);
});

test("tópico marcado persiste e desmarca", () => {
  const id = services.getTrail().nodes.find((n) => n.id === "f08").items[0].id;
  assert.equal(
    services.setTrailItem(id, true).nodes.find((n) => n.id === "f08").items[0].done,
    true,
  );
  assert.equal(
    services.setTrailItem(id, false).nodes.find((n) => n.id === "f08").items[0].done,
    false,
  );
});

test("fase 1 lista unidades e nível LV1", () => {
  services.setCurrentUnit("js-09");
  const t = services.getTrail();
  assert.equal(t.nodes.find((n) => n.id === "f01").items[0].kind, "unit");
  assert.equal(t.sheet.level.id, "lv1");
  assert.equal(t.sheet.nextLevel.firstPhase, 44);
  assert.equal(t.sheet.nextLevel.id, "lv2");
  assert.equal(t.nodes.find((n) => n.id === "f01").state, "current");
});

test("fase atual 12 usa nível da primeira fase pendente", () => {
  services.setCurrentUnit("dsa-01");
  assert.equal(services.getTrail().sheet.level.id, "lv1");
});

test("status das fases no Progresso segue a Trilha (tópicos contam)", () => {
  services.setCurrentUnit("js-09");
  const f08 = services.getTrail().nodes.find((n) => n.id === "f08");
  for (const item of f08.items) services.setTrailItem(item.id, true);
  const phases = services.getDashboard().phases;
  assert.equal(phases.find((p) => p.number === 8).status, "completed");
  assert.equal(phases.find((p) => p.number === 1).status, "active");
  assert.equal(phases.find((p) => p.number === 6).status, "available");
});

test("item desconhecido é recusado", () => {
  assert.throws(() => services.setTrailItem("nao-existe", true));
  assert.throws(() => services.markTrailNode("nao-existe"));
});

test("marcar nó de unidades conclui as unidades da fase", () => {
  services.markTrailNode("f12");
  const node = services.getTrail().nodes.find((n) => n.id === "f12");
  assert.equal(node.percent, 100);
  assert.equal(node.state, "done");
});

test("setTrailItem recusa id de unidade e done não booleano", () => {
  assert.throws(() => services.setTrailItem("js-01", true));
  const id = services.getTrail().nodes.find((n) => n.id === "f06").items[0].id;
  assert.throws(() => services.setTrailItem(id, "yes"));
});

test("unidades opcionais aparecem, mas não contam no percentual da fase", () => {
  const f01 = services.getTrail().nodes.find((n) => n.id === "f01");
  const js10 = f01.items.find((item) => item.id === "js-10");
  assert.equal(js10.optional, true);
  assert.equal(f01.items.find((item) => item.id === "js-09").optional, false);
  for (const item of f01.items.filter((i) => !i.optional)) {
    if (item.unitId) services.markAllMissions(item.unitId);
    else services.setTrailItem(item.id, true); // projeto da fase (Order Workbench)
  }
  assert.equal(services.getTrail().nodes.find((n) => n.id === "f01").percent, 100);
});

test("o arquivo histórico (lv8) fica fora da trilha e do XP, mas as unidades Java seguem abertas", () => {
  const t = services.getTrail();
  const hidden = ["f02", "f04", "f05", "f32"];
  assert.deepEqual(t.nodes.filter((n) => hidden.includes(n.id)), []);
  assert.ok(!t.levels.some((level) => level.id === "lv8"));
  assert.equal(t.sheet.java.percent, 0);
  assert.ok(services.getDashboard().phases.some((p) => p.number === 2));
});
