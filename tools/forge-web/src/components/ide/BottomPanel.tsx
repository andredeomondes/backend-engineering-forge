import { FlaskConical, GitFork, Terminal } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

export type PanelTab = "testes" | "dsa" | "terminal";
const labels: Record<PanelTab, string> = { testes: "Testes", dsa: "DSA", terminal: "Terminal" };

const icons = { testes: FlaskConical, dsa: GitFork, terminal: Terminal };

type Props = { desktop?: boolean; tab: PanelTab; onTab: (tab: PanelTab) => void; panes: Record<PanelTab, ReactNode> };

/** Painel inferior: todas as abas ficam montadas (o terminal xterm não reinicia). */
export function BottomPanel({ tab, onTab, panes, desktop }: Props) {
  const [height, setHeight] = useState(desktop ? 158 : 220);
  const tabs: PanelTab[] = desktop ? ["terminal", "testes", "dsa"] : ["testes", "dsa", "terminal"];
  const drag = useRef<{ y: number; height: number } | undefined>(undefined);
  return (
    <section className="ide-panel" style={{ height }} aria-label="Painel inferior">
      <div className="ide-panel-grip" role="separator" aria-orientation="horizontal" aria-label="Redimensionar painel"
        onPointerDown={(event) => { drag.current = { y: event.clientY, height }; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          setHeight(Math.min(window.innerHeight * 0.8, Math.max(120, drag.current.height + drag.current.y - event.clientY)));
        }}
        onPointerUp={() => { drag.current = undefined; }} />
      <div className="ide-panel-tabs" role="tablist" aria-label="Painel">
        {tabs.map((key) => {
          const Icon = icons[key];
          return <button key={key} type="button" role="tab" aria-selected={key === tab}
            className={key === tab ? "is-active" : undefined} onClick={() => onTab(key)}>
            {desktop && <Icon size={15} />}{labels[key]}
          </button>;
        })}
      </div>
      {tabs.map((key) =>
        <div key={key} className="ide-panel-body" role="tabpanel" aria-label={labels[key]} hidden={key !== tab}>{panes[key]}</div>)}
    </section>
  );
}
