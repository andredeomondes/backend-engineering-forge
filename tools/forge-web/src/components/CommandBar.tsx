import { FitAddon } from "@xterm/addon-fit";
import { Terminal as Xterm } from "@xterm/xterm";
import { ChevronDown, ChevronUp, Terminal } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "@xterm/xterm/css/xterm.css";

import { directoryCompletionInput, parseForgeCommand, pathCompletion, routes, type ForgeCommand } from "../lib/forge-commands";

const DirectoryMenuInk = lazy(async () => ({ default: (await import("./DirectoryMenuInk")).DirectoryMenuInk }));
const directoryMenuId = "forge-directory-options";
const visibleDirectories = 5;
type DirectoryMenu = { parent: string; choices: string[]; selected: number };

type Props = {
  location: string;
  onNavigate: (command: ForgeCommand) => string | void | Promise<string | void>;
  onComplete: (input: string) => Promise<string[]>;
};

const suggestions = ["help", "man", "ls", "pwd", "clear", "history", "tabs", "tab", "exit", "cd", "cat", "dia", "edit", "write", "test", "check", "uncheck", "reflect", "start", ...routes];
const help = [
  "+--[ MANUAL DO FORGEOS ]--+",
  "ls [-al] [caminho]  lista diretórios e itens",
  "cd /unidade/js-01   abre o diretório da unidade",
  "cd .. | cd ~ | cd - sobe, volta ao início ou alterna",
  "tabs | tab 2 | exit lista, troca ou fecha abas",
  "edit | write | test abre, salva ou testa a tentativa",
  "cat enunciado       lê o arquivo virtual do exercício",
  "pwd | clear | history   utilitários da sessão",
  "check | uncheck [item]  registra ou desfaz uma marca",
  "man cd | cd /linux      manual e práticas de terminal",
  "cd + Tab abre o menu de pastas. ↑/↓ escolhe e Enter abre.",
  "Tab completa comandos. ↑/↓ percorre histórico fora do menu.",
  "Ctrl+A/E move o cursor. Ctrl+L limpa. Esc libera foco.",
];

