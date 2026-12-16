import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { algorithmPractices } from "./algorithms.js";
import companions from "./algorithm-companions.json" with { type: "json" };
import localCases from "./algorithm-local-cases.json" with { type: "json" };

function readSamples() {
  try {
    return JSON.parse(readFileSync(new URL("./algorithm-samples.json", import.meta.url), "utf8")).samples ?? {};
  } catch {
    return {};
  }
}

/** Exemplos oficiais baixados por scripts/fetch-algorithm-samples.mjs. */
const officialSamples = readSamples();

const extraCases = {
  "algo-01": [["0 0", "0"], ["1000000\n1000000", "2000000"]],
  "algo-02": [["0 0", "CABE"], ["4 5", "CABE"], ["5 4", "ESPERA"]],
  "algo-03": [["1\n-1", "0"], ["1\n1", "1"], ["3\n-4 0 -1", "0"], ["3\n1 2 3", "3"]],
  ...Object.fromEntries(companions.map(({ id, cases }) => [id, cases])),
};

const OUTPUT_LIMIT = 256 * 1024;
const MAX_CASES = 40;

function execute(command, args, cwd, timeout, input = "") {
  return new Promise((resolve) => {
    const started = performance.now();
    const child = execFile(
      command, args, { cwd, timeout, maxBuffer: OUTPUT_LIMIT, windowsHide: true },
      (error, stdout, stderr) => {
        const timedOut = Boolean(error?.killed && error.signal);
        const message = error?.code === "ENOENT"
          ? `Executável não encontrado: ${command}.${command === "g++" || command === "gcc"
            ? " Instale um compilador C++ (no Windows, MSYS2 com o pacote mingw-w64-ucrt-x86_64-gcc) e coloque a pasta bin no PATH."
            : ""}`
          : error?.code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER"
            ? "A saída excedeu 256 KB."
            : timedOut
              ? "A execução excedeu o tempo limite."
              : stderr || error?.message || "";
        resolve({
          ok: !error,
          stdout: String(stdout ?? ""),
          stderr: String(stderr ?? ""),
          message,
          timedOut,
          exitCode: typeof error?.code === "number" ? error.code : error ? 1 : 0,
          timeMs: Math.round(performance.now() - started),
        });
      },
    );
    child.stdin?.on("error", () => {});
    child.stdin?.end(input);
  });
}

/** Linguagens dos exercícios de algoritmos (com casos de teste). */
export const algorithmLanguages = ["cpp", "python", "java", "javascript"];
/** Linguagens aceitas no console livre. */
export const runnableLanguages = ["cpp", "c", "python", "java", "javascript", "typescript"];

