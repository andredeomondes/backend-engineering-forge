import { completeAnyWord, completeFromList, ifNotIn } from "@codemirror/autocomplete";
import { cpp } from "@codemirror/lang-cpp";
import { syntaxTree } from "@codemirror/language";
import { lintGutter, linter, type Diagnostic } from "@codemirror/lint";
import { Text, type EditorState } from "@codemirror/state";

const cLanguage = cpp().language;
const cWords = [
  ...["char", "double", "enum", "float", "int", "long", "short", "struct", "typedef",
    "union", "unsigned", "void"].map((label) => ({ label, type: "type" })),
  ...["break", "case", "const", "continue", "default", "do", "else", "for", "if",
    "return", "sizeof", "static", "switch", "while"].map((label) => ({ label, type: "keyword" })),
  ...["printf", "fprintf", "scanf", "fopen", "fclose", "fgets", "fputs", "puts", "perror"]
    .map((label) => ({ label, detail: "<stdio.h>", type: "function" })),
  ...["malloc", "calloc", "realloc", "free", "strtol", "exit", "qsort"]
    .map((label) => ({ label, detail: "<stdlib.h>", type: "function" })),
  ...["strlen", "strcmp", "strcpy", "memcpy", "memmove", "memset"]
    .map((label) => ({ label, detail: "<string.h>", type: "function" })),
];

export const cSupport = [
  cLanguage,
  cLanguage.data.of({ autocomplete: ifNotIn(["String", "LineComment", "BlockComment"], completeFromList(cWords)) }),
  cLanguage.data.of({ autocomplete: ifNotIn(["String", "LineComment", "BlockComment"], completeAnyWord) }),
  lintGutter(),
  linter(({ state }) => {
    const issues: Diagnostic[] = [];
    syntaxTree(state).iterate({ enter(node) {
      if (node.type.isError) {
        issues.push({
          from: node.from,
          to: node.to,
          severity: "error",
          message: "Confira a sintaxe de C neste ponto.",
          source: "Sintaxe C",
        });
      }
    } });
    return issues;
  }),
];

async function loadRuff() {
  const ruff = await import("@astral-sh/ruff-wasm-web");
  await ruff.default();
  return ruff;
}

export const pythonLint = [
  lintGutter(),
  linter(async ({ state }) => {
    const { Workspace, PositionEncoding } = await loadRuff();
    const workspace = new Workspace({ lint: { select: ["E4", "E7", "E9", "F"] } }, PositionEncoding.Utf16);
    try {
      const issues = workspace.check(state.doc.toString()) as import("@astral-sh/ruff-wasm-web").Diagnostic[];
      function offset({ row, column }: { row: number; column: number }) {
        const line = state.doc.line(Math.min(row, state.doc.lines));
        return Math.min(line.from + column - 1, line.to);
      }
      return issues.map((issue) => ({
        from: offset(issue.start_location),
        to: offset(issue.end_location),
        severity: issue.code === "F401" || issue.code === "F841" ? "warning" : "error",
        message: issue.message,
        source: issue.code ? `Ruff · ${issue.code}` : "Ruff",
      }));
    } finally {
      workspace.free();
    }
  }, { delay: 600 }),
];

export async function formatOtherLanguage(state: EditorState, language: "python" | "c" | "java", indentation: string, filename = "exercise.c") {
  const source = state.doc.toString();
  const tabWidth = indentation === "tab" ? (language === "python" ? 4 : 2) : Number(indentation);
  let formatted: string;
  if (language === "python") {
    const { Workspace, PositionEncoding } = await loadRuff();
    const workspace = new Workspace({
      "indent-width": tabWidth,
      format: { "indent-style": indentation === "tab" ? "tab" : "space" },
    }, PositionEncoding.Utf16);
    try {
      formatted = workspace.format(source);
    } finally {
      workspace.free();
    }
  } else {
    const clang = await import("@wasm-fmt/clang-format/vite");
    await clang.default();
    const useTab = indentation === "tab" ? "ForIndentation" : "Never";
    // clang-format também formata Java; o nome do arquivo escolhe a linguagem.
    const name = language === "java" ? "Main.java" : /\.(?:cpp|cc|cxx|hpp)$/i.test(filename) ? "exercise.cpp" : "exercise.c";
    const base = language === "java" ? "Google, ColumnLimit: 100" : "LLVM";
    formatted = clang.format(source, name,
      `{BasedOnStyle: ${base}, IndentWidth: ${tabWidth}, ContinuationIndentWidth: ${tabWidth * 2}, TabWidth: ${tabWidth}, UseTab: ${useTab}, SortIncludes: Never}`);
  }
  const cursor = state.selection.main.head;
  const line = state.doc.lineAt(cursor);
  const result = Text.of(formatted.split("\n"));
  const target = result.line(Math.min(line.number, result.lines));
  return { formatted, cursorOffset: Math.min(target.from + cursor - line.from, target.to) };
}
