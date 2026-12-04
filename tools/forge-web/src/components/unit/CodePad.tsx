import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { useEffect, useRef } from "react";

const readonly = new Compartment();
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

type Props = {
  filename: string;
  initial: string;
  busy: boolean;
  autoFocus?: boolean;
  onChange: (value: string) => void;
  onRun: () => void;
  onSave?: () => void;
};

export function CodePad({ filename, initial, busy, autoFocus = false, onChange, onRun, onSave }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<EditorView>(null);
  const initialCode = useRef(initial);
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
          terminalTheme,
          EditorView.lineWrapping,
          syntaxHighlighting(terminalSyntax),
          ...(filename.endsWith(".py") ? [] : [filename.endsWith(".java") ? java() : javascript({ typescript: filename.endsWith(".ts") })]),
          readonly.of(EditorState.readOnly.of(false)),
          EditorView.contentAttributes.of({ "aria-label": `Código de ${filename}`, spellcheck: "false" }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) actions.current.onChange(update.state.doc.toString());
          }),
          keymap.of([
            { key: "Mod-Enter", run: () => { actions.current.onRun(); return true; } },
            { key: "Mod-s", run: () => { actions.current.onSave?.(); return Boolean(actions.current.onSave); } },
          ]),
        ],
      }),
    });
    instance.current = view;
    if (autoFocus) view.focus();
    return () => { instance.current = null; view.destroy(); };
  }, [filename, autoFocus]);

  useEffect(() => {
    instance.current?.dispatch({ effects: readonly.reconfigure(EditorState.readOnly.of(busy)) });
  }, [busy]);

  return <div className="forge-code-pad" ref={host} />;
}
