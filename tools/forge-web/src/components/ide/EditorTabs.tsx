import { FileText } from "lucide-react";

import type { WorkspaceTab } from "../../lib/workspace-tabs";

const tabName = (path: string) => path === "/" ? "início" : path.split("/").filter(Boolean).slice(-2).join("/");

export function EditorTabs({ tabs, active, onSelect, onClose, desktop }: { desktop?: boolean; tabs: WorkspaceTab[]; active: number; onSelect: (id: number) => void; onClose: (id: number) => void }) {
  return (
    <div className="ide-tabs" role="tablist" aria-label="Abas abertas">
      {tabs.map((tab) => (
        <div key={tab.id} className={`ide-tab${tab.id === active ? " is-active" : ""}`}>
          <button type="button" role="tab" aria-selected={tab.id === active} title={tab.path} onClick={() => onSelect(tab.id)}>{desktop && <FileText size={15} />}{tabName(tab.path)}</button>
          <button type="button" className="ide-tab-close" aria-label={`Fechar ${tab.path}`} onClick={() => onClose(tab.id)}>×</button>
        </div>
      ))}
    </div>
  );
}
