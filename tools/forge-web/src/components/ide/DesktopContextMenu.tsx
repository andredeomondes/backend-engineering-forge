import { indentSelection, redo, selectAll, undo } from "@codemirror/commands";
import { EditorView } from "@codemirror/view";
import { ArrowLeft, Clipboard, Copy, House, Indent, Redo2, ScanText, Undo2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function DesktopContextMenu({ onOpen, back }: { onOpen: (path: string) => void; back?: string }) {
  const anchor = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [popup, setPopup] = useState<{ x: number; y: number; editor: EditorView | null; text: string; target: Element }>();
  const [error, setError] = useState("");

  useEffect(() => {
    const app = anchor.current?.closest("main");
    function open(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.target.closest(".exercise-board")) return;
      event.preventDefault();
      const editorHost = event.target.closest(".cm-editor");
      const bounds = event.target.getBoundingClientRect();
      setPopup({ x: event.clientX || bounds.left, y: event.clientY || bounds.bottom,
        editor: editorHost ? EditorView.findFromDOM(editorHost as HTMLElement) : null,
        text: window.getSelection()?.toString() ?? "", target: event.target });
    }
    app?.addEventListener("contextmenu", open);
    return () => app?.removeEventListener("contextmenu", open);
  }, []);
  useEffect(() => {
    if (!popup || !menu.current) return;
    const element = menu.current;
    element.style.left = Math.max(4, Math.min(popup.x, innerWidth - element.offsetWidth - 4)) + "px";
    element.style.top = Math.max(4, Math.min(popup.y, innerHeight - element.offsetHeight - 4)) + "px";
    element.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus({ preventScroll: true });
    const outside = (event: PointerEvent) => { if (!element.contains(event.target as Node)) setPopup(undefined); };
    const resize = () => setPopup(undefined);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);
    return () => { window.removeEventListener("pointerdown", outside); window.removeEventListener("resize", resize); };
  }, [popup]);

  if (!popup) return <div ref={anchor} className="desktop-context-anchor">{error && <p className="desktop-context-error" role="alert">{error}</p>}</div>;
  const editor = popup.editor;
  const selection = editor?.state.selection.main;
  const text = editor && selection ? editor.state.sliceDoc(selection.from, selection.to) : popup.text;
  const editable = Boolean(editor && !editor.state.readOnly);
  const perform = (task: () => unknown) => {
    setPopup(undefined);
    setError("");
    void Promise.resolve().then(task).then(() => editor?.focus()).catch(() => setError("Não foi possível usar a área de transferência."));
  };

  return <div ref={anchor} className="desktop-context-anchor">
    {error && <p className="desktop-context-error" role="alert">{error}</p>}
    <div className="desktop-context-menu" ref={menu} role="menu" aria-label="Ações do ForgeOS" onKeyDown={(event) => {
      if (event.key === "Escape" || event.key === "Tab") {
        setPopup(undefined);
        if (event.key === "Escape") { event.preventDefault(); (popup.target as HTMLElement).focus?.(); }
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
        const direction = event.key === "ArrowDown" ? 1 : -1;
        buttons[(buttons.indexOf(document.activeElement as HTMLButtonElement) + direction + buttons.length) % buttons.length]?.focus();
      }
    }}>
      <button role="menuitem" type="button" disabled={!text} onClick={() => perform(() => navigator.clipboard.writeText(text))}><Copy size={15} /> Copiar</button>
      {editor && <>
        <button role="menuitem" type="button" disabled={!editable} onClick={() => perform(async () => {
          const value = await navigator.clipboard.readText();
          if (editor.dom.isConnected && !editor.state.readOnly) editor.dispatch(editor.state.replaceSelection(value));
        })}><Clipboard size={15} /> Colar</button>
        <button role="menuitem" type="button" onClick={() => perform(() => selectAll(editor))}><ScanText size={15} /> Selecionar tudo</button>
        <button role="menuitem" type="button" disabled={!editable} onClick={() => perform(() => indentSelection(editor))}><Indent size={15} /> Reindentar seleção</button>
        <button role="menuitem" type="button" disabled={!editable} onClick={() => perform(() => undo(editor))}><Undo2 size={15} /> Desfazer</button>
        <button role="menuitem" type="button" disabled={!editable} onClick={() => perform(() => redo(editor))}><Redo2 size={15} /> Refazer</button>
      </>}
      <button role="menuitem" type="button" disabled={!back} onClick={() => perform(() => back && onOpen(back))}><ArrowLeft size={15} /> Voltar</button>
      <button role="menuitem" type="button" onClick={() => perform(() => onOpen("/"))}><House size={15} /> Raiz do ForgeOS</button>
    </div>
  </div>;
}
