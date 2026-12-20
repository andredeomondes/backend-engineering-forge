// Sincronização entre computadores pelo próprio repositório Git.
//
// Ciclo: banco local ⇄ progress/forge-state.json (mescla em três vias com a
// última base sincronizada) → commit só do estado e dos exercícios salvos pelo
// app → rebase sobre o upstream → push. O merge driver do .gitattributes
// mescla o arquivo de estado quando as duas máquinas mudaram ao mesmo tempo.
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

import { getDatabase, getSetting, setSetting } from "./database.js";
import { FORGE_DATA_DIR, WORKSPACE_ROOT } from "./paths.js";
import { exportData, importData } from "./services.js";
import {
  buildState,
  mergeClientState,
  mergeStates,
  parseState,
  sameState,
  serializeState,
  toImportData,
} from "./sync-state.js";

const execFileAsync = promisify(execFile);

export const STATE_RELATIVE = "progress/forge-state.json";
const STATE_PATH = path.join(WORKSPACE_ROOT, STATE_RELATIVE);
const BASE_PATH = path.join(FORGE_DATA_DIR, "sync-base.json");
const LOCK_PATH = path.join(FORGE_DATA_DIR, "sync.lock");
const DRIVER_PATH = path.join(WORKSPACE_ROOT, "tools", "forge-core", "sync-merge-driver.js");
const COMMIT_PREFIX = "sync: ";
const DEBOUNCE_MS = 4_000;
const INTERVAL_MS = 60_000;
const FIRST_SYNC_WAIT_MS = 8_000;
const CLIENT_STATE_KEY = "client_state";
const PENDING_FILES_KEY = "sync_pending_files";

const status = {
  state: "starting",
  message: "",
  lastSyncAt: null,
  /** Sobe quando dados vindos de outro computador entram neste banco. */
  revision: 0,
};

class SyncError extends Error {
  constructor(state, message) {
    super(message);
    this.state = state;
  }
}

async function git(args) {
  const { stdout } = await execFileAsync("git", args, {
    cwd: WORKSPACE_ROOT,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GIT_EDITOR: "true", GIT_MERGE_AUTOEDIT: "no" },
    maxBuffer: 64 * 1024 * 1024,
    timeout: 120_000,
    windowsHide: true,
  });
  return stdout.trim();
}

async function gitSucceeds(args) {
  try {
    await git(args);
    return true;
  } catch {
    return false;
  }
}

function gitMessage(error) {
  return String(error?.stderr || error?.message || error).trim().split("\n").slice(-3).join(" ");
}

const isNetworkFailure = (message) =>
  /could not resolve host|unable to access|connection|timed out|network|SSL|Failed to connect/i.test(message);

// ---------------------------------------------------------------- estado local

function readClientState() {
  try {
    return JSON.parse(getSetting(CLIENT_STATE_KEY, "{}")) ?? {};
  } catch {
    return {};
  }
}

function readLocalState() {
  return buildState(exportData(), readClientState());
}

