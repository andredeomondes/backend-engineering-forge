// Uso: npm run teste -- <item>      ex.: npm run teste -- f45-revisao-diff
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Comando de teste de uma pasta de exercício. */
export function commandFor(directory) {
  if (existsSync(path.join(directory, "teste.py")))
    return { command: "uv", args: ["run", "--project", root, "pytest", "-c", path.join(root, "pyproject.toml"), path.join(directory, "teste.py")] };
  const file = readdirSync(directory).find((name) => /^teste\.(js|ts|tsx)$/.test(name));
  if (!file) return null;
  return {
    command: process.execPath,
    args: ["--import", pathToFileURL(path.join(root, "_apoio", "registrar.js")).href, "--test", "--test-reporter=spec", path.join(directory, file)],
  };
}

export function findExercise(id) {
  for (const node of readdirSync(root, { withFileTypes: true })) {
    if (!node.isDirectory() || !/^f\d{2}$/.test(node.name)) continue;
    const directory = path.join(root, node.name, id);
    if (existsSync(directory)) return directory;
  }
  return null;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const directory = findExercise(process.argv[2] ?? "");
  const run = directory && commandFor(directory);
  if (!run) {
    console.error("Exercício não encontrado. Exemplo: npm run teste -- f45-revisao-diff");
    process.exit(2);
  }
  const { status, error } = spawnSync(run.command, run.args, { stdio: "inherit", cwd: root });
  if (error) console.error(run.command === "uv" ? "Instale o uv: https://docs.astral.sh/uv/" : error.message);
  process.exit(status ?? 1);
}
