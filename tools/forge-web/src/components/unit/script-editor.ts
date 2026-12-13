import type { CompletionSource } from "@codemirror/autocomplete";
import { lintGutter, linter } from "@codemirror/lint";
import type { EditorState } from "@codemirror/state";
import prettierConfig from "../../../../../.prettierrc.json";
import type { ExerciseSource } from "../../types";

export function scriptEditorSupport(
  filename: string,
  typescript: boolean,
  context: () => ExerciseSource["context"],
) {
  // Delay loading the compiler until it is needed for this document.
  const createService = () => import("./script-language-service").then(
    ({ createScriptLanguageService }) => createScriptLanguageService(filename, typescript),
  );
  let service: ReturnType<typeof createService> | undefined;
  function languageService() {
    return service ??= createService().catch((error: unknown) => {
      service = undefined;
      throw error;
    });
  }

  function documentSource(state: EditorState) {
    const { before = "", after = "" } = context() ?? {};
    return { fullText: before + state.doc.toString() + after, start: before.length };
  }

  const complete: CompletionSource = async (request) => {
    if (request.state.readOnly) return null;
    const word = request.matchBefore(/[$\p{ID_Continue}]+$/u);
    const afterDot = request.state.sliceDoc(Math.max(0, request.pos - 1), request.pos) === ".";
    if (!request.explicit && !word && !afterDot) return null;
    const engine = await languageService();
    if (request.aborted) return null;
    const { fullText, start } = documentSource(request.state);
    const result = engine.complete(fullText, start + request.pos);
    if (!result) return null;
    const span = result.optionalReplacementSpan;
    return {
      from: Math.max(0, span ? span.start - start : word?.from ?? request.pos),
      to: Math.min(request.state.doc.length, span ? span.start + span.length - start : request.pos),
      options: result.entries.map((item) => ({
        label: item.name,
        apply: item.insertText ?? item.name,
        type: item.kind,
        ...(item.kind === "method" && { detail: "método" }),
      })),
      validFor: /^[$\p{ID_Continue}]*$/u,
    };
  };

  return {
    complete,
    lint: [
      lintGutter(),
      linter(async (view) => {
        const { state } = view;
        const { fullText, start } = documentSource(state);
        const end = start + state.doc.length;
        const issues = typescript
          ? (await languageService()).diagnostics(fullText)
          : (await import("./script-lint")).lintJavaScript(fullText, filename);
        return issues.filter((issue) => issue.from >= start && (issue.from < end ||
          (issue.from === end && fullText.length === end)))
          .map((issue) => ({ ...issue, from: issue.from - start, to: Math.min(issue.to, end) - start }));
      }, { delay: 600 }),
    ],
    dispose() {
      void service?.then((engine) => engine.dispose(), () => {});
    },
  };
}

export async function formatScript(
  state: EditorState,
  typescript: boolean,
  indentation: string,
  excerpt: boolean,
) {
  const [{ formatWithCursor }, parser, estree] = await Promise.all([
    import("prettier/standalone"),
    typescript ? import("prettier/plugins/typescript") : import("prettier/plugins/babel"),
    import("prettier/plugins/estree"),
  ]);
  const { formatted, cursorOffset } = await formatWithCursor(state.doc.toString(), {
    ...prettierConfig,
    trailingComma: "all",
    parser: typescript ? "typescript" : "babel",
    plugins: [parser.default, estree.default],
    cursorOffset: state.selection.main.head,
    useTabs: indentation === "tab",
    tabWidth: indentation === "tab" ? 2 : Number(indentation),
  });
  const code = excerpt ? formatted.trimEnd() : formatted;
  return { formatted: code, cursorOffset: Math.min(cursorOffset, code.length) };
}
