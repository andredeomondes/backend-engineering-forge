import { indentMore, indentLess, indentSelection, indentWithTab } from "@codemirror/commands";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { HighlightStyle, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { useEffect, useRef, useState } from "react";

const readonly = new Compartment();
const indentation = new Compartment();
const terminalSyntax = HighlightStyle.define([
  { tag: [tags.keyword, tags.operator], color: "#fff", fontWeight: "bold" },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: "#aaa", fontStyle: "italic" },
  { tag: [tags.string, tags.number, tags.bool, tags.null], color: "#ccc" },
  { tag: [tags.typeName, tags.className], color: "#fff", textDecoration: "underline" },
  { tag: tags.invalid, color: "#fff", textDecoration: "wavy underline" },
]);
const terminalTheme = EditorView.theme({
  "&": { color: "#f5f5f5", backgroundColor: "#111" },
  ".cm-content": { caretColor: "#fff", fontFamily: "var(--font-read)" },
  ".cm-gutters": { color: "#b0b0b0", backgroundColor: "#171717", borderRight: "1px solid #434343" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "#242424" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "#fff" },
  "&.cm-focused": { outline: "2px solid #ededed", outlineOffset: "-2px" },
}, { dark: true });

const studyTheme = EditorView.theme({
  "&": { color: "var(--foreground)", backgroundColor: "transparent" },
  ".cm-content": { caretColor: "var(--green)", fontFamily: "var(--font-read)" },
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
  onChange: (value: string) => void;
  onRun: () => void;
  onSave?: () => void;
};

export function CodePad({ filename, initial, busy, autoFocus = false, appearance, onChange, onRun, onSave }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<EditorView>(null);
  const initialCode = useRef(initial);
  const [indent, setIndent] = useState("2");
  const actions = useRef({ onChange, onRun, onSave });
  useEffect(() => {
    actions.current = { onChange, onRun, onSave };
  }, [onChange, onRun, onSave]);

  useEffect(() => {
    const view = new EditorView({
      parent: host.current ?? undefined,
      state: EditorState.create({
        doc: initialCode.current,
        extensions: [
          basicSetup,
          appearance === "study" ? studyTheme : terminalTheme,
          EditorView.lineWrapping,
          syntaxHighlighting(appearance === "study" ? studySyntax : terminalSyntax),
          filename.endsWith(".py") ? python() : filename.endsWith(".java") ? java() : javascript({ typescript: filename.endsWith(".ts") }),
          indentation.of(indentUnit.of("  ")),
          readonly.of(EditorState.readOnly.of(false)),
          EditorView.contentAttributes.of({ "aria-label": `Código de ${filename}`, spellcheck: "false" }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) actions.current.onChange(update.state.doc.toString());
          }),
          keymap.of([
            ...(appearance === "study" ? [indentWithTab] : []),
            { key: "Mod-Enter", run: () => { actions.current.onRun(); return true; } },
            { key: "Mod-s", run: () => { actions.current.onSave?.(); return Boolean(actions.current.onSave); } },
          ]),
        ],
      }),
    });
    instance.current = view;
    if (autoFocus) view.focus();
    return () => { instance.current = null; view.destroy(); };
  }, [filename, autoFocus, appearance]);

  useEffect(() => {
    instance.current?.dispatch({ effects: readonly.reconfigure(EditorState.readOnly.of(busy)) });
  }, [busy]);

  useEffect(() => {
    const unit = indent === "tab" ? "\t" : " ".repeat(Number(indent));
    instance.current?.dispatch({ effects: indentation.reconfigure(indentUnit.of(unit)) });
  }, [indent, filename, appearance, autoFocus]);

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
    {appearance === "study" && <div className="study-editor-tools" aria-label="Formatação de código">
      <button type="button" disabled={busy} onClick={() => changeIndent(indentSelection, true)}>Reindentar</button>
      <button type="button" disabled={busy} onClick={() => changeIndent(indentLess)}>Diminuir recuo</button>
      <button type="button" disabled={busy} onClick={() => changeIndent(indentMore)}>Aumentar recuo</button>
      <label>Indentação <select value={indent} onChange={(event) => setIndent(event.target.value)}>
        <option value="2">2 espaços</option><option value="4">4 espaços</option><option value="tab">Tab</option>
      </select></label>
    </div>}
    <div className="forge-code-pad" ref={host} />
  </>;
}
