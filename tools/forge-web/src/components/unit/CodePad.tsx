import { indentMore, indentLess, indentSelection, indentWithTab } from "@codemirror/commands";
import { acceptCompletion, startCompletion } from "@codemirror/autocomplete";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { HighlightStyle, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, Prec } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { useEffect, useRef, useState } from "react";
import { api } from "../../api";
import type { CodeRun, ExerciseSource } from "../../types";
import { cSupport, formatOtherLanguage, pythonLint } from "./other-editor-languages";
import { editorActions } from "./editor-actions";
import { RunConsole, runLanguageOf } from "./RunConsole";
import { formatScript, scriptEditorSupport } from "./script-editor";

const readonly = new Compartment();
const indentation = new Compartment();
const scriptSettings = /\.(?:[cm]?[jt]s|[jt]sx)$/i;
const completionKeys = Prec.highest(keymap.of([
  { key: "Ctrl-Space", run: startCompletion },
  { key: "Tab", run: acceptCompletion },
]));
const terminalSyntax = HighlightStyle.define([
  { tag: [tags.keyword, tags.operator], color: "#fff", fontWeight: "bold" },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: "#aaa", fontStyle: "italic" },
  { tag: [tags.string, tags.number, tags.bool, tags.null], color: "#ccc" },
  { tag: [tags.typeName, tags.className], color: "#fff", textDecoration: "underline" },
  { tag: tags.invalid, color: "#fff", textDecoration: "wavy underline" },
]);
const terminalTheme = EditorView.theme({
  "&": { color: "#f5f5f5", backgroundColor: "#111" },
  ".cm-content": { caretColor: "#fff", fontFamily: "var(--desktop-mono, var(--font-read))" },
  ".cm-gutters": { color: "#b0b0b0", backgroundColor: "#171717", borderRight: "1px solid #434343" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "#242424" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "#fff" },
  "&.cm-focused": { outline: "2px solid #ededed", outlineOffset: "-2px" },
}, { dark: true });

const studyTheme = EditorView.theme({
  "&": { color: "var(--foreground)", backgroundColor: "transparent" },
  ".cm-content": { caretColor: "var(--green)", fontFamily: "var(--desktop-mono, var(--font-read))" },
  ".cm-gutters": { color: "var(--muted)", backgroundColor: "transparent", borderRight: "1px solid var(--line)" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "var(--desktop-accent)" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--green)" },
  "&.cm-focused": { outline: "2px solid var(--green)", outlineOffset: "-2px" },
  ".cm-selectionBackground": { background: "var(--desktop-accent) !important" },
  ".cm-matchingBracket": { background: "var(--desktop-accent)" },
  ".cm-tooltip": { color: "var(--foreground)", backgroundColor: "var(--glass-raised)", border: "1px solid var(--line)" },
});

const studySyntax = HighlightStyle.define([
  { tag: tags.keyword, color: "var(--code-keyword)" },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: "#a4b8b0", fontStyle: "italic" },
  { tag: [tags.string, tags.number, tags.bool, tags.null], color: "var(--code-constant)" },
  { tag: [tags.typeName, tags.className, tags.function(tags.variableName)], color: "var(--code-symbol)" },
  { tag: tags.invalid, color: "var(--danger)", textDecoration: "wavy underline" },
]);

type Props = {
  filename: string;
  initial: string;
  busy: boolean;
  autoFocus?: boolean;
  appearance?: "study";
  context?: ExerciseSource["context"];
  onChange: (value: string) => void;
  onRun: () => void;
  onSave?: () => void;
  /** Envia a submissão (DSA): roda todos os casos e dá o veredito. */
  onSubmit?: () => void;
  /** Entrada inicial do console de execução. */
  stdin?: string;
  /** Desliga o console (o editor continua formatando). */
  runnable?: boolean;
};

