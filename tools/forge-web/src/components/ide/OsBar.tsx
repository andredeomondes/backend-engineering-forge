type Props = {
  left: string;
  right: string;
  onOpen: (path: string) => void;
  onPalette: () => void;
  onExplorer: () => void;
  onFocusToggle: () => void;
};

const menus = [
  { label: "Trilha", path: "/trilha" },
  { label: "Exercícios", path: "/unidade" },
  { label: "DSA", path: "/algoritmos" },
  { label: "Semana", path: "/semana" },
];

export function OsBar({ left, right, onOpen, onPalette, onExplorer, onFocusToggle }: Props) {
  return (
    <header className="ide-osbar">
      <button type="button" className="ide-osbar-drawer" aria-label="Abrir explorador" onClick={onExplorer}>☰</button>
      <strong className="ide-osbar-brand">{left}</strong>
      <nav aria-label="Menus do sistema">
        {menus.map((menu) => <button key={menu.path} type="button" onClick={() => onOpen(menu.path)}>{menu.label}</button>)}
        <button type="button" onClick={onPalette} title="Ctrl+K">Comandos</button>
      </nav>
      <button type="button" className="ide-osbar-status" onClick={onFocusToggle} title="Pausar ou retomar o timer de foco">{right}</button>
    </header>
  );
}
