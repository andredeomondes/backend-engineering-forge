import { Text } from "@codemirror/state";
import type { Diagnostic } from "@codemirror/lint";
import { Linter } from "eslint-linter-browserify";
import globals from "globals";

const linter = new Linter({ cwd: "/" });
const config = {
  languageOptions: {
    ecmaVersion: "latest" as const,
    globals: { ...globals.browser, ...globals.node },
  },
  rules: {
    "no-const-assign": "error",
    "no-dupe-args": "error",
    "no-redeclare": "error",
    "no-undef": "error",
    "no-unreachable": "error",
    "no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    "eqeqeq": "warn",
  },
} satisfies Linter.Config;

export function lintJavaScript(source: string, filename: string): Diagnostic[] {
  const text = Text.of(source.split("\n"));
  function offset(lineNumber: number, column: number) {
    const line = text.line(Math.min(lineNumber, text.lines));
    return Math.min(line.from + column - 1, line.to);
  }
  return linter.verify(source, config, { filename }).map((issue) => {
    const from = offset(issue.line, issue.column);
    return {
      from,
      to: issue.endLine && issue.endColumn
        ? offset(issue.endLine, issue.endColumn)
        : Math.min(from + 1, text.length),
      severity: issue.severity === 2 ? "error" : "warning",
      message: issue.message,
      source: issue.ruleId ? `ESLint · ${issue.ruleId}` : "ESLint",
    };
  });
}
