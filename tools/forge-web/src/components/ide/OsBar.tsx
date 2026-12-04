type Props = {
  left: string;
  right: string;
  onOpen: (path: string) => void;
  onPalette: () => void;
  onExplorer: () => void;
  onFocusToggle: () => void;
  onTerminal: () => void;
};

import { osMenus } from "../../lib/ide-status";

const menus = osMenus();

export function OsBar({ left, right, onOpen, onPalette, onExplorer, onFocusToggle, onTerminal }: Props) {
  return (
    <header className="ide-osbar">
      <button type="button" className="ide-osbar-drawer" aria-label="Abrir explorador" onClick={onExplorer}>☰</button>
      <strong className="ide-osbar-brand">{left}</strong>
      <nav aria-label="Menus do sistema">
        {menus.map((menu) => <button key={menu.label} type="button" onClick={() => (menu.path ? onOpen(menu.path) : onTerminal())}>{menu.label}</button>)}
        <button type="button" onClick={onPalette} title="Ctrl+K">Comandos</button>
      </nav>
      <button type="button" className="ide-osbar-status" onClick={onFocusToggle} title="Pausar ou retomar o timer de foco">{right}</button>
    </header>
  );
}
