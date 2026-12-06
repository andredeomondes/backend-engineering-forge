import { useLayoutEffect, useRef, useState } from "react";

import { Search } from "lucide-react";

import { paletteCommands } from "../../lib/ide-status";

type Result = { id: string; label: string; path: string; category?: string };
type Props = { open: boolean; onClose: () => void; onOpen: (path: string) => void; studyResults?: Result[] };
const searchable = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Montada só quando aberta: busca e seleção recomeçam a cada abertura. */
export function CommandPalette(props: Props) {
  return props.open ? <Palette {...props} /> : null;
}

function Palette({ onClose, onOpen, studyResults }: Props) {
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const navigated = useRef(false);
  useLayoutEffect(() => {
    const trigger = document.activeElement;
    field.current?.focus();
    return () => {
      if (!navigated.current && trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, []);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const needle = searchable(query.trim());
  const entries: Result[] = studyResults ?? paletteCommands();
  const commands = entries.filter(({ label, path }) =>
    needle ? needle.split(/\s+/).every((word) => searchable(label + " " + path).includes(word)) : true,
  ).slice(0, studyResults ? 40 : undefined);
  const pick = (index: number) => {
    const command = commands[index];
    if (!command) return;
    navigated.current = true;
    onOpen(command.path);
    onClose();
  };
  function move(delta: number) {
    const next = Math.max(0, Math.min(selected + delta, commands.length - 1));
    setSelected(next);
    list.current?.querySelectorAll('[role="option"]')[next]?.scrollIntoView({ block: "nearest" });
  }
  return (
    <div className="ide-palette-backdrop" onMouseDown={onClose}>
      <div className="ide-palette" role="dialog" aria-modal="true" aria-label={studyResults ? "Buscar conteúdo" : "Paleta de comandos"} onMouseDown={(event) => event.stopPropagation()}>
        <input ref={field} name="study-search" autoComplete="off" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="forge-command-results" aria-activedescendant={commands[selected] ? "forge-command-result-" + selected : undefined} value={query} placeholder={studyResults ? "Buscar aulas, unidades e projetos…" : "Ir para…"} aria-label={studyResults ? "Pesquisar no ForgeOS" : "Filtrar comandos"}
          onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
          onKeyDown={(event) => {
            if (event.key === "Escape") onClose();
            else if (event.key === "Tab") event.preventDefault();
            else if (event.key === "ArrowDown") { event.preventDefault(); move(1); }
            else if (event.key === "ArrowUp") { event.preventDefault(); move(-1); }
            else if (event.key === "Enter") pick(selected);
          }} />
        <ul ref={list} id="forge-command-results" role="listbox" aria-label={studyResults ? "Resultados" : "Comandos"}>
          {commands.map((command, index) => <li key={command.id} id={"forge-command-result-" + index} role="option" aria-selected={index === selected}
            className={index === selected ? "is-selected" : undefined} onMouseEnter={() => setSelected(index)} onClick={() => pick(index)}>
            {studyResults && <Search size={14} />}<span>{command.label}</span>
            {studyResults ? <small>{command.category}</small> : <code>{command.path}</code>}</li>)}
          {!commands.length ? <li className="ide-muted">{studyResults ? "Nenhum conteúdo encontrado." : "Nenhum comando."}</li> : null}
        </ul>
      </div>
    </div>
  );
}
