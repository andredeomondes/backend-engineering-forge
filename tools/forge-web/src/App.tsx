import {
  BookOpenText,
  Boxes,
  CalendarCheck,
  Braces,
  ChartNoAxesColumnIncreasing,
  ListChecks,
  ChevronLeft,
  ChevronRight,
  Flame,
  LayoutDashboard,
  Map,
  Target,
} from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";

import { api } from "./api";
import { Dashboard } from "./components/Dashboard";
import { PomodoroWidget } from "./components/PomodoroWidget";
import { ProgressView } from "./components/ProgressView";
import { useHero } from "./components/rpg/hero";
import { Sprite } from "./components/rpg/Sprite";
import { ThemeToggle } from "./components/ThemeToggle";
import { TrailView } from "./components/trail/TrailView";
import { UnitView } from "./components/UnitView";
import { Button } from "./components/ui/8bit/button";
import { sfx } from "./lib/sound";
import type { DashboardData } from "./types";

type Page = "dashboard" | "today" | "mission" | "unit" | "trail" | "roadmap" | "progress" | "algorithms" | "formation" | "projects";

const WeeklyMissionView = lazy(async () => {
  const { WeeklyMissionView } = await import("./components/WeeklyMissionView");
  return { default: WeeklyMissionView };
});

const ProjectsView = lazy(async () => {
  const { ProjectsView } = await import("./components/ProjectsView");
  return { default: ProjectsView };
});

const FormationView = lazy(async () => {
  const { FormationView } = await import("./components/FormationView");
  return { default: FormationView };
});

const AlgorithmsView = lazy(async () => {
  const { AlgorithmsView } = await import("./components/AlgorithmsView");
  return { default: AlgorithmsView };
});

const RoadmapView = lazy(async () => {
  const { RoadmapView } = await import("./components/RoadmapView");
  return { default: RoadmapView };
});

