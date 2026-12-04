import assert from "node:assert/strict";
import test from "node:test";

import { directoryCompletionInput, parseForgeCommand, pathCompletion, resolveForgePath, routes } from "../forge-web/src/lib/forge-commands.ts";
import { contextActions, screenMap } from "../forge-web/src/lib/forge-help.ts";
import { closeWorkspaceTab, initialTabs, openWorkspaceTab } from "../forge-web/src/lib/workspace-tabs.ts";

test("Linux navigation preserves relative paths and option order", () => {
  assert.deepEqual(parseForgeCommand("ls -la ../ -a"), { kind: "list", path: "../", long: true, showHidden: true });
  assert.equal(resolveForgePath("/unidade/js-01/classifyValue", "../.."), "/unidade");
  assert.equal(resolveForgePath("/unidade/js-01", "./classifyValue/"), "/unidade/js-01/classifyValue");
  assert.equal(resolveForgePath("/unidade/js-01", "~/../../"), "/");
  assert.deepEqual(pathCompletion("ls -la ../cl", "/unidade/js-01/current"), {
    command: "ls -la ", prefix: "../", parent: "/unidade/js-01", search: "cl",
  });
  assert.deepEqual(pathCompletion("cd ", "/unidade/js-01"), {
    command: "cd ", prefix: "", parent: "/unidade/js-01", search: "",
  });
});

test("exercise and progress commands preserve the target", () => {
  assert.deepEqual(parseForgeCommand("test"), { kind: "run" });
  assert.deepEqual(parseForgeCommand("ide"), { kind: "edit" });
  assert.deepEqual(parseForgeCommand("check pratica"), { kind: "check", argument: "pratica" });
  assert.deepEqual(parseForgeCommand("uncheck cloud"), { kind: "uncheck", argument: "cloud" });
  assert.deepEqual(parseForgeCommand("man cd"), { kind: "man", argument: "cd" });
});

test("cd opens folder completion with or without a trailing space", () => {
  assert.equal(directoryCompletionInput("cd"), "cd ");
  assert.equal(directoryCompletionInput("CD "), "CD ");
  assert.equal(directoryCompletionInput("cd ../a"), "cd ../a");
  assert.equal(directoryCompletionInput("cdc"), undefined);
  assert.equal(directoryCompletionInput("cat"), undefined);
});

test("every terminal screen is listed on the map and has contextual help", () => {
  assert.deepEqual(Object.keys(screenMap).sort(), [...routes].sort());
  for (const section of routes) {
    assert.equal(resolveForgePath("/", `/${section}`), screenMap[section][0]);
    assert.ok(contextActions({ section }).length > 0, section);
  }
  assert.deepEqual(parseForgeCommand("map"), { kind: "cd", path: "/mapa" });
  assert.deepEqual(parseForgeCommand("help /trilha/f01"), { kind: "help", argument: "/trilha/f01" });
  assert.deepEqual(parseForgeCommand("help"), { kind: "help", argument: "" });
});

test("help describes available actions for SQL, Java practice and project milestones", () => {
  assert.ok(!contextActions({ section: "unidade", item: "sql-01", exercise: "schema" }, { sql: true }).join(" ").includes("edit"));
  assert.ok(contextActions({ section: "algoritmos", item: "1" }).includes("cd 2 abre o segundo exercício"));
  assert.ok(contextActions({ section: "algoritmos", item: "1", exercise: "2", lesson: "javascript" }, { localAlgorithm: true }).includes("test executa os casos"));
  assert.ok(!contextActions({ section: "projetos", item: "order-workbench" }).join(" ").includes("check"));
  assert.ok(contextActions({ section: "projetos", item: "ticketatlas", exercise: "express" }).join(" ").includes("check"));
});

test("returning to an open path selects its existing tab", () => {
  const unit = openWorkspaceTab(initialTabs, "/unidade/js-01");
  const exercise = openWorkspaceTab(unit, "/unidade/js-01/classifyValue");
  const parent = openWorkspaceTab(exercise, unit.tabs[1].path);
  assert.equal(parent.tabs.length, 3);
  assert.equal(parent.active, unit.active);
  assert.equal(parent.previousPath, exercise.tabs[2].path);
  assert.equal(closeWorkspaceTab(parent, parent.active).active, initialTabs.active);
});
