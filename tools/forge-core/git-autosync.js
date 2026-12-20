// Sincronização automática com o Git: depois que o ForgeOS grava algo (código de
// exercício, missão concluída, reflexão, sessão de estudo...), espera alguns
// segundos sem novas gravações, faz commit apenas das pastas de estudo e envia
// para o remoto. Desligue com FORGE_GIT_AUTOSYNC=0 ou PUT /api/git-sync {enabled:false}.
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

import { getSetting, setSetting } from "./database.js";
import { WORKSPACE_ROOT } from "./paths.js";

const run = promisify(execFile);
const SETTING_KEY = "git_autosync";
const DELAY_MS = Number(process.env.FORGE_GIT_AUTOSYNC_DELAY_MS || 15000);
const SNAPSHOT_PATH = path.join(WORKSPACE_ROOT, "progress", "forge-progress.json");

// Só estas pastas/arquivos entram no commit automático, para nunca levar junto
// alterações de código do próprio ForgeOS que estejam pela metade.
const SYNC_PATHS = [
  "exercises",
  "notes",
  "projects",
  "solutions",
  "labs",
  "assessments",
  "progress",
  "PROGRESS.md",
  "STUDY_LOG.md",
  "SKILLS_MATRIX.md",
];

const state = {
  timer: null,
  running: false,
  rerun: false,
  reasons: new Set(),
  lastRunAt: null,
  lastCommit: null,
  lastError: null,
  lastResult: null,
};

let snapshotProvider = null;

/** Recebe uma função que devolve o progresso do banco (salvo em progress/forge-progress.json). */
export function setProgressSnapshotProvider(provider) {
  snapshotProvider = provider;
}

export function isGitAutosyncEnabled() {
  if (process.env.FORGE_GIT_AUTOSYNC === "0") return false;
  return getSetting(SETTING_KEY, "on") !== "off";
}

export function setGitAutosyncEnabled(enabled) {
  setSetting(SETTING_KEY, enabled ? "on" : "off");
  if (!enabled && state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
    state.reasons.clear();
  }
  return getGitAutosyncStatus();
}

export function getGitAutosyncStatus() {
  return {
    enabled: isGitAutosyncEnabled(),
    running: state.running,
    pending: Boolean(state.timer),
    pendingReasons: [...state.reasons],
    delayMs: DELAY_MS,
    lastRunAt: state.lastRunAt,
    lastCommit: state.lastCommit,
    lastResult: state.lastResult,
    lastError: state.lastError,
  };
}

/** Agenda uma sincronização (debounce): várias gravações seguidas viram um commit só. */
export function scheduleGitSync(reason = "progresso") {
  if (!isGitAutosyncEnabled()) return;
  state.reasons.add(reason);
  if (state.timer) clearTimeout(state.timer);
  state.timer = setTimeout(() => {
    state.timer = null;
    syncNow().catch(() => {});
  }, DELAY_MS);
  state.timer.unref?.();
}

async function git(args, options = {}) {
  const { stdout } = await run("git", args, {
    cwd: WORKSPACE_ROOT,
    timeout: options.timeout ?? 30000,
    windowsHide: true,
    maxBuffer: 10 * 1024 * 1024,
    // Nunca pedir senha/usuário no terminal: se a autenticação falhar, falha e registra o erro.
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GCM_INTERACTIVE: "never" },
  });
  return stdout.trim();
}

async function gitOk(args) {
  try {
    await git(args);
    return true;
  } catch {
    return false;
  }
}

function writeProgressSnapshot() {
  if (!snapshotProvider) return;
  try {
    const data = snapshotProvider();
    const content = `${JSON.stringify(data, null, 2)}\n`;
    const previous = existsSync(SNAPSHOT_PATH) ? readFileSync(SNAPSHOT_PATH, "utf8") : null;
    if (previous === content) return;
    mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
    writeFileSync(SNAPSHOT_PATH, content, "utf8");
  } catch (error) {
    console.error("[git-autosync] não foi possível gravar o snapshot de progresso:", error.message);
  }
}

function gitDir() {
  return path.join(WORKSPACE_ROOT, ".git");
}

function midOperation() {
  const dir = gitDir();
  return ["MERGE_HEAD", "rebase-merge", "rebase-apply", "CHERRY_PICK_HEAD", "REVERT_HEAD"].some((name) =>
    existsSync(path.join(dir, name)),
  );
}

function commitMessage(reasons) {
  const list = [...reasons];
  const summary = list.length <= 3 ? list.join(", ") : `${list.slice(0, 3).join(", ")} e mais ${list.length - 3}`;
  const stamp = new Date().toLocaleString("pt-BR", { hour12: false });
  return `chore(forge): autosave — ${summary || "progresso"} (${stamp})`;
}

/** Faz commit das pastas de estudo e push. Pode ser chamado direto (botão "sincronizar agora"). */
export async function syncNow() {
  if (state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
  }
  if (state.running) {
    state.rerun = true;
    return getGitAutosyncStatus();
  }
  state.running = true;
  const reasons = new Set(state.reasons);
  state.reasons.clear();

  try {
    if (!existsSync(gitDir())) throw new Error("Esta pasta não é um repositório Git.");
    if (midOperation()) throw new Error("Há um merge/rebase em andamento; resolva no terminal antes.");
    const branch = await git(["rev-parse", "--abbrev-ref", "HEAD"]);
    if (branch === "HEAD") throw new Error("HEAD destacado (detached); faça checkout de uma branch.");

    writeProgressSnapshot();

    const paths = SYNC_PATHS.filter((entry) => existsSync(path.join(WORKSPACE_ROOT, entry)));
    let committed = false;
    if (paths.length > 0) {
      await git(["add", "-A", "--", ...paths]);
      const hasStaged = !(await gitOk(["diff", "--cached", "--quiet", "--", ...paths]));
      if (hasStaged) {
        // O pathspec garante que só as pastas de estudo entram, mesmo que haja outra coisa no index.
        await git(["commit", "-m", commitMessage(reasons), "--", ...paths]);
        state.lastCommit = await git(["log", "-1", "--format=%h %s"]);
        committed = true;
      }
    }

    const hasUpstream = await gitOk(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
    let pushed = false;
    if (!hasUpstream) {
      await git(["push", "-u", "origin", "HEAD"], { timeout: 90000 });
      pushed = true;
    } else {
      const ahead = Number(await git(["rev-list", "--count", "@{u}..HEAD"]));
      if (ahead > 0) {
        await git(["push"], { timeout: 90000 });
        pushed = true;
      }
    }

    state.lastError = null;
    state.lastResult = committed || pushed
      ? `${committed ? "commit criado" : "sem alterações novas"}${pushed ? " e enviado" : ""} (${branch})`
      : "nada para sincronizar";
    if (committed || pushed) console.log(`[git-autosync] ${state.lastResult}`);
  } catch (error) {
    // Mantém os motivos para tentar de novo na próxima gravação.
    for (const reason of reasons) state.reasons.add(reason);
    const detail = (error.stderr || error.message || String(error)).toString().trim();
    state.lastError = detail.split("\n").slice(-3).join(" ");
    state.lastResult = "falhou";
    console.error("[git-autosync] falha:", state.lastError);
  } finally {
    state.lastRunAt = new Date().toISOString();
    state.running = false;
    if (state.rerun) {
      state.rerun = false;
      scheduleGitSync("progresso");
    }
  }
  return getGitAutosyncStatus();
}
