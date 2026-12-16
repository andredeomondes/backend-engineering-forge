import { indentSelection, redo, selectAll, undo } from "@codemirror/commands";
import { EditorView } from "@codemirror/view";
import {
  ArrowLeft,
  Clipboard,
  Code2,
  Copy,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  House,
  Indent,
  Keyboard,
  Link,
  ListChecks,
  Maximize2,
  Play,
  Redo2,
  RefreshCw,
  Route,
  Save,
  ScanText,
  Scissors,
  Search,
  Send,
  SunMoon,
  Undo2,
  WandSparkles,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { editorActions } from "../unit/editor-actions";

export type ContextAppActions = {
  palette: () => void;
  refresh: () => void;
  toggleTheme: () => void;
  shortcuts: () => void;
  focus?: () => void;
  light: boolean;
};

type Popup = {
  x: number;
  y: number;
  editor: EditorView | null;
  field: HTMLInputElement | HTMLTextAreaElement | null;
  text: string;
  link: string;
  path: string;
  target: Element;
};

type Item = {
  label: string;
  icon: ReactNode;
  run: () => unknown;
  keys?: string;
  disabled?: boolean;
};

const textField = (element: Element) =>
  element.closest<HTMLInputElement | HTMLTextAreaElement>(
    "textarea, input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button])",
  );

export function DesktopContextMenu({
  onOpen,
  back,
  app,
}: {
  onOpen: (path: string) => void;
  back?: string;
  app: ContextAppActions;
}) {
  const menu = useRef<HTMLDivElement>(null);
  const [popup, setPopup] = useState<Popup>();
  const [error, setError] = useState("");

  useEffect(() => {
    function open(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const target = event.target;
      if (
        !target.closest(".ide--desktop") ||
        target.closest(".exercise-board, .desktop-context-menu")
      )
        return;
      event.preventDefault();
      const editorHost = target.closest(".cm-editor");
      const field = editorHost ? null : textField(target);
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      const bounds = target.getBoundingClientRect();
      setError("");
      setPopup({
        x: event.clientX || bounds.left,
        y: event.clientY || bounds.bottom,
        editor: editorHost ? EditorView.findFromDOM(editorHost as HTMLElement) : null,
        field,
        text: window.getSelection()?.toString() ?? "",
        link: anchor && /^https?:/.test(anchor.href) ? anchor.href : "",
        path: target.closest<HTMLElement>("[data-path]")?.dataset.path ?? "",
        target,
      });
    }
    document.addEventListener("contextmenu", open);
    return () => document.removeEventListener("contextmenu", open);
  }, []);

  useEffect(() => {
    if (!popup || !menu.current) return;
    const element = menu.current;
    element.style.left =
      Math.max(4, Math.min(popup.x, innerWidth - element.offsetWidth - 4)) + "px";
    element.style.top =
      Math.max(4, Math.min(popup.y, innerHeight - element.offsetHeight - 4)) + "px";
    element
      .querySelector<HTMLButtonElement>("button:not(:disabled)")
      ?.focus({ preventScroll: true });
    const outside = (event: PointerEvent) => {
      if (!element.contains(event.target as Node)) setPopup(undefined);
    };
    const close = () => setPopup(undefined);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("resize", close);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", close);
      window.removeEventListener("blur", close);
    };
  }, [popup]);

  if (!popup)
    return error ? (
      <p className="desktop-context-error" role="alert">
        {error}
      </p>
    ) : null;

  const { editor, field } = popup;
  const selection = editor?.state.selection.main;
  const fieldText = field
    ? field.value.slice(field.selectionStart ?? 0, field.selectionEnd ?? 0)
    : "";
  const text =
    editor && selection
      ? editor.state.sliceDoc(selection.from, selection.to)
      : fieldText || popup.text;
  const editable = editor
    ? !editor.state.readOnly
    : Boolean(field && !field.readOnly && !field.disabled);
  const code = editor ? editorActions.get(editor.dom) : undefined;

  const perform = (task: () => unknown) => {
    setPopup(undefined);
    setError("");
    void Promise.resolve()
      .then(task)
      .then(() => (editor ?? field)?.focus())
      .catch(() => setError("Não foi possível usar a área de transferência."));
  };
  const insert = (value: string) => {
    if (editor) {
      if (editor.dom.isConnected && !editor.state.readOnly)
        editor.dispatch(editor.state.replaceSelection(value));
    } else if (field) {
      field.setRangeText(
        value,
        field.selectionStart ?? field.value.length,
        field.selectionEnd ?? field.value.length,
        "end",
      );
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  const groups: Item[][] = [];
  if (code)
    groups.push(
      [
        code.submit && {
          label: "Enviar submissão",
          icon: <Send size={15} />,
          keys: "Ctrl '",
          run: code.submit,
        },
        {
          label: "Rodar testes",
          icon: <FlaskConical size={15} />,
          keys: "Ctrl Enter",
          run: code.test,
        },
        code.execute && {
          label: "Executar no console",
          icon: <Play size={15} />,
          keys: "Ctrl Shift Enter",
          run: code.execute,
        },
        code.format && {
          label: "Formatar código",
          icon: <WandSparkles size={15} />,
          keys: "Shift Alt F",
          run: code.format,
        },
        code.save && {
          label: "Salvar",
          icon: <Save size={15} />,
          keys: "Ctrl S",
          run: code.save,
        },
      ].filter(Boolean) as Item[],
    );
  const clipboard: Item[] = [];
  if (editable && text)
    clipboard.push({
      label: "Recortar",
      icon: <Scissors size={15} />,
      keys: "Ctrl X",
      run: async () => {
        await navigator.clipboard.writeText(text);
        insert("");
      },
    });
  clipboard.push({
    label: "Copiar",
    icon: <Copy size={15} />,
    keys: "Ctrl C",
    disabled: !text,
    run: () => navigator.clipboard.writeText(text),
  });
  if (editor || field) {
    clipboard.push({
      label: "Colar",
      icon: <Clipboard size={15} />,
      keys: "Ctrl V",
      disabled: !editable,
      run: async () => insert(await navigator.clipboard.readText()),
    });
    clipboard.push({
      label: "Selecionar tudo",
      icon: <ScanText size={15} />,
      keys: "Ctrl A",
      run: () => (editor ? selectAll(editor) : field?.select()),
    });
  }
  if (text && !editor && !field)
    clipboard.push({
      label: `Buscar “${text.trim().slice(0, 24)}${text.trim().length > 24 ? "…" : ""}”`,
      icon: <Search size={15} />,
      run: app.palette,
    });
  groups.push(clipboard);
  if (editor)
    groups.push([
      {
        label: "Reindentar seleção",
        icon: <Indent size={15} />,
        disabled: !editable,
        run: () => indentSelection(editor),
      },
      {
        label: "Desfazer",
        icon: <Undo2 size={15} />,
        keys: "Ctrl Z",
        disabled: !editable,
        run: () => undo(editor),
      },
      {
        label: "Refazer",
        icon: <Redo2 size={15} />,
        keys: "Ctrl Y",
        disabled: !editable,
        run: () => redo(editor),
      },
    ]);
  if (popup.path)
    groups.push([
      { label: "Abrir", icon: <ExternalLink size={15} />, run: () => onOpen(popup.path) },
    ]);
  if (popup.link)
    groups.push([
      {
        label: "Abrir link no navegador",
        icon: <ExternalLink size={15} />,
        run: () => window.open(popup.link, "_blank", "noreferrer"),
      },
      {
        label: "Copiar link",
        icon: <Link size={15} />,
        run: () => navigator.clipboard.writeText(popup.link),
      },
    ]);
  groups.push([
    { label: "Hoje", icon: <House size={15} />, keys: "1", run: () => onOpen("/") },
    {
      label: "Trilha",
      icon: <Route size={15} />,
      keys: "2",
      run: () => onOpen("/trilha"),
    },
    {
      label: "Praticar",
      icon: <Code2 size={15} />,
      keys: "3",
      run: () => onOpen("/unidade"),
    },
    {
      label: "Projetos",
      icon: <FolderGit2 size={15} />,
      keys: "4",
      run: () => onOpen("/projetos"),
    },
    {
      label: "Algoritmos (DSA)",
      icon: <ListChecks size={15} />,
      run: () => onOpen("/algoritmos"),
    },
  ]);
  groups.push(
    [
      {
        label: "Voltar",
        icon: <ArrowLeft size={15} />,
        disabled: !back,
        run: () => back && onOpen(back),
      },
      {
        label: "Buscar conteúdo",
        icon: <Search size={15} />,
        keys: "Ctrl K",
        run: app.palette,
      },
      { label: "Recarregar tela", icon: <RefreshCw size={15} />, run: app.refresh },
      app.focus && {
        label: "Modo foco no exercício",
        icon: <Maximize2 size={15} />,
        run: app.focus,
      },
      {
        label: app.light ? "Tema escuro" : "Tema claro",
        icon: <SunMoon size={15} />,
        run: app.toggleTheme,
      },
      {
        label: "Atalhos do teclado",
        icon: <Keyboard size={15} />,
        keys: "?",
        run: app.shortcuts,
      },
    ].filter(Boolean) as Item[],
  );

  return (
    <div
      className="desktop-context-menu"
      ref={menu}
      role="menu"
      aria-label="Ações do ForgeOS"
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key === "Escape" || event.key === "Tab") {
          setPopup(undefined);
          if (event.key === "Escape") {
            event.preventDefault();
            (popup.target as HTMLElement).focus?.();
          }
        }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const buttons = [
            ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button:not(:disabled)",
            ),
          ];
          const direction = event.key === "ArrowDown" ? 1 : -1;
          buttons[
            (buttons.indexOf(document.activeElement as HTMLButtonElement) +
              direction +
              buttons.length) %
              buttons.length
          ]?.focus();
        }
      }}
    >
      {groups
        .filter((group) => group.length)
        .map((group, index) => (
          <div key={index} role="group" className="desktop-context-group">
            {group.map((item) => (
              <button
                key={item.label}
                role="menuitem"
                type="button"
                disabled={item.disabled}
                onClick={() => perform(item.run)}
              >
                {item.icon} <span>{item.label}</span>
                {item.keys && <kbd>{item.keys}</kbd>}
              </button>
            ))}
          </div>
        ))}
    </div>
  );
}