export function CodePad({ filename, initial, busy, autoFocus = false, appearance, context, onChange, onRun, onSave, onSubmit, stdin: initialStdin = "", runnable = true }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<EditorView>(null);
  const initialCode = useRef(initial);
  const isPython = /\.py$/i.test(filename);
  const isC = /\.(?:[ch]|cpp|cc|hpp)$/i.test(filename);
  const script = scriptSettings.test(filename);
  const typescript = /\.(?:[cm]?ts|tsx)$/i.test(filename);
  const isJava = /\.java$/i.test(filename);
  const canFormat = script || isPython || isC || isJava;
  const runLanguage = runnable ? runLanguageOf(filename) : null;
  const [indent, setIndent] = useState(isPython || isJava ? "4" : "2");
  const [formatError, setFormatError] = useState("");
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [stdin, setStdin] = useState(initialStdin);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<CodeRun>();
  const [runError, setRunError] = useState("");
  const actions = useRef({ onChange, onRun, onSave, onSubmit, context, formatCode, execute, runLanguage, canFormat });
  useEffect(() => {
    actions.current = { onChange, onRun, onSave, onSubmit, context, formatCode, execute, runLanguage, canFormat };
  });

  async function execute() {
    const view = instance.current;
    if (!view || !runLanguage || running) return;
    setConsoleOpen(true);
    const code = view.state.doc.toString();
    if (runLanguage === "java" && !/static\s+void\s+main\s*\(/.test(code)) {
      setRunResult(undefined);
      setRunError("Para executar Java, o arquivo precisa de uma classe com public static void main(String[] args).");
      return;
    }
    // Em exercícios, o trecho editável roda dentro do arquivo completo.
    const full = context && (runLanguage === "javascript" || runLanguage === "typescript")
      ? `${context.before}${code}${context.after}` : code;
    setRunning(true);
    setRunError("");
    setRunResult(undefined);
    try {
      setRunResult(await api.runCode(full, runLanguage, stdin));
    } catch (caught) {
      setRunError(caught instanceof Error ? caught.message : "Não foi possível executar.");
    } finally {
      setRunning(false);
    }
  }

  useEffect(() => {
    const language = isPython ? python()
      : filename.endsWith(".java") ? java()
      : javascript({ typescript, jsx: /\.[jt]sx$/i.test(filename) });
    const support = script
      ? scriptEditorSupport(filename, typescript, () => actions.current.context)
      : null;
    const view = new EditorView({
      parent: host.current ?? undefined,
      state: EditorState.create({
        doc: initialCode.current,
        extensions: [
          basicSetup,
          appearance === "study" ? studyTheme : terminalTheme,
          EditorView.lineWrapping,
          syntaxHighlighting(appearance === "study" ? studySyntax : terminalSyntax),
          isC ? cSupport : language,
          ...(isPython ? [pythonLint] : []),
          ...(canFormat ? [completionKeys] : []),
          ...(support ? [
            language.language.data.of({ autocomplete: support.complete }),
            support.lint,
          ] : []),
          indentation.of(indentUnit.of("  ")),
          readonly.of(EditorState.readOnly.of(false)),
          EditorView.contentAttributes.of({ "aria-label": `Código de ${filename}`, spellcheck: "false" }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              setFormatError("");
              actions.current.onChange(update.state.doc.toString());
            }
          }),
          keymap.of([
            ...(appearance === "study" ? [indentWithTab] : []),
            ...(canFormat ? [{
              key: "Shift-Alt-f",
              run: () => { void actions.current.formatCode(); return true; },
            }] : []),
            { key: "Mod-Shift-Enter", run: () => { void actions.current.execute(); return true; } },
            { key: "Mod-Enter", run: () => { actions.current.onRun(); return true; } },
            { key: "Mod-s", run: () => { actions.current.onSave?.(); return Boolean(actions.current.onSave); } },
            { key: "Mod-'", run: () => { actions.current.onSubmit?.(); return Boolean(actions.current.onSubmit); } },
          ]),
        ],
      }),
    });
    instance.current = view;
    // O menu de contexto aciona estas ações pelo elemento do editor.
    editorActions.set(view.dom, {
      get format() { return actions.current.canFormat ? () => void actions.current.formatCode() : undefined; },
      get execute() { return actions.current.runLanguage ? () => void actions.current.execute() : undefined; },
      test: () => actions.current.onRun(),
      get submit() { return actions.current.onSubmit; },
      get save() { return actions.current.onSave; },
    });
    if (autoFocus) view.focus();
    return () => {
      instance.current = null;
      view.destroy();
      support?.dispose();
    };
  }, [filename, autoFocus, appearance, script, typescript, isPython, isC, canFormat]);

  useEffect(() => {
    instance.current?.dispatch({ effects: readonly.reconfigure(EditorState.readOnly.of(busy)) });
  }, [busy]);

  useEffect(() => {
    const unit = indent === "tab" ? "\t" : " ".repeat(Number(indent));
    instance.current?.dispatch({ effects: indentation.reconfigure(indentUnit.of(unit)) });
  }, [indent, filename, appearance, autoFocus]);

  async function formatCode() {
    const view = instance.current;
    if (!view || view.state.readOnly) return;
    const state = view.state;
    setFormatError("");
    try {
      const { formatted, cursorOffset } = script
        ? await formatScript(state, typescript, indent, Boolean(context))
        : await formatOtherLanguage(state, isPython ? "python" : isJava ? "java" : "c", indent, filename);
      if (instance.current !== view || view.state.readOnly || view.state.doc !== state.doc) return;
      if (formatted !== state.doc.toString()) {
        view.dispatch({
          changes: { from: 0, to: state.doc.length, insert: formatted },
          selection: { anchor: cursorOffset },
          userEvent: "input.format",
        });
      }
      view.focus();
    } catch {
      if (instance.current === view && view.state.doc === state.doc) {
        setFormatError("O código não pôde ser formatado. Confira a sintaxe e tente novamente.");
      }
    }
  }

  function changeIndent(command: (view: EditorView) => boolean, all = false) {
    const view = instance.current;
    if (!view || view.state.readOnly) return;
    if (all && view.state.selection.main.empty) {
      const cursor = view.state.selection.main.head;
      view.dispatch({ selection: { anchor: 0, head: view.state.doc.length } });
      command(view);
      view.dispatch({ selection: { anchor: Math.min(cursor, view.state.doc.length) } });
    } else command(view);
    view.focus();
  }

  return <>
    {(canFormat || runLanguage || appearance === "study") && <div className="study-editor-tools" aria-label="Ferramentas do editor">
      {runLanguage && <button type="button" disabled={busy || running} title="Ctrl + Shift + Enter"
        aria-keyshortcuts="Control+Shift+Enter" onClick={() => void execute()}>{running ? "Executando…" : "▶ Executar"}</button>}
      {runLanguage && <button type="button" aria-expanded={consoleOpen}
        onClick={() => setConsoleOpen((open) => !open)}>{consoleOpen ? "Ocultar console" : "Console"}</button>}
      {canFormat && <button type="button" disabled={busy} title="Shift + Alt + F" aria-keyshortcuts="Shift+Alt+F"
        onClick={() => void formatCode()}>Formatar código</button>}
      {appearance === "study" && <>
        <button type="button" disabled={busy} onClick={() => changeIndent(indentSelection, true)}>Reindentar</button>
        <button type="button" disabled={busy} onClick={() => changeIndent(indentLess)}>Diminuir recuo</button>
        <button type="button" disabled={busy} onClick={() => changeIndent(indentMore)}>Aumentar recuo</button>
        <label>Indentação <select value={indent} onChange={(event) => setIndent(event.target.value)}>
          <option value="2">2 espaços</option><option value="4">4 espaços</option><option value="tab">Tab</option>
        </select></label>
      </>}
    </div>}
    {formatError && <p className="terminal-message" role="alert">{formatError}</p>}
    <div className="forge-code-pad" ref={host} />
    {runLanguage && consoleOpen && <RunConsole stdin={stdin} onStdin={setStdin} busy={running} disabled={busy}
      result={runResult} error={runError} onRun={() => void execute()}
      onClear={() => { setRunResult(undefined); setRunError(""); }} />}
  </>;
}