function javaClassName(code) {
  return code.match(/public\s+(?:final\s+)?class\s+([A-Za-z_$][\w$]*)/)?.[1]
    ?? code.match(/class\s+([A-Za-z_$][\w$]*)[^{]*\{[\s\S]*?static\s+void\s+main\s*\(/)?.[1]
    ?? "Main";
}

/** Grava e compila o código numa pasta temporária. Devolve o comando de execução. */
async function prepare(directory, code, language) {
  const fileNames = {
    cpp: "solution.cpp", c: "solution.c", python: "solution.py",
    javascript: "solution.mjs", typescript: "solution.mts", java: `${javaClassName(code)}.java`,
  };
  const source = path.join(directory, fileNames[language]);
  await writeFile(source, code, "utf8");
  const binary = path.join(directory, process.platform === "win32" ? "solution.exe" : "solution");
  if (language === "cpp" || language === "c") {
    // Mesmas opções usuais dos juízes: C++17 com otimização.
    const compile = language === "cpp"
      ? await execute("g++", ["-std=gnu++17", "-O2", "-Wall", "-pipe", "-o", binary, source], directory, 30_000)
      : await execute("gcc", ["-std=gnu17", "-O2", "-Wall", "-pipe", "-o", binary, source, "-lm"], directory, 30_000);
    if (!compile.ok) return { compileError: compile.message };
    return { command: binary, args: [], warnings: compile.stderr };
  }
  if (language === "java") {
    const compile = await execute("javac", ["-encoding", "UTF-8", path.basename(source)], directory, 20_000);
    if (!compile.ok) return { compileError: compile.message };
    return { command: "java", args: ["-Xmx256m", "-Xss64m", "-Dfile.encoding=UTF-8", "-cp", directory, path.basename(source, ".java")] };
  }
  if (language === "python") return { command: "python", args: ["-I", "-X", "utf8", source] };
  return {
    command: process.execPath,
    args: ["--permission", `--allow-fs-read=${source}`, "--max-old-space-size=256", "--disable-warning=ExperimentalWarning", source],
  };
}

async function withWorkspace(action) {
  const temporaryRoot = path.resolve(tmpdir());
  const directory = await mkdtemp(path.join(temporaryRoot, "forge-algorithm-"));
  if (path.dirname(path.resolve(directory)) !== temporaryRoot) {
    throw new Error("Pasta temporária fora da área de execução.");
  }
  try {
    return await action(directory);
  } finally {
    await rm(directory, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
  }
}

function checkCode(code, limit = 64 * 1024) {
  if (typeof code !== "string" || !code.trim() || Buffer.byteLength(code) > limit) {
    throw new Error(`Escreva o código com até ${limit / 1024} KB.`);
  }
}

function normalize(text) {
  return String(text ?? "").replace(/\r\n?/g, "\n").split("\n").map((line) => line.trimEnd()).join("\n").trimEnd();
}

const number = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i;

/** Compara como os juízes: ignora espaços finais e aceita erro de 1e-6 em números reais. */
export function sameOutput(actual, expected) {
  const a = normalize(actual);
  const b = normalize(expected);
  if (a === b) return true;
  const left = a.split(/\s+/).filter(Boolean);
  const right = b.split(/\s+/).filter(Boolean);
  if (left.length !== right.length) return false;
  return left.every((token, index) => {
    const other = right[index];
    if (token === other) return true;
    if (!number.test(token) || !number.test(other) || !(token.includes(".") || other.includes("."))) return false;
    const x = Number(token);
    const y = Number(other);
    return Math.abs(x - y) <= 1e-6 * Math.max(1, Math.abs(y));
  });
}

/** Casos embutidos de uma prática: exemplo do enunciado, casos locais e exemplos oficiais. */
export function algorithmCases(id) {
  const practice = algorithmPractices.find((item) => item.id === id);
  if (!practice) throw new Error("Prática desconhecida.");
  const seen = new Set();
  const cases = [];
  const add = (input, expected, origin) => {
    if (typeof input !== "string" || typeof expected !== "string") return;
    const key = `${normalize(input)}\u0000${normalize(expected)}`;
    if (seen.has(key)) return;
    seen.add(key);
    cases.push({ input, expected, origin });
  };
  add(practice.sampleInput, practice.sampleOutput, "Enunciado");
  for (const [input, expected] of extraCases[id] ?? []) add(input, expected, "Forge");
  for (const [input, expected] of localCases[id]?.cases ?? []) add(input, expected, "Forge");
  const official = officialSamples[id];
  for (const [input, expected] of official?.cases ?? []) add(input, expected, "Exemplo oficial");
  return {
    cases,
    anyAnswer: Boolean(official?.anyAnswer),
    note: localCases[id]?.note ?? "",
    source: official?.source ?? practice.url ?? "",
    templates: localCases[id]?.cppTemplate ? { cpp: localCases[id].cppTemplate } : {},
  };
}

/** Quantidade de casos embutidos de cada prática (para a lista do painel). */
export function algorithmCaseCounts() {
  return Object.fromEntries(algorithmPractices.map((practice) => [practice.id, algorithmCases(practice.id).cases.length]));
}

function customCases(value) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > MAX_CASES) throw new Error(`Use até ${MAX_CASES} casos próprios.`);
  return value.map((item) => {
    if (typeof item?.input !== "string" || typeof item?.expected !== "string" ||
        Buffer.byteLength(item.input) + Buffer.byteLength(item.expected) > 64 * 1024) {
      throw new Error("Cada caso próprio precisa de entrada e saída de texto (até 64 KB).");
    }
    return { input: item.input, expected: item.expected, origin: "Meu caso" };
  });
}

export async function runAlgorithmPractice(id, code, language = "cpp", ownCases) {
  if (!algorithmPractices.some((item) => item.id === id)) throw new Error("Prática desconhecida.");
  if (!algorithmLanguages.includes(language)) throw new Error("Escolha C++, Python, Java ou JavaScript.");
  checkCode(code);
  const builtIn = algorithmCases(id);
  const fixtures = [...builtIn.cases, ...customCases(ownCases)].slice(0, MAX_CASES * 2);
  if (!fixtures.length) {
    throw new Error("Este problema ainda não tem casos. Adicione um caso em Meus casos (copie o exemplo do enunciado) ou use Executar.");
  }
  return withWorkspace(async (directory) => {
    const prepared = await prepare(directory, code, language);
    if (prepared.compileError) return { compileError: prepared.compileError, cases: [], anyAnswer: builtIn.anyAnswer };
    const cases = [];
    for (const { input, expected, origin } of fixtures) {
      const result = await execute(prepared.command, prepared.args, directory, 3_000, input.endsWith("\n") ? input : `${input}\n`);
      const actual = result.stdout.replace(/\r\n/g, "\n").trimEnd();
      cases.push({
        input, expected, actual, origin,
        passed: result.ok && sameOutput(actual, expected),
        error: result.ok ? "" : result.message,
        stderr: result.stderr.slice(0, 16 * 1024),
        timeMs: result.timeMs,
      });
      if (result.timedOut) break;
    }
    return { compileError: "", cases, anyAnswer: builtIn.anyAnswer };
  });
}

/** Console livre: roda o programa com a entrada informada e devolve stdout e stderr. */
export async function runCode(code, language, stdin = "") {
  if (!runnableLanguages.includes(language)) {
    throw new Error("Escolha C++, C, Python, Java, JavaScript ou TypeScript.");
  }
  checkCode(code, 256 * 1024);
  if (typeof stdin !== "string" || Buffer.byteLength(stdin) > 256 * 1024) throw new Error("Use uma entrada de até 256 KB.");
  return withWorkspace(async (directory) => {
    const prepared = await prepare(directory, code, language);
    if (prepared.compileError) {
      return { compileError: prepared.compileError, stdout: "", stderr: "", exitCode: null, timeMs: 0, timedOut: false };
    }
    const result = await execute(prepared.command, prepared.args, directory, 10_000, stdin);
    return {
      compileError: "",
      stdout: result.stdout.replace(/\r\n/g, "\n"),
      stderr: [prepared.warnings, result.ok || result.timedOut ? result.stderr : result.message]
        .filter(Boolean).join("\n").replace(/\r\n/g, "\n"),
      exitCode: result.exitCode,
      timeMs: result.timeMs,
      timedOut: result.timedOut,
    };
  });
}