const navigation = [
  { id: "today" as const, label: "Hoje", icon: CalendarCheck },
  { id: "mission" as const, label: "Plano da semana", icon: Target },
  { id: "formation" as const, label: "Competências", icon: Map },
  { id: "projects" as const, label: "Projetos", icon: Boxes },
  { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
  { id: "unit" as const, label: "Unidade", icon: BookOpenText },
  { id: "trail" as const, label: "Trilha", icon: Map },
  { id: "roadmap" as const, label: "Roteiro", icon: ListChecks },
  { id: "algorithms" as const, label: "Algoritmos", icon: Braces },
  { id: "progress" as const, label: "Progresso", icon: ChartNoAxesColumnIncreasing },
];

export function App() {
  const [page, setPage] = useState<Page>("today");
  const [roadmapDay, setRoadmapDay] = useState<number | undefined>();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("forge-sidebar-collapsed") === "1",
  );
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, roadmapDay]);

  useEffect(() => {
    localStorage.setItem("forge-sidebar-collapsed", collapsed ? "1" : "0");
  }, [collapsed]);

  const isFirstPage = useRef(true);
  useEffect(() => {
    if (isFirstPage.current) {
      isFirstPage.current = false;
      return;
    }
    setTransitioning(true);
    const id = setTimeout(() => setTransitioning(false), 280);
    return () => clearTimeout(id);
  }, [page]);

  const refresh = useCallback(async () => {
    try {
      setData(await api.dashboard());
      setError("");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Não foi possível carregar o Forge.",
      );
    }
  }, []);

  useEffect(() => {
    let active = true;
    api
      .dashboard()
      .then((dashboard) => {
        if (active) setData(dashboard);
      })
      .catch((caught) => {
        if (active)
          setError(
            caught instanceof Error
              ? caught.message
              : "Não foi possível carregar o Forge.",
          );
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const clickable = target?.closest("button, a, summary, select, [role='switch']");
      if (!clickable) return;
      if (clickable.closest(".pomodoro-widget, .pomodoro-fullscreen")) return;
      sfx.click();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  async function selectUnit(unitId: string) {
    await api.focus(unitId);
    await refresh();
    setPage("unit");
  }

  function openRoadmapDay(day: number) {
    setRoadmapDay(day);
    setPage("roadmap");
  }

  if (error) {
    return (
      <main className="fatal-state">
        <Flame size={28} />
        <h1>O Forge não iniciou corretamente</h1>
        <p>{error}</p>
        <Button variant="secondary" onClick={refresh}>
          Tentar novamente
        </Button>
      </main>
    );
  }

  if (!data)
    return (
      <main className="boot-state">
        <Flame size={30} />
        <span>Preparando seu Forge...</span>
      </main>
    );

  return (
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark mmo-brand-hero">
            <SidebarHero />
          </span>
          <div>
            <strong>Backend Engineering</strong>
            <span>Forge</span>
          </div>
        </div>
        <nav aria-label="Navegação principal">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={page === id ? "active" : ""}
              aria-label={label}
              aria-current={page === id ? "page" : undefined}
              onClick={() => setPage(id)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <span>Fase {data.currentUnit.phase}</span>
          <strong>{data.currentUnit.id.toUpperCase()}</strong>
        </div>
        <button
          className="sidebar-collapse-toggle"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </aside>

      <div className="content-shell">
        <header className="topbar">
          <div>
            <span>{pageLabel(page)}</span>
            {page === "unit" && <>
              <ChevronRight size={14} />
              <strong>{data.currentUnit.id.toUpperCase()}</strong>
            </>}
          </div>
          <div className="topbar-actions">
            <ThemeToggle />
          </div>
        </header>

        <main className="main-content">
          {transitioning && (
            <div className="page-transition-overlay" aria-hidden="true" />
          )}
          {page === "dashboard" && (
            <Dashboard
              key="dashboard"
              data={data}
              onContinue={() => setPage("unit")}
              onRefresh={refresh}
            />
          )}
          {page === "unit" && (
            <UnitView key="unit" unitId={data.currentUnit.id} onChanged={refresh} />
          )}
          {(page === "today" || page === "roadmap") && (
            <Suspense fallback={<p role="status">Carregando roteiro…</p>}>
              <RoadmapView key={`${page}-${roadmapDay ?? 0}`} mode={page} initialDay={roadmapDay} units={data.units}
                onOpenUnit={selectUnit} onOpenMission={() => setPage("mission")} onOpenToday={() => setPage("today")} />
            </Suspense>
          )}
          {page === "mission" && (
            <Suspense fallback={<p role="status">Carregando plano da semana…</p>}>
              <WeeklyMissionView units={data.units} onOpenDay={openRoadmapDay} onOpenUnit={selectUnit}
                onOpenAlgorithms={() => setPage("algorithms")} />
            </Suspense>
          )}
          {page === "projects" && (
            <Suspense fallback={<p role="status">Carregando projetos…</p>}>
              <ProjectsView catalog={data.projects} onOpenDay={openRoadmapDay} />
            </Suspense>
          )}
          {page === "trail" && (
            <TrailView key="trail" onOpenUnit={selectUnit} onChanged={refresh} />
          )}
          {page === "formation" && (
            <Suspense fallback={<p role="status">Carregando matriz…</p>}>
              <FormationView units={data.units} onOpenUnit={selectUnit} onOpenDay={openRoadmapDay}
                onOpenAlgorithms={() => setPage("algorithms")} onOpenProjects={() => setPage("projects")} />
            </Suspense>
          )}
          {page === "progress" && (
            <ProgressView key="progress" data={data} onSelect={selectUnit} />
          )}
          {page === "algorithms" && (
            <Suspense fallback={<p role="status">Carregando algoritmos…</p>}>
              <AlgorithmsView />
            </Suspense>
          )}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Navegação móvel">
        {navigation.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={page === id ? "active" : ""}
            aria-label={label}
            aria-current={page === id ? "page" : undefined}
            onClick={() => setPage(id)}
          >
            <Icon size={19} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <PomodoroWidget unitId={data.currentUnit.id} onLogged={refresh} />
    </div>
  );
}

function SidebarHero() {
  const { hero, label } = useHero();
  return <Sprite name={hero} width={16} height={28} scale={2} label={label} />;
}

function pageLabel(page: Page) {
  return navigation.find((item) => item.id === page)?.label || "Dashboard";
}
