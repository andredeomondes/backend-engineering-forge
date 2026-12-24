import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import {
  BookMarked,
  BookOpen,
  Boxes,
  ChevronRight,
  FolderOpen,
  Layers,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Palette,
  Pause,
  Play,
  Sparkles,
  Square,
  Sun,
  Target,
  Timer,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { api } from "../../api";
import { openBook } from "../../lib/books";
import { formatStudyDuration } from "../../lib/ide-status";
import { applyMotion, readMotion } from "../../lib/motion";
import type {
  DashboardData,
  DesktopAccent,
  Session,
  StudyTimer,
  StudyTimerAction,
  TrailData,
} from "../../types";
import "./desktop.css";
import "../../styles/motion.css";

const version = `v${__FORGE_VERSION__}`;
export const accents = {
  neutral: "Focus / Matte Black",
  emerald: "Everforest",
  glacier: "Tokyo Night",
  amethyst: "Catppuccin",
  amber: "Gruvbox",
} satisfies Record<DesktopAccent, string>;
export const menus = [
  { label: "Hoje", path: "/", match: ["/semana", "/progresso"] },
  { label: "Trilha", path: "/trilha", match: [] },
  { label: "Praticar", path: "/unidade", match: ["/algoritmos"] },
  { label: "Projetos", path: "/projetos", match: [] },
];

const inMenu = (path: string, menu: (typeof menus)[number]) =>
  menu.path === "/"
    ? path === "/" ||
      menu.match.some((target) => path === target || path.startsWith(target + "/"))
    : [menu.path, ...menu.match].some(
        (target) => path === target || path.startsWith(target + "/"),
      );

function Brand() {
  return (
    <span className="desktop-brand">
      <img src="/forgeos-icon.svg" alt="" width={32} height={32} />{" "}
      <strong translate="no">ForgeOS</strong>
    </span>
  );
}

export function TitleBar({ children }: { children?: ReactNode }) {
  const [error, setError] = useState("");
  const window = getCurrentWindow();
  const run = (action: Promise<void>) =>
    void action.catch(() => setError("Controle da janela indisponível."));
  return (
    <div className="desktop-titlebar">
      <div className="desktop-drag" data-tauri-drag-region>
        {(error || children) && <span role="alert">{error || children}</span>}
      </div>
      <button type="button" aria-label="Minimizar" onClick={() => run(window.minimize())}>
        <Minus />
      </button>
      <button
        type="button"
        aria-label="Maximizar ou restaurar"
        onClick={() => run(window.toggleMaximize())}
      >
        <Square />
      </button>
      <button
        type="button"
        aria-label="Fechar janela"
        className="desktop-window-close"
        onClick={() => run(window.close())}
      >
        <X />
      </button>
    </div>
  );
}

async function startDesktop(chooseWorkspace: boolean) {
  try {
    const ready = await invoke<boolean>("desktop_start", { chooseWorkspace });
    return ready ? { data: await api.dashboard() } : {};
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

export function DesktopRoot({
  children,
}: {
  children: (data: DashboardData) => ReactNode;
}) {
  const initialStartup = useRef<ReturnType<typeof startDesktop> | null>(null);
  const [startup, setStartup] = useState<ReturnType<typeof startDesktop>>();
  const [result, setResult] = useState<{ data?: DashboardData; error?: string }>();

  useEffect(() => {
    let active = true;
    initialStartup.current ??= startDesktop(false);
    void (startup ?? initialStartup.current).then((state) => {
      if (active) setResult(state);
    });
    return () => {
      active = false;
    };
  }, [startup]);

  if (result?.data) {
    return children(result.data);
  }
  const retry = (choose: boolean) => {
    setResult(undefined);
    setStartup(startDesktop(choose));
  };
  return (
    <main className="ide ide--desktop desktop-start" data-tauri-drag-region>
      <TitleBar />
      <section>
        <Brand />
        <h1>{result ? "Abra seu espaço de estudo" : "Iniciando ForgeOS…"}</h1>
        {result && (
          <>
            <p>
              Use o repositório do ForgeOS para abrir suas aulas, exercícios e progresso.
            </p>
            {result.error && (
              <p className="desktop-start-error" role="alert">
                {result.error}
              </p>
            )}
            <button type="button" className="desktop-primary" onClick={() => retry(true)}>
              <FolderOpen size={16} /> Escolher repositório
            </button>
            {result.error && (
              <button type="button" onClick={() => retry(false)}>
                Tentar novamente
              </button>
            )}
          </>
        )}
      </section>
    </main>
  );
}

type Navigation = { path: string; onOpen: (path: string) => void; onPalette: () => void };

export function DesktopHeader({
  path,
  onOpen,
  onPalette,
  onExplorer,
  inspector,
  onInspector,
  light,
  onMode,
  exerciseFocused,
  onExerciseFocus,
}: Navigation & {
  onExplorer: () => void;
  inspector: boolean;
  onInspector: () => void;
  light: boolean;
  onMode: () => void;
  exerciseFocused: boolean;
  onExerciseFocus?: () => void;
}) {
  const [motion, setMotion] = useState(readMotion);
  useEffect(() => applyMotion(motion), [motion]);
  return (
    <header className="desktop-header" data-tauri-drag-region>
      <div className="desktop-leading" data-tauri-drag-region>
        <button
          type="button"
          className="desktop-explorer-toggle"
          onClick={onExplorer}
          aria-label="Abrir explorador"
        >
          <LayoutGrid size={19} />
        </button>
        <button type="button" onClick={() => onOpen("/")} aria-label="Início do ForgeOS">
          <Brand />
        </button>
      </div>
      <nav aria-label="Menus do sistema" data-tauri-drag-region>
        {menus.map((menu, index) => (
          <button
            key={menu.label}
            type="button"
            aria-current={inMenu(path, menu) ? "page" : undefined}
            title={`${menu.label} (${index + 1})`}
            onClick={() => onOpen(menu.path)}
          >
            {menu.label}
          </button>
        ))}
      </nav>
      <div className="desktop-tools" data-tauri-drag-region>
        {onExerciseFocus && (
          <button
            type="button"
            className="desktop-focus-toggle desktop-secondary"
            aria-pressed={exerciseFocused}
            aria-label={exerciseFocused ? "Sair do foco" : "Modo foco"}
            onClick={onExerciseFocus}
          >
            {exerciseFocused ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            <span>{exerciseFocused ? "Sair do foco" : "Modo foco"}</span>
          </button>
        )}
        <button
          type="button"
          className="desktop-quick"
          onClick={onPalette}
          aria-label="Buscar conteúdo"
        >
          <kbd>Ctrl K</kbd>
          <span>Buscar conteúdo</span>
        </button>
        <button
          type="button"
          className="desktop-mode"
          title="Livros (B)"
          aria-label="Livros"
          onClick={() => openBook()}
        >
          <BookMarked size={17} />
        </button>
        <button
          type="button"
          className="desktop-mode"
          aria-pressed={inspector}
          title="Sessão e progresso (I)"
          aria-label="Sessão e progresso"
          onClick={onInspector}
        >
          <Timer size={17} />
        </button>
        <button
          type="button"
          className="desktop-mode"
          aria-pressed={motion}
          title="Animações"
          aria-label={motion ? "Desligar animações" : "Ligar animações"}
          onClick={() => setMotion(!motion)}
        >
          <Sparkles size={17} />
        </button>
        <button
          type="button"
          className="desktop-mode"
          onClick={onMode}
          aria-label={light ? "Ativar modo escuro" : "Ativar modo claro"}
        >
          {light ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </header>
  );
}

type InspectorProps = {
  sheet?: TrailData["sheet"];
  timer?: StudyTimer;
  now: number;
  recentSessions: Session[];
  dsaToday: number;
  timerBusy: boolean;
  timerError: string;
  onTimer: (action: StudyTimerAction) => void;
  onOpen: Navigation["onOpen"];
};

export function DesktopInspector({
  sheet,
  timer,
  now,
  recentSessions,
  dsaToday,
  timerBusy,
  timerError,
  onTimer,
  onOpen,
}: InspectorProps) {
  const lastSession = recentSessions[0];
  const percent = Math.round(sheet?.xpPercent ?? 0);
  const running = typeof timer?.startedAt === "number";
  const seconds = Math.floor(
    ((timer?.elapsedMs ?? 0) + (running ? Math.max(0, now - timer!.startedAt!) : 0)) /
      1000,
  );
  return (
    <aside className="desktop-inspector" aria-label="Sessão e progresso">
      <section>
        <h2>
          <Timer /> Minha sessão
        </h2>
        <div className="desktop-session">
          <strong>{formatStudyDuration(seconds)}</strong>
          <button
            type="button"
            disabled={timerBusy}
            onClick={() => onTimer(running ? "pause" : "start")}
            aria-label={
              running ? "Pausar sessão" : seconds ? "Retomar sessão" : "Iniciar sessão"
            }
          >
            {running ? <Pause /> : <Play />}
          </button>
          <button
            type="button"
            disabled={timerBusy || (!running && !seconds)}
            onClick={() => onTimer("finish")}
            aria-label="Encerrar e salvar sessão"
          >
            <Square />
          </button>
        </div>
        <p className={running ? "desktop-studying" : undefined}>
          {running ? "Estudando" : timer?.pausedByIdle ? "Pausada por 15 min sem atividade" : seconds ? "Sessão pausada" : "Pronto para estudar"}
        </p>
        {timerError && <p role="alert">{timerError}</p>}
        <button
          type="button"
          className="desktop-goal"
          onClick={() => onOpen("/progresso")}
        >
          <span>
            {lastSession
              ? `Última sessão: ${formatStudyDuration(lastSession.durationSeconds ?? lastSession.minutes * 60)}`
              : "Histórico de sessões"}
          </span>
          <ChevronRight size={15} />
        </button>
      </section>
      <section>
        <h2>
          <Layers /> Progresso da trilha
        </h2>
        <strong className="desktop-metric">{percent}%</strong>
        <progress aria-label="Progresso da trilha" max={100} value={percent} />
        <p>
          {sheet
            ? `${sheet.level.name} · ${sheet.phasesDone} de ${sheet.phasesTotal} fases`
            : "Lendo progresso…"}
        </p>
        {sheet?.dsa.sessionsTotal ? (
          <button
            type="button"
            className="desktop-goal"
            onClick={() => onOpen("/trilha/f12")}
          >
            <span>
              DSA C++ · {sheet.dsa.sessionsDone} de {sheet.dsa.sessionsTotal} sessões
            </span>
            <strong>{sheet.dsa.percent}%</strong>
          </button>
        ) : null}
      </section>
      <section>
        <h2>
          <Target /> Metas de hoje
        </h2>
        <button
          type="button"
          className="desktop-goal"
          onClick={() => onOpen("/algoritmos")}
        >
          <span>Exercícios de DSA</span>
          <strong>{Math.min(dsaToday, 2)}/2</strong>
        </button>
        <button type="button" className="desktop-goal" onClick={() => onOpen("/semana")}>
          Plano da semana <ChevronRight size={15} />
        </button>
      </section>
    </aside>
  );
}

const shortcuts = [
  ["Ctrl K", "Buscar qualquer conteúdo"],
  ["1 – 4", "Hoje, Trilha, Praticar, Projetos"],
  ["I", "Mostrar ou esconder sessão e progresso"],
  ["J / K", "Descer e subir no explorador"],
  ["?", "Mostrar esta lista"],
] as const;

export function ShortcutHelp({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div
      className="desktop-help"
      role="dialog"
      aria-label="Atalhos de teclado"
      onClick={onClose}
    >
      <section onClick={(event) => event.stopPropagation()}>
        <h2>Atalhos</h2>
        <dl>
          {shortcuts.map(([keys, text]) => (
            <div key={keys}>
              <dt>
                <kbd>{keys}</kbd>
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={onClose}>
          Fechar (Esc)
        </button>
      </section>
    </div>
  );
}

export function DesktopStatus({
  level,
  clock,
  accent,
  onAccent,
  mode,
}: {
  mode?: string;
  level?: string;
  clock: string;
  accent: DesktopAccent;
  onAccent: (accent: DesktopAccent) => void;
}) {
  return (
    <footer className="desktop-status">
      <span className="desktop-status-mode">{(mode ?? "ForgeOS").toUpperCase()}</span>
      <span>
        <Boxes /> ForgeOS
      </span>
      {level && (
        <span className="desktop-status-level">
          <BookOpen /> {level}
        </span>
      )}
      <span className="desktop-status-version">
      </span>
      <label
        className="desktop-status-accent"
        title="Cor de destaque"
      >
        <Palette />
        <select
          aria-label="Cor de destaque"
          value={accent}
          onChange={(event) => onAccent(event.target.value as DesktopAccent)}
        >
          {Object.entries(accents).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <span>
        <small>{version}</small>
      </span>
      <time>{clock}</time>
    </footer>
  );
}
