import { useState } from "react";

import { paletteCommands } from "../../lib/ide-status";

type Props = { open: boolean; onClose: () => void; onOpen: (path: string) => void };

/** Montada só quando aberta: busca e seleção recomeçam a cada abertura. */
export function CommandPalette(props: Props) {
  return props.open ? <Palette {...props} /> : null;
}

function Palette({ onClose, onOpen }: Props) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const needle = query.trim().toLowerCase();
  const commands = paletteCommands().filter(({ label, path }) => !needle || `${label} ${path}`.toLowerCase().includes(needle));
  const pick = (index: number) => { const command = commands[index]; if (command) { onOpen(command.path); onClose(); } };
  return (
    <div className="ide-palette-backdrop" onMouseDown={onClose}>
      <div className="ide-palette" role="dialog" aria-modal="true" aria-label="Paleta de comandos" onMouseDown={(event) => event.stopPropagation()}>
        <input autoFocus value={query} placeholder="Ir para…" aria-label="Filtrar comandos"
          onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
          onKeyDown={(event) => {
            if (event.key === "Escape") onClose();
            else if (event.key === "ArrowDown") { event.preventDefault(); setSelected((value) => Math.min(value + 1, commands.length - 1)); }
            else if (event.key === "ArrowUp") { event.preventDefault(); setSelected((value) => Math.max(value - 1, 0)); }
            else if (event.key === "Enter") pick(selected);
          }} />
        <ul role="listbox" aria-label="Comandos">
          {commands.map((command, index) => <li key={command.id} role="option" aria-selected={index === selected}
            className={index === selected ? "is-selected" : undefined} onMouseEnter={() => setSelected(index)} onClick={() => pick(index)}>
            <span>{command.label}</span><code>{command.path}</code></li>)}
          {!commands.length ? <li className="ide-muted">Nenhum comando.</li> : null}
        </ul>
      </div>
    </div>
  );
}
