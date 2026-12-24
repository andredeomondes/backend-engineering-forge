// Exercícios práticos das quatro etapas (exercises/20-pratica/<nó>/<item>): ler, salvar e testar.
import { createHash, randomUUID } from "node:crypto";
import { existsSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { commandFor } from "../../exercises/20-pratica/_apoio/rodar.js";
import { WORKSPACE_ROOT } from "./paths.js";
import { runProcess, summarizeRun } from "./test-runner.js";

export const PRACTICE_ROOT = path.join(WORKSPACE_ROOT, "exercises", "20-pratica");
// Abaixo dos 120 s que o app desktop espera por uma resposta.
const TIMEOUT_MS = 100_000;
const revisionOf = (content) => createHash("sha256").update(content).digest("hex");
const read = (file) => readFileSync(file, "utf8").replace(/\r\n/g, "\n");

/** Pasta do exercício de um item da trilha, ou null. */
export function practiceDirectory(nodeId, itemId) {
  if (!/^f\d{2}$/.test(nodeId) || !/^[a-z0-9-]+$/.test(itemId)) return null;
  const directory = path.join(PRACTICE_ROOT, nodeId, itemId);
  return existsSync(path.join(directory, "README.md")) ? directory : null;
}

function describe(nodeId, itemId) {
  const directory = practiceDirectory(nodeId, itemId);
  if (!directory) throw new Error("Este tópico não tem exercício prático.");
  const readme = read(path.join(directory, "README.md"));
  // O README diz qual arquivo é do estudante; os outros aparecem só para leitura.
  const editable = readme.match(/^Você edita só `([^`/\\]+)`/m)?.[1];
  if (!editable || !existsSync(path.join(directory, editable))) throw new Error("O enunciado não indica o arquivo editável.");
  return { directory, readme, editable };
}

export function getPractice(nodeId, itemId) {
  const { directory, readme, editable } = describe(nodeId, itemId);
  const content = read(path.join(directory, editable));
  const python = existsSync(path.join(directory, "teste.py"));
  const statement = readme.replace(/^# .*\n+/, "").split(/\n## Rodar\n/)[0].trim();
  const section = (title) => readme.match(new RegExp(`\\n## ${title}\\n+([\\s\\S]*?)(?=\\n## |$)`))?.[1].trim() ?? "";
  return {
    statement,
    hints: section("Dicas").split("\n").map((line) => line.replace(/^\d+\. /, "").trim()).filter(Boolean),
    takeaway: section("Leve para o projeto"),
    folder: path.relative(WORKSPACE_ROOT, directory).replace(/\\/g, "/"),
    file: { name: editable, content, revision: revisionOf(content) },
    support: readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && !["README.md", editable, "versoes.js"].includes(entry.name))
      .map((entry) => ({ name: entry.name, content: read(path.join(directory, entry.name)) })),
    ready: existsSync(path.join(PRACTICE_ROOT, python ? ".venv" : "node_modules")),
    install: python ? "cd exercises/20-pratica && uv sync" : "cd exercises/20-pratica && npm install",
  };
}

export function savePractice(nodeId, itemId, edit) {
  if (typeof edit?.content !== "string" || Buffer.byteLength(edit.content) > 128 * 1024) {
    throw new Error("Use um arquivo de exercício de até 128 KB.");
  }
  const { directory, editable } = describe(nodeId, itemId);
  const file = realpathSync(path.join(directory, editable));
  if (path.relative(realpathSync(PRACTICE_ROOT), file).startsWith("..")) throw new Error("Arquivo de prática inválido.");
  if (revisionOf(read(file)) !== edit.revision) {
    throw new Error("O arquivo mudou no disco. Copie seu rascunho e recarregue antes de salvar.");
  }
  const content = edit.content.replace(/\r\n/g, "\n");
  const temporary = path.join(directory, `.forge-${randomUUID()}.tmp`);
  try {
    writeFileSync(temporary, content, { flag: "wx" });
    renameSync(temporary, file);
  } finally {
    rmSync(temporary, { force: true });
  }
  return { name: editable, content, revision: revisionOf(content) };
}

/** Rodapé do pytest: "2 failed, 3 passed in 0.10s". */
export function summarizePytest(code, output) {
  const footer = output.split(/\r?\n/).findLast((line) => /\b(?:passed|failed|errors?)\b.* in [\d.]+s/.test(line)) ?? "";
  const count = (label) => Number(footer.match(new RegExp(`(\\d+) ${label}`))?.[1] ?? 0);
  const passed = count("passed");
  const failed = count("failed") + count("errors?");
  return { success: code === 0 && passed > 0, passed, failed, total: passed + failed };
}

export async function testPractice(nodeId, itemId) {
  const { directory } = describe(nodeId, itemId);
  const { command, args } = commandFor(directory);
  const python = command === "uv";
  const startedAt = Date.now();
  let output;
  try {
    output = await runProcess(command, args, { cwd: PRACTICE_ROOT, timeoutMs: TIMEOUT_MS });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    output = { code: 127, combined: "O uv não foi encontrado. Instale em https://docs.astral.sh/uv/ e abra o app de novo." };
  }
  const summary = (python ? summarizePytest : summarizeRun)(output.code, output.combined);
  return {
    ...summary,
    durationMs: Date.now() - startedAt,
    executionError: summary.total === 0 && output.code !== 0,
    output: output.combined.slice(-40_000),
  };
}
