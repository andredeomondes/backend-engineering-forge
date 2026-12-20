import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { useTempDatabase } from "./test-helpers.js";
import {
  buildState,
  emptyState,
  isSyncedClientKey,
  mergeClientState,
  mergeStates,
  parseState,
  sameState,
  serializeState,
  toImportData,
} from "./sync-state.js";

useTempDatabase();
const services = await import("./services.js");
const db = await import("./database.js");

const DRIVER = path.join(path.dirname(fileURLToPath(import.meta.url)), "sync-merge-driver.js");

function stateWith(changes) {
  const state = emptyState();
  for (const [name, rows] of Object.entries(changes.data ?? {})) state.data[name] = rows;
  return buildState({ currentUnit: changes.currentUnit ?? "js-01", ...state.data }, changes.clientState ?? {});
}

const check = (itemId, checkedAt = "2026-12-01 10:00:00") => ({ itemId, checkedAt });

test("estado do banco vai e volta sem perder dados nem levar IDs locais", () => {
  services.setTrailItem("f04-transacional", true);
  db.createStudySession({ date: "2026-12-20", minutes: 30, summary: "Rebase e merge", unitId: "js-01" });
  const before = buildState(services.exportData(), { "forge-hero": "mago" });
  assert.ok(before.data.sessions.every((row) => !("id" in row)));

  services.setTrailItem("f04-transacional", false);
  services.importData(toImportData(before), { keepTestRuns: true });

  const after = buildState(services.exportData(), { "forge-hero": "mago" });
  assert.ok(sameState(before, after));
  assert.ok(after.data.topicChecks.some((row) => row.itemId === "f04-transacional"));
});

test("texto citado dos livros nunca vai para o arquivo, mas é mantido no banco local", () => {
  const highlight = { book: "livro", chapter: 1, lang: "en", start: 5, end: 12, color: "amarelo", note: "minha nota", createdAt: "2026-12-01 10:00:00" };
  const state = buildState({ currentUnit: "js-01", bookHighlights: [{ id: 9, quote: "trecho protegido", ...highlight }] });
  assert.ok(!serializeState(state).includes("trecho protegido"));
  assert.ok(serializeState(state).includes("minha nota"));

  const imported = toImportData(state, [{ ...highlight, quote: "trecho protegido" }]);
  assert.equal(imported.bookHighlights[0].quote, "trecho protegido");
  assert.equal(toImportData(state, []).bookHighlights[0].quote, "");
});

test("serialização: um registro por linha e leitura de volta idêntica", () => {
  const state = stateWith({ data: { topicChecks: [check("b"), check("a")] }, clientState: { "forge-hero": "x" } });
  const text = serializeState(state);
  assert.ok(text.indexOf('"itemId":"a"') < text.indexOf('"itemId":"b"'));
  assert.ok(text.split("\n").some((line) => line.trim().startsWith('{"checkedAt"')));
  assert.ok(sameState(parseState(text), state));
  assert.equal(parseState(""), null);
  assert.throws(() => parseState('{"format":"outro"}'));
});

test("primeira sincronização (sem base) une os dois computadores", () => {
  const ours = stateWith({ data: { topicChecks: [check("a")] } });
  const theirs = stateWith({ data: { topicChecks: [check("b")] } });
  const merged = mergeStates(null, ours, theirs);
  assert.deepEqual(merged.data.topicChecks.map((row) => row.itemId), ["a", "b"]);
});

test("remoção de um lado é respeitada quando o outro não mexeu", () => {
  const base = stateWith({ data: { topicChecks: [check("a"), check("b")] } });
  const ours = stateWith({ data: { topicChecks: [check("a"), check("b"), check("c")] } });
  const theirs = stateWith({ data: { topicChecks: [check("a")] } });
  const merged = mergeStates(base, ours, theirs);
  assert.deepEqual(merged.data.topicChecks.map((row) => row.itemId), ["a", "c"]);
});

test("os dois lados editaram: vence a data mais recente; edição vence remoção", () => {
  const note = (summary, updatedAt) => ({ itemId: "f01", summary, mindmap: "", updatedAt });
  const base = stateWith({ data: { studyNotes: [note("v1", "2026-12-01 10:00:00")] } });
  const ours = stateWith({ data: { studyNotes: [note("local", "2026-12-02 10:00:00")] } });
  const theirs = stateWith({ data: { studyNotes: [note("remoto", "2026-12-03 10:00:00")] } });
  assert.equal(mergeStates(base, ours, theirs).data.studyNotes[0].summary, "remoto");
  assert.equal(mergeStates(base, theirs, ours).data.studyNotes[0].summary, "remoto");

  const removed = stateWith({ data: { studyNotes: [] } });
  assert.equal(mergeStates(base, removed, ours).data.studyNotes[0].summary, "local");
});

test("localStorage: chaves do aparelho ficam fora e a mescla é por chave", () => {
  assert.equal(isSyncedClientKey("forge-weekly-mission-evidence-v1"), true);
  assert.equal(isSyncedClientKey("forge-sound-volume"), false);
  assert.equal(isSyncedClientKey("forge-pomodoro"), false);
  assert.equal(isSyncedClientKey("outra-app"), false);

  const merged = mergeClientState(
    { "forge-a": "1", "forge-b": "1" },
    { "forge-a": "2", "forge-b": "1", "forge-sound-volume": "9" },
    { "forge-a": "1", "forge-c": "3" },
  );
  assert.deepEqual(merged, { "forge-a": "2", "forge-c": "3" });
});

test("merge driver do Git mescla edições simultâneas sem conflito", () => {
  const repo = mkdtempSync(path.join(os.tmpdir(), "forge-sync-git-"));
  const git = (...args) => execFileSync("git", args, { cwd: repo, encoding: "utf8", stdio: "pipe" });
  const file = path.join(repo, "forge-state.json");
  git("init", "--quiet", "-b", "main");
  git("config", "user.email", "teste@example.com");
  git("config", "user.name", "Teste");
  git("config", "merge.forge-state.driver", `"${process.execPath}" "${DRIVER}" %O %A %B`);
  writeFileSync(path.join(repo, ".gitattributes"), "forge-state.json merge=forge-state\n");
  writeFileSync(file, serializeState(stateWith({ data: { topicChecks: [check("a")] } })));
  git("add", ".");
  git("commit", "--quiet", "-m", "base");

  git("checkout", "--quiet", "-b", "outro");
  writeFileSync(file, serializeState(stateWith({ data: { topicChecks: [check("a"), check("z")] } })));
  git("commit", "--quiet", "-am", "outro computador");

  git("checkout", "--quiet", "main");
  writeFileSync(file, serializeState(stateWith({ data: { topicChecks: [check("b")] } })));
  git("commit", "--quiet", "-am", "este computador");

  git("merge", "--quiet", "--no-edit", "outro");
  const merged = parseState(readFileSync(file, "utf8"));
  assert.deepEqual(merged.data.topicChecks.map((row) => row.itemId), ["b", "z"]);
});
