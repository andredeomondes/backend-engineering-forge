import { execFileSync } from "node:child_process";
import { chmod, copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const binaries = path.join(root, "src-tauri", "binaries");
const rust = execFileSync("rustc", ["-vV"], { encoding: "utf8" });
const host = rust.match(/^host: (.+)$/m)?.[1]?.trim();
const target = process.env.CARGO_BUILD_TARGET || host;
const architecture = { x64: "x86_64", arm64: "aarch64", ia32: "i686" }[process.arch];
if (!target || target !== host || !target.startsWith(architecture + "-")) {
  throw new Error("Use Node.js e Rust nativos para a mesma arquitetura do desktop.");
}

await mkdir(binaries, { recursive: true });
const binary = path.join(binaries, `forge-node-${target}${process.platform === "win32" ? ".exe" : ""}`);
const license = path.join(binaries, "node-LICENSE");
const installedLicense = path.join(path.dirname(process.execPath), "LICENSE");
try {
  await copyFile(installedLicense, license);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  const stamp = path.join(binaries, "node-license-version");
  const version = await readFile(stamp, "utf8").catch(() => "");
  if (version !== process.version || !(await readFile(license).catch(() => null))) {
    const response = await fetch(`https://raw.githubusercontent.com/nodejs/node/${process.version}/LICENSE`, {
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error(`Falha ao obter a licença do Node.js (${response.status}).`, { cause: error });
    await writeFile(license, await response.text());
    await writeFile(stamp, process.version);
  }
}
await copyFile(process.execPath, binary);
if (process.platform !== "win32") await chmod(binary, 0o755);
