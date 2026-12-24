import assert from "node:assert/strict";
import test from "node:test";

import { useTempDatabase } from "./test-helpers.js";
import { buildExplorer } from "../forge-web/src/lib/ide-explorer.ts";
import { paletteCommands, systemBar } from "../forge-web/src/lib/ide-status.ts";
import { homeMenu } from "../forge-web/src/lib/home-menu.ts";
import { readFileSync } from "node:fs";

useTempDatabase();
const { getTrail } = await import("./services.js");

const flatten = (nodes) =>
  nodes.flatMap((node) => [node, ...flatten(node.children ?? [])]);

test("o explorador segue JavaScript, depois TypeScript e só então o TicketAtlas", () => {
  const items = flatten(buildExplorer(getTrail())).filter(({ kind }) => kind === "item");
  const at = (unitId) => items.findIndex((item) => item.unitId === unitId);
  assert.match(items[0].unitId, /^js-/);
  assert.ok(at("js-12") < at("ts-01"));
  assert.ok(at("ts-01") < at("ts-09"));
  const current = items.find(({ state }) => state === "current");
  assert.match(current.unitId, /^js-/);
});

test("a barra lateral mostra só os quatro blocos, a plate.ia e a DSA", () => {
  const trail = getTrail();
  const roots = buildExplorer(trail);
  assert.deepEqual(roots.map(({ id }) => id), ["lv1", "lv2", "lv3", "lv4", "plateia", "dsa"]);
  const paused = trail.levels.filter((level) => level.parallel).flatMap((level) => level.phases);
  const nodes = flatten(roots).filter(({ kind }) => kind === "node").map(({ id }) => id);
  for (const phase of paused) assert.ok(!nodes.includes(trail.nodes.find((node) => node.phase === phase).id));
  assert.equal(roots.at(-1).count, `0/${trail.sheet.dsa.essentials.total}`);
});

test("a fase mostra os próximos quatro; feitos e restantes ficam dobrados, sem sumir", () => {
  const trail = structuredClone(getTrail());
  const phase = trail.nodes.find((node) => node.id === "f01");
  phase.items.slice(0, 5).forEach((item) => { item.done = true; });
  const node = flatten(buildExplorer(trail)).find(({ id }) => id === "f01");
  assert.equal(node.children[0].label, "5 concluídos");
  assert.equal(node.children[0].children.length, 5);
  assert.equal(node.children.length, 6);
  assert.match(node.children.at(-1).label, /^Mais \d+$/);
  assert.equal(flatten([node]).filter(({ kind }) => kind === "item").length, phase.items.length);
  assert.ok(flatten([node]).every(({ label }) => !label.startsWith("Unidade ")));
});

test("os 40 problemas essenciais existem no calendário, 4 por padrão e sem repetir", async () => {
  const { essentialDays, essentialPatterns, essentialProgress } = await import("./algorithm-essentials.js");
  const { algorithmCalendar } = await import("./algorithm-calendar.js");
  const { algorithmPractices } = await import("./algorithms.js");
  assert.equal(essentialDays.length, 40);
  assert.ok(essentialPatterns.every(({ days }) => days.length === 4));
  const ids = essentialDays.map((day) => algorithmCalendar.find((entry) => entry.day === day).practiceId);
  assert.equal(new Set(ids).size, 40);
  assert.ok(ids.every((id) => algorithmPractices.some((practice) => practice.id === id)));
  assert.deepEqual(essentialProgress([1, 2]), { done: 1, total: 40, nextDay: 3 });
  assert.equal(essentialProgress(essentialDays).nextDay, null);
});

test("only the first pending item of the first pending level is current", () => {
  const trail = getTrail();
  // A DSA paralela tem o próprio item atual; aqui vale só a trilha principal.
  const items = flatten(buildExplorer(trail).filter(({ id }) => id !== "dsa")).filter(({ kind }) => kind === "item");
  const current = items.filter(({ state }) => state === "current");
  assert.equal(current.length, 1);
  const firstPending = trail.levels
    .flatMap((level) => level.phases)
    .map((phase) =>
      trail.nodes.find((node) => node.kind === "phase" && node.phase === phase),
    )
    .flatMap((node) => node?.items ?? [])
    .find((item) => !item.done && !item.optional);
  assert.equal(
    current[0].id,
    `${trail.nodes.find((node) => node.items.includes(firstPending)).id}/${firstPending.id}`,
  );
});

