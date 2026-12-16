import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { algorithmPractices } from "./algorithms.js";
import companions from "./algorithm-companions.json" with { type: "json" };

const extraCases = {
  "algo-01": [["0 0", "0"], ["1000000\n1000000", "2000000"]],
  "algo-02": [["0 0", "CABE"], ["4 5", "CABE"], ["5 4", "ESPERA"]],
  "algo-03": [["1\n-1", "0"], ["1\n1", "1"], ["3\n-4 0 -1", "0"], ["3\n1 2 3", "3"]],
  ...Object.fromEntries(companions.map(({ id, cases }) => [id, cases])),
};

function execute(command, args, cwd, timeout, input = "") {
  return new Promise((resolve) => {
    const child = execFile(
      command, args, { cwd, timeout, maxBuffer: 32 * 1024, windowsHide: true },
      (error, stdout, stderr) => {
        const message = error?.code === "ENOENT"
          ? `Executável não encontrado: ${command}.${command === "g++"
            ? " Instale um compilador C++ (no Windows, MSYS2 com o pacote mingw-w64-ucrt-x86_64-gcc) e coloque a pasta bin no PATH."
            : ""}`
          : error?.code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER"
            ? "A saída excedeu 32 KB."
            : error?.killed
              ? "A execução excedeu o tempo limite."
              : stderr || error?.message || "";
        resolve({ ok: !error, stdout, message });
      },
    );
    child.stdin?.on("error", () => {});
    child.stdin?.end(input);
  });
}

export const algorithmLanguages = ["cpp", "python", "java", "javascript"];

const sourceNames = { cpp: "solution.cpp", java: "Main.java", python: "solution.py", javascript: "solution.mjs" };

export async function runAlgorithmPractice(id, code, language = "cpp") {
  if (!Object.hasOwn(extraCases, id)) throw new Error("Esta prática usa a plataforma indicada no enunciado.");
  if (!algorithmLanguages.includes(language)) throw new Error("Escolha C++, Python, Java ou JavaScript.");
  if (typeof code !== "string" || !code.trim() || Buffer.byteLength(code) > 32 * 1024) {
    throw new Error("Escreva a tentativa com até 32 KB.");
  }
  const practice = algorithmPractices.find((item) => item.id === id);
  const fixtures = [[practice.sampleInput, practice.sampleOutput], ...extraCases[id]];
  const temporaryRoot = path.resolve(tmpdir());
  const directory = await mkdtemp(path.join(temporaryRoot, "forge-algorithm-"));
  if (path.dirname(path.resolve(directory)) !== temporaryRoot) {
    throw new Error("Pasta temporária fora da área de execução.");
  }
  try {
    const source = path.join(directory, sourceNames[language]);
    await writeFile(source, code, "utf8");
    const binary = path.join(directory, process.platform === "win32" ? "solution.exe" : "solution");
    if (language === "cpp") {
      // Mesmas opções usuais dos juízes: C++17 com otimização.
      const compile = await execute("g++", ["-std=gnu++17", "-O2", "-Wall", "-pipe", "-o", binary, source], directory, 30_000);
      if (!compile.ok) return { compileError: compile.message, cases: [] };
    }
    if (language === "java") {
      const compile = await execute("javac", ["-encoding", "UTF-8", "Main.java"], directory, 12_000);
      if (!compile.ok) return { compileError: compile.message, cases: [] };
    }
    const [command, args] = {
      cpp: [binary, []],
      java: ["java", ["-Xmx64m", "-Dfile.encoding=UTF-8", "-cp", directory, "Main"]],
      python: ["python", ["-I", "-X", "utf8", source]],
      javascript: [process.execPath, ["--permission", `--allow-fs-read=${source}`, "--max-old-space-size=64", source]],
    }[language];

    const cases = [];
    for (const [input, expected] of fixtures) {
      const result = await execute(
        command, args, directory, 2_500, `${input}\n`,
      );
      const actual = result.stdout.replace(/\r\n/g, "\n").trimEnd();
      cases.push({ input, expected, actual, passed: result.ok && actual === expected, error: result.ok ? "" : result.message });
      if (!result.ok) break;
    }
    return { compileError: "", cases };
  } finally {
    await rm(directory, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
  }
}
