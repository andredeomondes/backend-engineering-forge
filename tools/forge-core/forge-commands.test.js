import assert from "node:assert/strict";
import test from "node:test";

import { directoryCompletionInput, parseForgeCommand, pathCompletion, resolveForgePath } from "../forge-web/src/lib/forge-commands.ts";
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

test("returning to an open path selects its existing tab", () => {
  const unit = openWorkspaceTab(initialTabs, "/unidade/js-01");
  const exercise = openWorkspaceTab(unit, "/unidade/js-01/classifyValue");
  const parent = openWorkspaceTab(exercise, unit.tabs[1].path);
  assert.equal(parent.tabs.length, 3);
  assert.equal(parent.active, unit.active);
  assert.equal(parent.previousPath, exercise.tabs[2].path);
  assert.equal(closeWorkspaceTab(parent, parent.active).active, initialTabs.active);
});