function readStateFile(file) {
  try {
    return readFileSync(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

function localHighlights() {
  return getDatabase()
    .prepare(
      "SELECT book, chapter, lang, quote, start_offset AS start, end_offset AS end, created_at AS createdAt FROM book_highlights",
    )
    .all();
}

function applyToDatabase(state) {
  importData(toImportData(state, localHighlights()), { keepTestRuns: true });
  setSetting(CLIENT_STATE_KEY, JSON.stringify(state.clientState));
}

/**
 * Banco ⇄ arquivo. Devolve true quando o banco recebeu dados do arquivo
 * (de outro computador). Sempre termina com banco, arquivo e base iguais.
 */
export function reconcile() {
  const local = readLocalState();
  const fileText = readStateFile(STATE_PATH);
  const merged = mergeStates(parseState(readStateFile(BASE_PATH)), local, parseState(fileText));

  let imported = false;
  let result = local;
  if (!sameState(merged, local)) {
    applyToDatabase(merged);
    // O banco normaliza alguns campos: o arquivo passa a refletir o que ficou nele.
    result = readLocalState();
    imported = true;
  }

  const text = serializeState(result);
  if (fileText !== text) {
    mkdirSync(path.dirname(STATE_PATH), { recursive: true });
    writeFileSync(STATE_PATH, text);
  }
  mkdirSync(FORGE_DATA_DIR, { recursive: true });
  writeFileSync(BASE_PATH, text);
  if (imported) status.revision += 1;
  return imported;
}

// ---------------------------------------------------------------- git

async function prepareRepository() {
  let root;
  try {
    root = await git(["rev-parse", "--show-toplevel"]);
  } catch {
    throw new SyncError("disabled", "Esta pasta não é um repositório Git.");
  }
  if (realpathSync(root) !== realpathSync(WORKSPACE_ROOT)) {
    throw new SyncError("disabled", "O Forge não está na raiz do repositório Git.");
  }
  if (!(await gitSucceeds(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]))) {
    throw new SyncError("disabled", "A branch atual não acompanha uma branch remota (git push -u).");
  }
  // O caminho do Node muda entre computadores: grava a configuração local a cada início.
  const quote = (value) => `"${value.replaceAll("\\", "/")}"`;
  await git(["config", "merge.forge-state.name", "Estado do Forge"]);
  await git(["config", "merge.forge-state.driver", `${quote(process.execPath)} ${quote(DRIVER_PATH)} %O %A %B`]);
}

async function operationInProgress() {
  for (const name of ["rebase-merge", "rebase-apply", "MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD"]) {
    const gitPath = await git(["rev-parse", "--git-path", name]);
    if (existsSync(path.resolve(WORKSPACE_ROOT, gitPath))) return true;
  }
  return false;
}

function pendingFiles() {
  try {
    const files = JSON.parse(getSetting(PENDING_FILES_KEY, "[]"));
    return Array.isArray(files) ? files : [];
  } catch {
    return [];
  }
}

/** Arquivos do repositório gravados pelo app (código dos exercícios) entram no próximo commit de sincronização. */
export function trackUserFile(file) {
  const relative = path.relative(WORKSPACE_ROOT, file).replaceAll("\\", "/");
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) return;
  const files = pendingFiles();
  if (!files.includes(relative)) setSetting(PENDING_FILES_KEY, JSON.stringify([...files, relative]));
}

async function commitLocalChanges() {
  const exercises = pendingFiles().filter((file) => existsSync(path.join(WORKSPACE_ROOT, file)));
  const paths = [STATE_RELATIVE, ...exercises];
  const changed = await git(["status", "--porcelain", "--", ...paths]);
  if (changed) {
    const touched = changed.split("\n").length;
    const subject = exercises.length > 0 && touched > 1 ? "progresso e exercícios do Forge" : "progresso do Forge";
    await git(["add", "--", ...paths]);
    // --only: entra só o que é do app, nunca mudanças suas que estejam no índice.
    await git(["commit", "--quiet", "--only", "-m", `${COMMIT_PREFIX}${subject}`, "--", ...paths]);
  }
  setSetting(PENDING_FILES_KEY, "[]");
}

const count = async (range) => Number(await git(["rev-list", "--count", range]));

async function fetchUpstream() {
  try {
    await git(["fetch", "--quiet"]);
  } catch (error) {
    const message = gitMessage(error);
    throw new SyncError(
      isNetworkFailure(message) ? "offline" : "error",
      isNetworkFailure(message) ? "Sem conexão com o GitHub. O progresso fica salvo e sobe depois." : message,
    );
  }
}

async function rebaseOnUpstream() {
  if ((await count("HEAD..@{u}")) === 0) return false;
  try {
    await git(["rebase", "--autostash", "@{u}"]);
  } catch (error) {
    await gitSucceeds(["rebase", "--abort"]);
    throw new SyncError(
      "conflict",
      `Conflito ao trazer as mudanças do outro computador fora do estado do Forge. Resolva com git pull. ${gitMessage(error)}`,
    );
  }
  return true;
}

/** Envia só quando tudo o que falta subir é commit de sincronização. */
async function pushIfOnlySyncCommits() {
  const subjects = (await git(["log", "--format=%s", "@{u}..HEAD"])).split("\n").filter(Boolean);
  if (subjects.length === 0) return "sent";
  if (subjects.some((subject) => !subject.startsWith(COMMIT_PREFIX))) return "waiting";
  try {
    await git(["push", "--quiet"]);
    return "sent";
  } catch (error) {
    const message = gitMessage(error);
    if (/rejected|non-fast-forward|fetch first/i.test(message)) return "retry";
    throw new SyncError(isNetworkFailure(message) ? "offline" : "error", message);
  }
}

async function syncWithRemote() {
  await prepareRepository();
  if (await operationInProgress()) {
    throw new SyncError("pending", "Há um rebase ou merge em andamento no repositório. A sincronização espera ele terminar.");
  }
  reconcile();
  await commitLocalChanges();

  for (let attempt = 0; attempt < 3; attempt += 1) {
    await fetchUpstream();
    if (await rebaseOnUpstream()) {
      reconcile();
      await commitLocalChanges();
    }
    const pushed = await pushIfOnlySyncCommits();
    if (pushed === "sent") return { state: "synced", message: "" };
    if (pushed === "waiting") {
      return {
        state: "pending",
        message: "Há commits seus ainda não enviados. O progresso sobe junto no seu próximo git push.",
      };
    }
  }
  throw new SyncError("error", "O GitHub recusou o envio três vezes seguidas. Tente de novo em instantes.");
}

// ---------------------------------------------------------------- trava entre processos

function processAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
}