export function CommandBar({ location, onNavigate, onComplete }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const terminal = useRef<Xterm | null>(null);
  const renderPrompt = useRef<() => void>(() => {});
  const actions = useRef({ location, onNavigate, onComplete });
  const [expanded, setExpanded] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [directoryMenu, setDirectoryMenu] = useState<DirectoryMenu>();

  useEffect(() => {
    const moved = actions.current.location !== location;
    actions.current = { location, onNavigate, onComplete };
    if (moved) renderPrompt.current();
  }, [location, onNavigate, onComplete]);

  useEffect(() => {
    if (!host.current) return;
    const root = host.current;
    const term = new Xterm({
      cursorBlink: false, cursorStyle: "block", scrollback: 1200,
      screenReaderMode: true, fontFamily: "Consolas, monospace",
      fontSize: 13, lineHeight: 1.18, rows: 3,
      theme: { background: "#101010", foreground: "#f2f2f2", cursor: "#fff", cursorAccent: "#101010", selectionBackground: "#555" },
    });
    const addon = new FitAddon();
    term.loadAddon(addon);
    term.open(root);
    term.textarea?.setAttribute("aria-label", "Comando do Forge");
    terminal.current = term;
    addon.fit();

    let line = "";
    let cursor = 0;
    let historyIndex = 0;
    let busy = false;
    let submitWhenReady = false;
    let disposed = false;
    let completionRequest = 0;
    let menu: DirectoryMenu | undefined;
    const history: string[] = [];

    function redraw() {
      if (busy || disposed) return;
      const available = Math.max(8, term.cols - 1);
      const location = actions.current.location;
      const path = location === "/" ? "~" : "~" + location;
      const segment = path.length + 13 > available ? "…" + path.slice(-Math.max(4, available - 15)) : path;
      const prefix = `❯ ${segment} `;
      const capacity = Math.max(1, available - prefix.length);
      const offset = Math.max(0, cursor - capacity + 1);
      const visible = line.slice(offset, offset + capacity);
      const column = prefix.length + cursor - offset + 1;
      term.write(`\r\u001b[2K\u001b[1;38;2;167;223;160m❯ \u001b[38;2;157;202;221m${segment}\u001b[0m ${visible}\u001b[${column}G`);
    }
    renderPrompt.current = redraw;

    function print(message: string) {
      setAnnouncement(message);
      for (const row of message.split("\n")) {
        term.writeln(row.replace(/\p{Cc}/gu, ""));
      }
    }

    function showMenu(next?: DirectoryMenu) {
      menu = next;
      setDirectoryMenu(next);
      if (next?.choices.length) {
        term.textarea?.setAttribute("aria-controls", directoryMenuId);
        term.textarea?.setAttribute("aria-activedescendant", `${directoryMenuId}-${next.selected}`);
      } else {
        term.textarea?.removeAttribute("aria-controls");
        term.textarea?.removeAttribute("aria-activedescendant");
      }
    }

    async function completeLine() {
      if (cursor !== line.length || busy) return;
      const request = ++completionRequest;
      const original = line;
      const location = actions.current.location;
      const directoryInput = directoryCompletionInput(original);
      const entries = directoryInput || original.trim().includes(" ") || original.endsWith(" ")
        ? await actions.current.onComplete(directoryInput ?? original)
        : suggestions.filter((candidate) => candidate.startsWith(original.toLowerCase()));
      if (disposed || busy || request !== completionRequest || line !== original ||
        cursor !== line.length || actions.current.location !== location) return;
      const matches = [...new Set(entries)];
      if (directoryInput) {
        const parent = pathCompletion(directoryInput, location)?.parent ?? location;
        showMenu({ parent, choices: matches, selected: 0 });
        setAnnouncement(matches.length ? `${matches.length} pastas. Use as setas para escolher.` : "Nenhuma pasta correspondente.");
        return;
      }
      if (!matches.length) return;
      if (matches.length === 1) {
        line = matches[0] + (matches[0].endsWith("/") ? "" : " ");
      } else {
        let common = matches[0];
        while (common && !matches.every((match) => match.startsWith(common))) common = common.slice(0, -1);
        if (common.length > original.length) line = common;
        else {
          term.write("\r\n");
          setExpanded(true);
          const names = matches.slice(0, 24).map((match) => match.split(/\s+/).at(-1));
          print(names.join("  ") + (matches.length > names.length ? `\n… mais ${matches.length - names.length} opções` : ""));
        }
      }
      cursor = line.length;
      redraw();
    }

    async function submit() {
      completionRequest += 1;
      const request = line.trim();
      term.write("\r\n");
      line = "";
      cursor = 0;
      if (!request) { redraw(); return; }
      if (history.at(-1) !== request) history.push(request);
      if (history.length > 60) history.shift();
      historyIndex = history.length;
      const command = parseForgeCommand(request);
      busy = true;
      try {
        if (command.kind === "help") { setExpanded(true); print(help.join("\n")); }
        else if (command.kind === "pwd") print(actions.current.location);
        else if (command.kind === "history") { setExpanded(true); print(history.slice(-10).map((item, index) => `${Math.max(1, history.length - 9) + index}  ${item}`).join("\n")); }
        else if (command.kind === "clear") { term.clear(); term.write("\u001b[2J\u001b[H"); setAnnouncement(""); }
        else if (command.kind === "error") print(command.message);
        else {
          const result = await actions.current.onNavigate(command);
          if (result) {
            if (result.includes("\n") || command.kind === "list" || command.kind === "tabs") setExpanded(true);
            print(result);
          } else if (command.kind === "cd" || command.kind === "tab" || command.kind === "edit") {
            setExpanded(false);
          }
        }
      } catch (error) {
        if (!disposed) print(error instanceof Error ? error.message : "Comando indisponível.");
      } finally {
        busy = false;
        if (submitWhenReady && !disposed) {
          submitWhenReady = false;
          void submit();
        } else redraw();
      }
    }

    const input = term.onData((data) => {
      completionRequest += 1;
      if (menu) showMenu();
      if (data === "\r") {
        if (busy) submitWhenReady = true;
        else void submit();
        return;
      }
      if (data === "\u001b") { term.blur(); return; }
      if (data === "\u001b[A" || data === "\u001b[B") {
        historyIndex = Math.max(0, Math.min(history.length, historyIndex + (data.endsWith("A") ? -1 : 1)));
        line = history[historyIndex] ?? "";
        cursor = line.length;
      } else if (data === "\u001b[D") cursor = Math.max(0, cursor - 1);
      else if (data === "\u001b[C") cursor = Math.min(line.length, cursor + 1);
      else if (data === "\u0001" || data === "\u001b[H") cursor = 0;
      else if (data === "\u0005" || data === "\u001b[F") cursor = line.length;
      else if (data === "\u001b[3~") line = line.slice(0, cursor) + line.slice(cursor + 1);
      else if (data === "\u007f" || data === "\b") {
        if (cursor > 0) { line = line.slice(0, cursor - 1) + line.slice(cursor); cursor -= 1; }
      } else if (data === "\u0003") { term.write("^C\r\n"); line = ""; cursor = 0; submitWhenReady = false; }
      else if (data === "\u0015") { line = line.slice(cursor); cursor = 0; }
      else if (data === "\u000c") { term.clear(); term.write("\u001b[2J\u001b[H"); }
      else if (!data.startsWith("\u001b")) {
        const insert = data.replace(/[\r\n]+/g, " ").replace(/[^\p{L}\p{N} ._,:;!?~/'"@&$()+=-]/gu, "").slice(0, 240 - line.length);
        line = line.slice(0, cursor) + insert + line.slice(cursor);
        cursor += insert.length;
      }
      redraw();
    });

    term.attachCustomKeyEventHandler((event) => {
      if (event.type !== "keydown") return true;
      if (menu) {
        const { choices, selected } = menu;
        if (event.key === "Escape" || (!choices.length && event.key === "Enter")) {
          event.preventDefault();
          showMenu();
          return false;
        }
        if (choices.length && (event.key === "Tab" || event.key === "ArrowUp" || event.key === "ArrowDown")) {
          event.preventDefault();
          const step = event.key === "ArrowUp" || (event.key === "Tab" && event.shiftKey) ? -1 : 1;
          showMenu({ ...menu, selected: (selected + step + choices.length) % choices.length });
          return false;
        }
        if (choices.length && (event.key === "ArrowRight" || event.key === "Enter")) {
          event.preventDefault();
          line = choices[selected];
          cursor = line.length;
          showMenu();
          redraw();
          if (event.key === "Enter") void submit();
          else void completeLine();
          return false;
        }
      }
      if (event.key === "Tab") {
        if (!event.shiftKey) {
          event.preventDefault();
          void completeLine();
        }
        return false;
      }
      return true;
    });
    function focusShortcut(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        term.focus();
      }
    }
    window.addEventListener("keydown", focusShortcut);
    const observer = new ResizeObserver(() => { addon.fit(); redraw(); });
    observer.observe(root);
    void document.fonts.load('13px "JetBrains Mono Variable"').then(() => {
      if (!disposed) {
        term.options.fontFamily = '"JetBrains Mono Variable", Consolas, monospace';
        addon.fit();
        redraw();
      }
    }).catch(() => {});
    term.writeln("Digite cd e pressione Tab.");
    redraw();
    term.focus();

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("keydown", focusShortcut);
      input.dispose();
      term.dispose();
      terminal.current = null;
      renderPrompt.current = () => {};
    };
  }, []);

  function toggle() {
    setExpanded((value) => !value);
    terminal.current?.focus();
  }

  const selected = directoryMenu?.selected ?? 0;
  const count = directoryMenu?.choices.length ?? 0;
  const offset = Math.max(0, Math.min(selected - Math.floor(visibleDirectories / 2), count - visibleDirectories));
  const entries = directoryMenu?.choices.slice(offset, offset + visibleDirectories).map((choice, index) => ({
    label: choice.match(/(?:^|\/|\s)([^/\s]+\/)$/)?.[1] ?? choice.trim(),
    selected: offset + index === selected,
  })) ?? [];

  return (
    <div className={`forge-command ${expanded ? "is-expanded" : ""}`}>
      {directoryMenu ? (
        <div className="forge-directory-menu">
          <div className="forge-directory-heading"><strong>Pastas em {directoryMenu.parent}</strong>{count ? <span>{selected + 1}/{count}</span> : null}</div>
          {count ? (
            <>
              <div className="sr-only" id={directoryMenuId} role="listbox" aria-label="Pastas disponíveis">
                {entries.map(({ label, selected: active }, index) => <div key={label} id={`${directoryMenuId}-${offset + index}`} role="option" aria-selected={active} aria-posinset={offset + index + 1} aria-setsize={count}>{label}</div>)}
              </div>
              <div className="forge-directory-visual" inert aria-hidden="true">
                <Suspense fallback={<pre>{entries.map(({ label, selected: active }) => `${active ? " › " : "   "}${label}`).join("\n")}</pre>}>
                  <DirectoryMenuInk entries={entries} />
                </Suspense>
              </div>
              <div className="forge-directory-keys">↑↓ ou Tab escolher <span>↵ abrir</span> <span>→ explorar</span> <span>Esc cancelar</span></div>
            </>
          ) : <p className="forge-directory-empty">Nenhuma pasta correspondente.</p>}
        </div>
      ) : null}
      <div className="forge-command-title">
        <span><Terminal size={14} aria-hidden="true" /> forge@local</span>
        <div>
          <kbd>Ctrl K</kbd>
          <button type="button" onClick={toggle} aria-expanded={expanded} aria-controls="forge-shell" aria-label={expanded ? "Recolher terminal" : "Expandir terminal"}>
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
      </div>
      <div id="forge-shell" className="forge-command-emulator" ref={host} />
      <p className="sr-only" aria-live="polite">{announcement}</p>
    </div>
  );
}
