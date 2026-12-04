import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import {
  BookOpen, Boxes, ChevronRight, CircleHelp, Code2, FolderOpen, GitFork, Layers,
  LayoutGrid, Minus, Orbit, Pause, Play, Square, Target, Timer, X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { api } from "../../api";
import { formatFocus } from "../../lib/ide-status";
import type { DashboardData, TrailData } from "../../types";
import "./desktop.css";

const version = `v${__FORGE_VERSION__}`;
const menus = [
  { label: "Trilha", path: "/trilha", icon: BookOpen },
  { label: "Exercícios", path: "/unidade", icon: Code2 },
  { label: "Projetos", path: "/projetos", icon: Layers },
  { label: "DSA", path: "/algoritmos", icon: GitFork },
  { label: "Recursos", path: "/mapa", icon: CircleHelp },
];

function Brand() {
  return <span className="desktop-brand"><Orbit size={25} /> <strong>ForgeOS</strong> <small>{version}</small></span>;
}

export function TitleBar() {
  const [error, setError] = useState("");
  const window = getCurrentWindow();
  const run = (action: Promise<void>) => void action.catch(() => setError("Controle da janela indisponível."));
  return <div className="desktop-titlebar">
    <div className="desktop-drag" data-tauri-drag-region>
      {error && <span role="alert">{error}</span>}
    </div>
    <button type="button" aria-label="Minimizar" onClick={() => run(window.minimize())}><Minus /></button>
    <button type="button" aria-label="Maximizar ou restaurar" onClick={() => run(window.toggleMaximize())}><Square /></button>
    <button type="button" aria-label="Fechar janela" className="desktop-window-close" onClick={() => run(window.close())}><X /></button>
  </div>;
}

async function startDesktop(chooseWorkspace: boolean) {
  try {
    const ready = await invoke<boolean>("desktop_start", { chooseWorkspace });
    return ready ? { data: await api.dashboard() } : {};
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

export function DesktopRoot({ children }: { children: (data: DashboardData) => ReactNode }) {
  const initialStartup = useRef<ReturnType<typeof startDesktop> | null>(null);
  const [startup, setStartup] = useState<ReturnType<typeof startDesktop>>();
  const [result, setResult] = useState<{ data?: DashboardData; error?: string }>();

  useEffect(() => {
    let active = true;
    initialStartup.current ??= startDesktop(false);
    void (startup ?? initialStartup.current).then((state) => { if (active) setResult(state); });
    return () => { active = false; };
  }, [startup]);

  if (result?.data) return children(result.data);
  const retry = (choose: boolean) => {
    setResult(undefined);
    setStartup(startDesktop(choose));
  };
  return <main className="ide ide--desktop desktop-start">
    <TitleBar />
    <section>
      <Brand />
      <h1>{result ? "Abra seu espaço de estudo" : "Iniciando ForgeOS…"}</h1>
      {result && <>
        <p>Use o repositório do ForgeOS para abrir suas aulas, exercícios e progresso.</p>
        {result.error && <p className="desktop-start-error" role="alert">{result.error}</p>}
        <button type="button" className="desktop-primary" onClick={() => retry(true)}><FolderOpen size={16} /> Escolher repositório</button>
        {result.error && <button type="button" onClick={() => retry(false)}>Tentar novamente</button>}
      </>}
    </section>
  </main>;
}

type Navigation = { path: string; onOpen: (path: string) => void; onPalette: () => void };

export function DesktopHeader({ path, onOpen, onPalette, onExplorer }: Navigation & { onExplorer: () => void }) {
  return <header className="desktop-header">
    <button type="button" className="desktop-explorer-toggle" onClick={onExplorer} aria-label="Abrir explorador"><LayoutGrid size={19} /></button>
    <button type="button" onClick={() => onOpen("/")} aria-label="Início do ForgeOS"><Brand /></button>
    <nav aria-label="Menus do sistema">
      {menus.map(({ label, path: target, icon: Icon }) => <button key={label} type="button"
        aria-current={path === target || path.startsWith(target + "/") ? "page" : undefined}
        onClick={() => onOpen(target)}><Icon size={17} /> {label}</button>)}
    </nav>
    <button type="button" className="desktop-quick" onClick={onPalette}><kbd>Ctrl K</kbd><span>Comandos rápidos…</span></button>
  </header>;
}

export function DesktopRail({ onOpen, onPalette }: Pick<Navigation, "onOpen" | "onPalette">) {
  return <nav className="desktop-rail" aria-label="Atalhos do espaço de estudo">
    <button type="button" title="Trilha" aria-label="Trilha" onClick={() => onOpen("/trilha")}><LayoutGrid /></button>
    <button type="button" title="Projetos" aria-label="Projetos" onClick={() => onOpen("/projetos")}><FolderOpen /></button>
    <button type="button" title="DSA" aria-label="DSA" onClick={() => onOpen("/algoritmos")}><GitFork /></button>
    <button type="button" title="Comandos rápidos" aria-label="Comandos rápidos" onClick={onPalette}><CircleHelp /></button>
  </nav>;
}

type InspectorProps = {
  sheet?: TrailData["sheet"];
  focus: { running: boolean; seconds: number };
  dsaToday: number;
  onFocusToggle: () => void;
  onFocusStop: () => void;
  onOpen: Navigation["onOpen"];
};

export function DesktopInspector({ sheet, focus, dsaToday, onFocusToggle, onFocusStop, onOpen }: InspectorProps) {
  const percent = Math.round(sheet?.xpPercent ?? 0);
  return <aside className="desktop-inspector" aria-label="Sessão e progresso">
    <section>
      <h2><Timer /> Minha sessão</h2>
      <div className="desktop-session">
        <strong>{formatFocus(focus.seconds)}</strong>
        <button type="button" onClick={onFocusToggle} aria-label={focus.running ? "Pausar sessão" : "Retomar sessão"}>
          {focus.running ? <Pause /> : <Play />}
        </button>
        <button type="button" onClick={onFocusStop} aria-label="Zerar sessão"><Square /></button>
      </div>
      <p className={focus.running ? "desktop-studying" : undefined}>{focus.running ? "Estudando" : "Sessão pausada"}</p>
    </section>
    <section>
      <h2><Layers /> Progresso da trilha</h2>
      <strong className="desktop-metric">{percent}%</strong>
      <progress aria-label="Progresso da trilha" max={100} value={percent} />
      <p>{sheet ? `${sheet.phasesDone} de ${sheet.phasesTotal} fases` : "Lendo progresso…"}</p>
    </section>
    <section>
      <h2><Target /> Metas de hoje</h2>
      <button type="button" className="desktop-goal" onClick={() => onOpen("/algoritmos")}>
        <span>Exercícios de DSA</span><strong>{Math.min(dsaToday, 2)}/2</strong>
      </button>
      <button type="button" className="desktop-goal" onClick={() => onOpen("/semana")}>
        Plano da semana <ChevronRight size={15} />
      </button>
    </section>
    <section>
      <h2><CircleHelp /> Sobre o aplicativo</h2>
      <div className="desktop-about"><Orbit /> <strong>Tauri + Rust</strong></div>
      <p>Seu ambiente local de estudo e prática do ForgeOS.</p>
    </section>
  </aside>;
}

export function DesktopStatus({ level, clock }: { level?: string; clock: string }) {
  return <footer className="desktop-status">
    <span><Boxes /> ForgeOS</span><span>● Local</span>
    {level && <span className="desktop-status-level"><BookOpen /> {level}</span>}
    <span className="desktop-status-version"><Orbit /> Tauri + Rust <small>{version}</small></span>
    <time>{clock}</time>
  </footer>;
}