function acquireLock(retry = true) {
  mkdirSync(FORGE_DATA_DIR, { recursive: true });
  try {
    writeFileSync(LOCK_PATH, JSON.stringify({ pid: process.pid, at: Date.now() }), { flag: "wx" });
    return true;
  } catch {
    let stale = true;
    try {
      const { pid, at } = JSON.parse(readFileSync(LOCK_PATH, "utf8"));
      stale = !processAlive(pid) || Date.now() - at > 10 * 60_000;
    } catch {
      // Trava ilegível: trata como abandonada.
    }
    if (stale && retry) {
      rmSync(LOCK_PATH, { force: true });
      return acquireLock(false);
    }
    return false;
  }
}

function releaseLock() {
  try {
    if (JSON.parse(readFileSync(LOCK_PATH, "utf8")).pid === process.pid) rmSync(LOCK_PATH, { force: true });
  } catch {
    // Já liberada.
  }
}

// ---------------------------------------------------------------- agenda

let enabled = false;
let debounce = null;
let running = null;
let runAgain = false;

async function runSync() {
  if (!acquireLock()) return; // Outro processo do Forge (web ou desktop) está sincronizando.
  status.state = "syncing";
  try {
    const result = await syncWithRemote();
    Object.assign(status, result, { lastSyncAt: new Date().toISOString() });
  } catch (error) {
    if (error instanceof SyncError) {
      status.state = error.state;
      status.message = error.message;
    } else {
      status.state = "error";
      status.message = error?.message || String(error);
      console.error("[sync]", error);
    }
    // Mesmo sem Git, banco e arquivo de estado continuam alinhados.
    if (status.state === "disabled" || status.state === "offline") {
      try {
        reconcile();
      } catch (reconcileError) {
        status.state = "error";
        status.message = reconcileError.message;
      }
    }
  } finally {
    releaseLock();
  }
}

function trigger() {
  if (!enabled) return Promise.resolve();
  if (running) {
    runAgain = true;
    return running;
  }
  running = runSync().finally(() => {
    running = null;
    if (runAgain) {
      runAgain = false;
      requestSync(500);
    }
  });
  return running;
}

/** Agenda uma sincronização logo depois de uma gravação (agrupa gravações seguidas). */
export function requestSync(delay = DEBOUNCE_MS) {
  if (!enabled) return;
  clearTimeout(debounce);
  debounce = setTimeout(trigger, delay);
}

/** Inicia a sincronização; espera a primeira rodada por alguns segundos para a tela já abrir atualizada. */
export async function startSync() {
  if (process.env.FORGE_SYNC === "0") {
    status.state = "disabled";
    status.message = "Sincronização desligada (FORGE_SYNC=0).";
    return;
  }
  enabled = true;
  setInterval(trigger, INTERVAL_MS).unref();
  await Promise.race([trigger(), new Promise((resolve) => setTimeout(resolve, FIRST_SYNC_WAIT_MS).unref())]);
}

export function getSyncStatus() {
  return { ...status, enabled };
}

/** localStorage do navegador ⇄ cópia no servidor, em três vias com a base que o navegador guardou. */
export function syncClientState(body) {
  const local = body?.local && typeof body.local === "object" ? body.local : {};
  const base = body?.base && typeof body.base === "object" ? body.base : null;
  const server = readClientState();
  const values = mergeClientState(base, local, server);
  if (JSON.stringify(values) !== JSON.stringify(mergeClientState(null, server, {}))) {
    setSetting(CLIENT_STATE_KEY, JSON.stringify(values));
    requestSync();
  }
  return { values, revision: status.revision };
}
