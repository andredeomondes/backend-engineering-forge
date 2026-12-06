import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { syntaxTree } from "@codemirror/language";
import { type Extension, type Range } from "@codemirror/state";
import {
  Decoration,
  type DecorationSet,
  EditorView,
  keymap,
  placeholder,
  ViewPlugin,
  type ViewUpdate,
} from "@codemirror/view";
import { useEffect, useRef } from "react";

const hidden = Decoration.replace({});
const lineClass = (name: string) => Decoration.line({ class: name });

/**
 * Edição estilo Notion: o texto continua sendo Markdown, mas títulos, ênfase, citações e
 * código aparecem formatados. Os marcadores (#, **, `) só ficam visíveis onde o cursor está.
 */
function livePreview(view: EditorView): DecorationSet {
  const { state } = view;
  const decorations: Range<Decoration>[] = [];
  const head = state.selection.main;
  const activeLines = new Set<number>();
  for (const range of state.selection.ranges) {
    const first = state.doc.lineAt(range.from).number;
    const last = state.doc.lineAt(range.to).number;
    for (let line = first; line <= last; line++) activeLines.add(line);
  }
  const touches = (from: number, to: number) => head.from <= to && head.to >= from;

  syntaxTree(state).iterate({
    enter: (node) => {
      const name = node.name;
      const heading = /^ATXHeading([1-6])$/.exec(name);
      if (heading) {
        decorations.push(
          lineClass(`cm-md-h cm-md-h${heading[1]}`).range(
            state.doc.lineAt(node.from).from,
          ),
        );
      } else if (name === "Blockquote" || name === "FencedCode") {
        const cls = name === "Blockquote" ? "cm-md-quote" : "cm-md-fence";
        for (
          let n = state.doc.lineAt(node.from).number;
          n <= state.doc.lineAt(node.to).number;
          n++
        ) {
          decorations.push(lineClass(cls).range(state.doc.line(n).from));
        }
      } else if (name === "HorizontalRule") {
        decorations.push(lineClass("cm-md-rule").range(state.doc.lineAt(node.from).from));
      } else if (name === "HeaderMark") {
        const line = state.doc.lineAt(node.from);
        if (!activeLines.has(line.number) && node.to < line.to) {
          decorations.push(hidden.range(node.from, node.to + 1));
        }
      } else if (name === "QuoteMark") {
        const line = state.doc.lineAt(node.from);
        if (!activeLines.has(line.number))
          decorations.push(hidden.range(node.from, Math.min(node.to + 1, line.to)));
      } else if (
        name === "EmphasisMark" ||
        (name === "CodeMark" && node.node.parent?.name === "InlineCode")
      ) {
        const parent = node.node.parent;
        if (parent && !touches(parent.from, parent.to))
          decorations.push(hidden.range(node.from, node.to));
      } else if (name === "StrongEmphasis") {
        decorations.push(
          Decoration.mark({ class: "cm-md-strong" }).range(node.from, node.to),
        );
      } else if (name === "Emphasis") {
        decorations.push(
          Decoration.mark({ class: "cm-md-em" }).range(node.from, node.to),
        );
      } else if (name === "InlineCode") {
        decorations.push(
          Decoration.mark({ class: "cm-md-code" }).range(node.from, node.to),
        );
      } else if (name === "Strikethrough") {
        decorations.push(
          Decoration.mark({ class: "cm-md-strike" }).range(node.from, node.to),
        );
      } else if (name === "ListMark") {
        decorations.push(
          Decoration.mark({ class: "cm-md-list" }).range(node.from, node.to),
        );
      }
    },
  });
  return Decoration.set(decorations, true);
}

const livePreviewPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;
    constructor(view: EditorView) {
      this.decorations = livePreview(view);
    }
    update(update: ViewUpdate) {
      if (update.docChanged || update.selectionSet || update.viewportChanged) {
        this.decorations = livePreview(update.view);
      }
    }
  },
  { decorations: (plugin) => plugin.decorations },
);

const theme = EditorView.theme({
  "&": { background: "transparent", color: "var(--foreground)", fontSize: "16px" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": {
    fontFamily: "var(--desktop-prose)",
    lineHeight: "1.75",
    overflow: "auto",
  },
  ".cm-content": { padding: "16px 20px", caretColor: "var(--green)", maxWidth: "78ch" },
  ".cm-line": { padding: "0" },
  ".cm-cursor": { borderLeftColor: "var(--green)" },
  ".cm-selectionBackground, &.cm-focused .cm-selectionBackground": {
    background: "color-mix(in srgb, var(--green) 28%, transparent)",
  },
  ".cm-placeholder": { color: "var(--muted)" },
  ".cm-md-h": { fontWeight: "700", lineHeight: "1.3", paddingTop: "0.5em" },
  ".cm-md-h1": { fontSize: "1.8em", letterSpacing: "-0.02em" },
  ".cm-md-h2": { fontSize: "1.45em", letterSpacing: "-0.01em" },
  ".cm-md-h3": { fontSize: "1.2em" },
  ".cm-md-h4, .cm-md-h5, .cm-md-h6": { fontSize: "1.05em" },
  ".cm-md-strong": { fontWeight: "700" },
  ".cm-md-em": { fontStyle: "italic" },
  ".cm-md-strike": { textDecoration: "line-through", color: "var(--muted)" },
  ".cm-md-code": {
    fontFamily: "var(--desktop-mono)",
    fontSize: "0.88em",
    background: "var(--glass-raised)",
    borderRadius: "4px",
    padding: "0.1em 0.3em",
  },
  ".cm-md-list": { color: "var(--green)", fontWeight: "700" },
  ".cm-md-quote": {
    borderLeft: "3px solid var(--green)",
    paddingLeft: "14px !important",
    color: "var(--muted)",
  },
  ".cm-md-fence": {
    fontFamily: "var(--desktop-mono)",
    fontSize: "0.88em",
    background: "color-mix(in srgb, var(--base) 82%, black)",
    paddingLeft: "12px !important",
  },
  ".cm-md-rule": { borderBottom: "1px solid var(--line)" },
});

const extensions: Extension[] = [
  history(),
  keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
  markdown({ base: markdownLanguage }),
  EditorView.lineWrapping,
  livePreviewPlugin,
  theme,
  placeholder(
    "Digite como no Notion: # título, ## subtítulo, - lista, 1. numerada, > citação, **negrito**, `código`, ``` bloco",
  ),
];

/** Editor de Markdown com formatação ao vivo. Controlado só na montagem; use `key` para trocar de documento. */
export default function MarkdownEditor({
  initial,
  onChange,
  maxLength = 20000,
}: {
  initial: string;
  onChange: (value: string) => void;
  maxLength?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  });

  useEffect(() => {
    if (!host.current) return;
    const view = new EditorView({
      parent: host.current,
      doc: initial,
      extensions: [
        ...extensions,
        EditorView.inputHandler.of(
          (v, from, to, text) =>
            v.state.doc.length - (to - from) + text.length > maxLength,
        ),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) change.current(update.state.doc.toString());
        }),
      ],
    });
    return () => view.destroy();
    // O documento inicial só vale na montagem; trocar de página remonta o componente.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="theory-editor" ref={host} />;
}
