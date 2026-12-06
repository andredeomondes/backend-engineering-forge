import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const composePath = "exercises/04-sql-postgresql/compose.yaml";

export function runCompose(args) {
  const dockerArgs = ["compose", "-f", composePath, ...args];
  const useWsl = process.platform === "win32";
  const command = useWsl ? "wsl.exe" : "docker";
  const commandArgs = useWsl
    ? ["--distribution", process.env.FORGE_WSL_DISTRO || "Debian", "--cd", workspaceRoot,
      "--exec", "docker", ...dockerArgs]
    : dockerArgs;
  const result = spawnSync(command, commandArgs, {
    cwd: workspaceRoot,
    stdio: "inherit",
  });
  if (result.error) throw new Error(`Docker indisponível: ${result.error.message}`);
  if (result.signal) throw new Error(`Comando Docker interrompido por ${result.signal}.`);
  if (result.status !== 0) throw new Error(`Comando Docker terminou com código ${result.status}.`);
}

const isEntryPoint = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isEntryPoint) {
  try {
    runCompose(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`Erro: ${error.message}\n`);
    process.exitCode = 1;
  }
}
