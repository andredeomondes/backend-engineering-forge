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
          ? `Executável não encontrado: ${command}.`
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

export async function runAlgorithmPractice(id, code, language = "java") {
  if (!Object.hasOwn(extraCases, id)) throw new Error("Esta prática usa a plataforma indicada no enunciado.");
  if (!["java", "javascript", "python"].includes(language)) throw new Error("Escolha Java, JavaScript ou Python.");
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
    const isJava = language === "java";
    const isPython = language === "python";
    const source = path.join(directory, isJava ? "Main.java" : isPython ? "solution.py" : "solution.mjs");
    await writeFile(source, code, "utf8");
    if (isJava) {
      const compile = await execute("javac", ["-encoding", "UTF-8", "Main.java"], directory, 12_000);
      if (!compile.ok) return { compileError: compile.message, cases: [] };
    }
    const command = isJava ? "java" : isPython ? "python" : process.execPath;
    const args = isJava ? ["-Xmx64m", "-Dfile.encoding=UTF-8", "-cp", directory, "Main"]
      : isPython ? ["-I", "-X", "utf8", source]
      : ["--permission", `--allow-fs-read=${source}`, "--max-old-space-size=64", source];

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