test("items of completed units are marked done", () => {
  const trail = structuredClone(getTrail());
  for (const node of trail.nodes)
    for (const item of node.items) if (item.unitId === "js-09") item.done = true;
  const items = flatten(buildExplorer(trail)).filter(({ unitId }) => unitId === "js-09");
  assert.ok(items.length > 0);
  assert.ok(items.every(({ state }) => state === "done"));
});

test("system bar shows ForgeOS, DSA progress, focus timer and clock", () => {
  const bar = systemBar({
    levelName: "Fundamentos",
    percent: 42,
    dsaToday: 1,
    focusSeconds: 2292,
    now: new Date("2026-12-07T09:05:00"),
  });
  assert.match(bar.left, /ForgeOS/);
  assert.match(bar.left, /Fundamentos/);
  assert.match(bar.right, /DSA 1\/2/);
  assert.match(bar.right, /38:12/);
  assert.match(bar.right, /09:05/);
});

test("palette offers the main places and labels the roteiro as legacy", () => {
  const commands = paletteCommands();
  const paths = commands.map(({ path }) => path);
  for (const path of ["/competencias", "/semana", "/roteiro", "/algoritmos"])
    assert.ok(paths.includes(path), path);
  assert.match(commands.find(({ path }) => path === "/roteiro").label, /legado/);
  assert.ok(commands.every(({ label }) => !label.includes("540")));
});

test("home menu drops the 540 sessions and lists Java and Spring only under OPCIONAIS", () => {
  const source = readFileSync(
    new URL("../forge-web/src/lib/content-series.ts", import.meta.url),
    "utf8",
  );
  for (const id of ["java", "spring"])
    assert.match(source, new RegExp(`[{] id: "${id}", title: "[^"]+", optional: true`));
  const menu = homeMenu([
    { id: "javascript", title: "JavaScript" },
    { id: "java", title: "Java", optional: true },
    { id: "spring", title: "Spring", optional: true },
    { id: "ia", title: "IA" },
  ]);
  assert.ok(menu.every((line) => !line.includes("540 sessões")));
  const optionalAt = menu.findIndex((line) => line.includes("OPCIONAIS"));
  assert.ok(optionalAt > 0);
  menu.forEach((line, index) => {
    if (/\/conteudo\/(java|spring)\b/.test(line)) assert.ok(index > optionalAt, line);
  });
  assert.ok(menu.slice(optionalAt).some((line) => line.includes("/conteudo/java")));
  assert.ok(menu.slice(optionalAt).some((line) => line.includes("/conteudo/spring")));
});

test("running tests from the terminal keeps the terminal open", async () => {
  const { panelAfterRun } = await import("../forge-web/src/lib/ide-status.ts");
  assert.equal(panelAfterRun("terminal"), "terminal");
  assert.equal(panelAfterRun("dsa"), "testes");
  assert.equal(panelAfterRun("testes"), "testes");
});

test("DSA day key uses the local calendar date, not UTC", async () => {
  const { localDay } = await import("../forge-web/src/lib/ide-status.ts");
  assert.equal(localDay(new Date(2026, 11, 7, 23, 30)), "2026-12-07");
  assert.equal(localDay(new Date(2026, 0, 1, 0, 5)), "2026-01-01");
  const app = readFileSync(new URL("../forge-web/src/App.tsx", import.meta.url), "utf8");
  const boot = readFileSync(new URL("../forge-web/src/components/ide/BootScreen.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(app + boot, /toISOString\(\)\.slice\(0, 10\)/);
});

test("DSA workbench in the bottom panel remounts when the practice changes", () => {
  const app = readFileSync(new URL("../forge-web/src/App.tsx", import.meta.url), "utf8");
  assert.match(app, /<AlgorithmWorkbench\s+key=\{dsaPractice\.id\}/);
});

test("system bar shows the next step and OS menus include Terminal", async () => {
  const { osMenus } = await import("../forge-web/src/lib/ide-status.ts");
  const bar = systemBar({
    levelName: "Fundamentos", percent: 10, dsaToday: 0, focusSeconds: 0,
    now: new Date(2026, 11, 7, 9, 0), next: "Terminal e processos",
  });
  assert.match(bar.left, /→ Terminal e processos/);
  assert.deepEqual(osMenus().map(({ label }) => label), ["Trilha", "Exercícios", "DSA", "Terminal"]);
});
