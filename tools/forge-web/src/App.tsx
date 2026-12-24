import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { api } from "./api";
import { AlgorithmWorkbench } from "./components/AlgorithmWorkbench";
import { CommandBar } from "./components/CommandBar";
import { BootScreen, shouldBoot } from "./components/ide/BootScreen";
import { BooksOverlay } from "./components/BooksOverlay";
import { BottomPanel, type PanelTab } from "./components/ide/BottomPanel";
import { CommandPalette } from "./components/ide/CommandPalette";
import { DesktopContextMenu } from "./components/ide/DesktopContextMenu";
import { DesktopExercise } from "./components/ide/DesktopExercise";
import { DesktopLesson } from "./components/ide/DesktopLesson";
import { openBook } from "./lib/books";
import { DesktopPages } from "./components/ide/DesktopPages";
import {
  accents,
  DesktopHeader,
  menus,
  DesktopInspector,
  DesktopStatus,
  ShortcutHelp,
  TitleBar,
} from "./components/ide/DesktopShell";
import { EditorTabs } from "./components/ide/EditorTabs";
import { Explorer } from "./components/ide/Explorer";
import { OsBar } from "./components/ide/OsBar";
import "./components/ide/ide.css";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { projects } from "./components/ProjectsView";
import {
  dsaDayOf,
  dsaSelection,
  dsaSessionPractices,
  dsaSolved,
  practiceDraftKey,
  practiceFiles,
  practiceLanguageLabels,
  practiceLanguages,
  saveDsaAccepted,
  type DsaAccepted,
  type PracticeLanguage,
} from "./lib/dsa-practice";
import { contentDrafts, contentKey } from "./lib/content-screen";
import { contentNotesKey, plansAt } from "./lib/content-series";
import {
  activeWeekKey,
  directoryAt,
  formation,
  listDirectory,
  milestoneStorageKey,
  projectSlug,
  readLocal,
  sessionChecksKey,
  sessionSteps,
  studyDomains,
  validateDirectory,
  weekStorageKey,
} from "./lib/forge-directories";
import {
  pathCompletion,
  resolveForgePath,
  type ForgeCommand,
} from "./lib/forge-commands";
import { commandHelp, contextActions, screenMap } from "./lib/forge-help";
import {
  currentFormationDay,
  formatListing,
  getWeek,
  renderForgeScreen,
  type Details,
} from "./lib/forge-screen";
import {
  formationStorageKey,
  readBrowserFormationDays,
  setStudyStart,
} from "./lib/roadmap-progress";
import { buildExplorer } from "./lib/ide-explorer";
import { localDay, panelAfterRun, systemBar } from "./lib/ide-status";
import { linuxChecksKey, linuxManual } from "./lib/linux-guide";
import {
  closeWorkspaceTab,
  initialTabs,
  openWorkspaceTab,
  selectWorkspaceTab,
} from "./lib/workspace-tabs";
import type {
  AlgorithmsData,
  DashboardData,
  DesktopAccent,
  DesktopAppearance,
  ExerciseSource,
  StudyTimer,
  StudyTimerAction,
  TestResult,
  TrailData,
} from "./types";
import { SyncIndicator } from "./components/SyncIndicator";

const CodePad = lazy(async () => ({
  default: (await import("./components/unit/CodePad")).CodePad,
}));

type Editor = ExerciseSource & {
  path: string;
  key: string;
  practice?: string;
  language?: PracticeLanguage;
};
const editorKey = (unit: string, exercise: string) =>
  `forge-code-draft-v2:${unit}:${exercise}`;
async function readExerciseEditor(
  unit: string,
  exercise: string,
  path: string,
): Promise<Editor> {
  const source = await api.exerciseSource(unit, exercise);
  const key = editorKey(unit, exercise);
  const draft = readLocal<{ content: string; revision: string } | null>(key, null);
  return { ...source, ...(draft ?? {}), key, path };
}

function desktopPage(target: string, previousPath?: string) {
  return {
    ...initialTabs,
    tabs: [{ id: initialTabs.active, path: target }],
    previousPath,
  };
}

const accentKey = "forge-desktop-accent-v1";
const themeKey = "forge-desktop-light-v1";
const showResult = (result: TestResult) =>
  `[${result.success ? "OK" : "FALHA"}] ${result.passed}/${result.total} testes passaram.\n\n${result.output}`;

function updateMark<T>(marks: Set<T>, item: T, complete: boolean) {
  if (complete) marks.add(item);
  else marks.delete(item);
}

async function loadDetails(path: string, desktop = false): Promise<Details> {
  const { section, item, exercise } = directoryAt(path);
  if (section === "unidade" && item) return { unit: await api.unit(item) };
  if (
    section === "algoritmos" ||
    (section === "conteudo" && item === "algoritmos" && exercise)
  ) {
    return { algorithms: await api.algorithms() };
  }
  if (section === "trilha") return { trail: await api.trail() };
  if (desktop && section === "progresso") return { sessions: await api.studySessions() };
  return {};
}

const dsaSolvedKey = "forge-dsa-solved-v1";
const todayKey = () => localDay(new Date());
function readDsaToday() {
  const record = readLocal<{ day?: string; ids?: string[] }>(dsaSolvedKey, {});
  return record.day === todayKey() ? (record.ids ?? []) : [];
}
function markDsaSolved(id: string) {
  const ids = new Set(readDsaToday());
  ids.add(id);
  localStorage.setItem(dsaSolvedKey, JSON.stringify({ day: todayKey(), ids: [...ids] }));
}

function commandManual(command: string) {
  const manual = Object.hasOwn(linuxManual, command) ? linuxManual[command] : undefined;
  if (manual)
    return [manual.usage, manual.description, `Exemplo: ${manual.example}`].join("\n");
  const name =
    (
      { ide: "edit", run: "test", done: "check", close: "exit" } as Record<string, string>
    )[command] ?? command;
  if (!Object.hasOwn(commandHelp, name)) return;
  const [usage, description, example] = commandHelp[name as keyof typeof commandHelp];
  return [usage, description, `Exemplo: ${example}`].join("\n");
}

export function App({ desktopDashboard }: { desktopDashboard?: DashboardData }) {
  const desktop = Boolean(desktopDashboard);
  const [workspace, setWorkspace] = useState(() =>
    desktopDashboard?.currentUnit
      ? desktopPage(`/unidade/${desktopDashboard.currentUnit.id}`)
      : initialTabs,
  );
  const output = useRef<HTMLDivElement>(null);
  const path = workspace.tabs.find((tab) => tab.id === workspace.active)!.path;
  const route = directoryAt(path);
  const [exerciseFocus, setExerciseFocus] = useState(false);
  const canFocusExercise =
    desktop &&
    Boolean(route.exercise) &&
    (route.section === "unidade" || route.section === "algoritmos");
  const exerciseFocused = canFocusExercise && exerciseFocus;
  const [data, setData] = useState(desktopDashboard);
  const pendingDashboard = useRef<Promise<DashboardData> | undefined>(undefined);
  const [loaded, setLoaded] = useState<{
    path: string;
    details: Details;
    error?: string;
  }>();
  const [fatal, setFatal] = useState("");
  const [editor, setEditor] = useState<Editor>();
  const [editorProblem, setEditorProblem] = useState<{ path: string; text: string }>();
  const [accent, setAccent] = useState<DesktopAccent>(() => {
    const saved = readLocal<DesktopAccent>(accentKey, "neutral");
    return Object.hasOwn(accents, saved) ? saved : "neutral";
  });
  const [light, setLight] = useState(() => readLocal(themeKey, true));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ path: string; text: string }>();
  const [, reread] = useState(0);
  const [trail, setTrail] = useState<TrailData>();
  const [algorithms, setAlgorithms] = useState<AlgorithmsData>();
  const [panel, setPanel] = useState<PanelTab>("terminal");
  const [testLog, setTestLog] = useState("");
  const [palette, setPalette] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [inspector, setInspector] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const goRef = useRef<(target: string) => void>(() => undefined);
  const [booting, setBooting] = useState(() => !desktop && shouldBoot());
  const [dsaToday, setDsaToday] = useState(() => readDsaToday().length);
  const [focus, setFocus] = useState({ running: true, seconds: 0 });
  const appearancePending = useRef<Promise<unknown> | undefined>(undefined);
  const [appearanceError, setAppearanceError] = useState("");
  const [studyTimer, setStudyTimer] = useState<StudyTimer>();
  const [longSession, setLongSession] = useState(false);
  const [timerBusy, setTimerBusy] = useState(false);
  const [timerError, setTimerError] = useState("");
  const [now, setNow] = useState(() => new Date());
  const endBoot = useCallback(() => setBooting(false), []);
  // Recarrega painel e tela atual ao voltar para a janela (conteúdo ou progresso
  // podem ter mudado fora do app) e ao trocar de seção (Hoje, Trilha, Projetos...).
  const [refresh, setRefresh] = useState(0);
  const lastRefresh = useRef(0);
  useEffect(() => {
    const bump = () => {
      if (document.visibilityState !== "visible") return;
      const at = Date.now();
      if (at - lastRefresh.current < 1500) return;
      lastRefresh.current = at;
      setRefresh((value) => value + 1);
    };
    window.addEventListener("focus", bump);
    document.addEventListener("visibilitychange", bump);
    return () => {
      window.removeEventListener("focus", bump);
      document.removeEventListener("visibilitychange", bump);
    };
  }, []);
  const activeEditor = editor?.path === path ? editor : undefined;
  const details = loaded?.path === path ? loaded.details : undefined;
  const codeUnit =
    desktop && route.section === "unidade" && details?.unit?.missionTestable
      ? route.item
      : undefined;
  const codeExercise = codeUnit ? route.exercise : undefined;

  useEffect(() => {
    let active = true;
    if (desktopDashboard) return;
    const request = pendingDashboard.current ?? api.dashboard();
    pendingDashboard.current = request;
    request
      .then((result) => {
        if (active) setData(result);
      })
      .catch((error: Error) => {
        if (active) setFatal(error.message);
      });
    return () => {
      active = false;
    };
  }, [desktopDashboard]);

  const section = route.section;
  const firstSync = useRef(true);
  useEffect(() => {
    if (firstSync.current) {
      firstSync.current = false;
      return;
    }
    let active = true;
    api
      .dashboard()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [refresh, section]);

  useEffect(() => {
    let active = true;
    loadDetails(path, desktop)
      .then((result) => {
        if (active) setLoaded({ path, details: result });
      })
      .catch((error: Error) => {
        if (active) setLoaded({ path, details: {}, error: error.message });
      });
    return () => {
      active = false;
    };
  }, [path, desktop, refresh]);

  const lastScreen = useRef(path);
  useEffect(() => {
    output.current?.scrollTo(0, 0);
    if (desktop && lastScreen.current !== path)
      output.current?.focus({ preventScroll: true });
    lastScreen.current = path;
  }, [path, desktop]);

  useEffect(() => {
    if (!codeUnit || !codeExercise) return;
    let active = true;
    void readExerciseEditor(codeUnit, codeExercise, path).then(
      (source) => {
        if (active) setEditor(source);
      },
      (error: Error) => {
        if (active) setEditorProblem({ path, text: error.message });
      },
    );
    return () => {
      active = false;
    };
  }, [codeUnit, codeExercise, path]);

  useEffect(() => {
    if (!data) return;
    let active = true;
    api
      .trail()
      .then((result) => {
        if (active) setTrail(result);
      })
      .catch(() => {});
    api
      .algorithms()
      .then((result) => {
        if (active) setAlgorithms(result);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [data]);

  useEffect(() => {
    if (!desktop) return;
    let active = true;
    void api
      .studyTimer()
      .then((timer) => {
        if (active) setStudyTimer(timer);
      })
      .catch((error: Error) => {
        if (active) setTimerError(error.message);
      });
    return () => {
      active = false;
    };
  }, [desktop]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
      if (!desktop)
        setFocus((state) =>
          state.running ? { ...state, seconds: state.seconds + 1 } : state,
        );
    }, 1000);
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPalette((open) => !open);
      }
      if (!desktop && event.ctrlKey && event.key === "`") setPanel("terminal");
      if (desktop && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const target = event.target as HTMLElement | null;
        if (
          target?.closest("input, textarea, select, [contenteditable='true'], .cm-editor")
        )
          return;
        const tab = menus[Number(event.key) - 1];
        if (tab) {
          event.preventDefault();
          goRef.current(tab.path);
        } else if (event.key.toLowerCase() === "b") {
          event.preventDefault();
          openBook();
        } else if (event.key.toLowerCase() === "i") {
          event.preventDefault();
          setInspector((open) => !open);
        } else if (event.key === "?") {
          event.preventDefault();
          setShortcutsOpen((open) => !open);
        } else if (event.key === "Escape") setShortcutsOpen(false);
      }
    }
    window.addEventListener("keydown", shortcut, true);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", shortcut, true);
    };
  }, [desktop]);

  useEffect(() => {
    if (!desktop) return;
    let active = true;
    void api
      .desktopAppearance()
      .then((appearance) => {
        if (!active || !appearance || appearancePending.current) return;
        setAccent(appearance.accent);
        setLight(appearance.light);
      })
      .catch((error: Error) => {
        if (active) setAppearanceError(error.message);
      });
    return () => {
      active = false;
    };
  }, [desktop]);

  function changeAppearance(appearance: DesktopAppearance) {
    setAccent(appearance.accent);
    setLight(appearance.light);
    setAppearanceError("");
    appearancePending.current = (appearancePending.current ?? Promise.resolve())
      .then(() => api.saveDesktopAppearance(appearance))
      .catch((error: Error) => setAppearanceError(error.message));
  }

  // Enquanto a sessão roda, avisa o servidor quando há atividade (no máximo 1 vez por minuto).
  // Sem aviso por 15 minutos, o servidor pausa e conta só até o último sinal.
  const studying = desktop && typeof studyTimer?.startedAt === "number";
  useEffect(() => {
    if (!studying) return;
    let lastBeat = Date.now();
    const beat = () => {
      if (Date.now() - lastBeat < 60_000) return;
      lastBeat = Date.now();
      void api.updateStudyTimer("beat", "").then(setStudyTimer).catch(() => {});
    };
    const refresh = window.setInterval(() => {
      void api.studyTimer().then(setStudyTimer).catch(() => {});
    }, 60_000);
    const pause = () => void api.updateStudyTimer("pause", "").catch(() => {});
    const events = ["pointermove", "pointerdown", "keydown", "wheel"] as const;
    events.forEach((name) => window.addEventListener(name, beat, { passive: true }));
    window.addEventListener("beforeunload", pause);
    return () => {
      window.clearInterval(refresh);
      events.forEach((name) => window.removeEventListener(name, beat));
      window.removeEventListener("beforeunload", pause);
    };
  }, [studying]);

  async function changeStudyTimer(action: StudyTimerAction, confirmed = false) {
    if (!data || timerBusy) return;
    if (action === "finish" && !confirmed && studyTimer) {
      const elapsed = studyTimer.elapsedMs + (studyTimer.startedAt ? Date.now() - studyTimer.startedAt : 0);
      if (elapsed > 3 * 60 * 60 * 1000) {
        setLongSession(true);
        return;
      }
    }
    setLongSession(false);
    setTimerBusy(true);
    setTimerError("");
    try {
      const unit = details?.unit?.id ?? data.currentUnit.id;
      setStudyTimer(await api.updateStudyTimer(action, unit, confirmed));
      setNow(new Date());
      if (action === "finish") {
        const dashboard = await api.dashboard();
        setData(dashboard);
        if (route.section === "progresso") {
          const sessions = await api.studySessions();
          setLoaded((state) =>
            state?.path === path ? { path, details: { sessions } } : state,
          );
        }
      }
    } catch (error) {
      setTimerError(
        error instanceof Error ? error.message : "Não foi possível atualizar a sessão.",
      );
    } finally {
      setTimerBusy(false);
    }
  }

  async function openEditor() {
    if (activeEditor) return "O editor desta aba já está aberto.";
    if (route.section === "unidade" && route.item && !route.exercise) {
      return "Digite cd e pressione Tab para escolher um exercício. Depois use ide.";
    }
    if (route.section === "unidade" && route.item && route.exercise) {
      if (details?.unit?.track === "sql")
        return "Esta missão usa os arquivos SQL da unidade. Rode a suíte com test.";
      setEditor(await readExerciseEditor(route.item, route.exercise, path));
      return;
    }
    if (route.section === "algoritmos" && details?.algorithms) {
      const algorithms = details.algorithms;
      const day = Number(
        route.item ?? algorithms.currentDay ?? algorithms.calendar.length,
      );
      const { practice } = dsaSelection(algorithms, day, route.exercise);
      if (practice && !practice.url && practice.sampleInput !== undefined) {
        const language =
          practiceLanguages.find((entry) => entry === route.lesson) ?? "cpp";
        const key = practiceDraftKey(practice.id, language);
        const { template, filename } = practiceFiles[language];
        setEditor({
          path,
          key,
          practice: practice.id,
          language,
          filename,
          content: localStorage.getItem(key) ?? template,
          revision: "",
        });
        return;
      }
    }
    return "ide: abra um exercício de código ou uma prática local de DSA. Use help.";
  }

  function editCode(content: string) {
    if (!activeEditor) return;
    const next = { ...activeEditor, content };
    setEditor(next);
    try {
      localStorage.setItem(
        next.key,
        next.practice ? content : JSON.stringify({ content, revision: next.revision }),
      );
    } catch {
      setMessage({ path, text: "Rascunho na tela. Salve o código antes de sair." });
    }
  }

  async function executeCode(run: boolean) {
    if (busy) return "Há uma execução em andamento.";
    setBusy(true);
    setMessage(undefined);
    try {
      if (activeEditor?.practice && activeEditor.language) {
        if (!run) {
          localStorage.setItem(activeEditor.key, activeEditor.content);
          return "Rascunho salvo neste navegador.";
        }
        const result = await api.runAlgorithm(
          activeEditor.practice,
          activeEditor.content,
          activeEditor.language,
        );
        const output =
          result.compileError ||
          result.cases
            .map(
              (entry, index) =>
                `[${entry.passed ? "OK" : "FALHA"}] Caso ${index + 1}\nEntrada: ${entry.input}\nEsperada: ${entry.expected}\nObtida: ${entry.actual || "(vazia)"}${entry.error ? "\n" + entry.error : ""}`,
            )
            .join("\n\n");
        setMessage({ path, text: output });
        setTestLog(output);
        setPanel(panelAfterRun);
        if (result.cases.length && result.cases.every((entry) => entry.passed)) {
          markDsaSolved(activeEditor.practice);
          setDsaToday(readDsaToday().length);
        }
        return `${result.cases.filter((entry) => entry.passed).length}/${result.cases.length} casos passaram.`;
      }
      if (route.section === "algoritmos")
        return "Abra a prática local com ide antes de executar test.";
      if (route.section !== "unidade" || !route.item)
        return "Use cd /unidade/<id> para escolher o exercício.";
      if (!run) {
        if (!activeEditor || !route.exercise) return "Use edit dentro do exercício.";
        const saved = await api.saveExerciseSource(
          route.item,
          route.exercise,
          activeEditor,
        );
        setEditor((previous) =>
          previous?.path === path ? { ...previous, ...saved } : previous,
        );
        localStorage.removeItem(activeEditor.key);
        return "Exercício salvo.";
      }
      const response =
        activeEditor && route.exercise
          ? await api.testExerciseSource(route.item, route.exercise, activeEditor)
          : await api.test(
              route.item,
              details?.unit?.track === "sql" ? undefined : route.exercise,
            );
      if (activeEditor && "source" in response) {
        setEditor((previous) =>
          previous?.path === path
            ? { ...previous, ...(response.source as ExerciseSource) }
            : previous,
        );
        localStorage.removeItem(activeEditor.key);
      }
      setLoaded((previous) =>
        previous?.path === path ? { path, details: { unit: response.unit } } : previous,
      );
      setData(await api.dashboard());
      const report = response.noTests
        ? "Esta missão não tem teste individual."
        : showResult(response.result);
      setMessage({ path, text: report });
      setTestLog(report);
      setPanel(panelAfterRun);
      return response.noTests
        ? "Missão sem teste individual."
        : `${response.result.passed}/${response.result.total} testes passaram.`;
    } catch (error) {
      if (error instanceof Error) setMessage({ path, text: error.message });
      throw error;
    } finally {
      setBusy(false);
    }
  }

  async function complete(input: string) {
    const match = pathCompletion(input, path);
    if (!match) return [];
    const { command, prefix, parent, search } = match;
    const verb = command.trimStart().split(/\s+/)[0].toLowerCase();
    try {
      const dashboard = data ?? (await pendingDashboard.current);
      if (!dashboard) return [];
      const trail =
        directoryAt(parent).section === "trilha"
          ? (details?.trail ?? (await api.trail()))
          : undefined;
      const directory = validateDirectory(parent, dashboard, trail);
      const unit =
        directory.section === "unidade" && directory.item && !directory.exercise
          ? details?.unit?.id === directory.item
            ? details.unit
            : await api.unit(directory.item)
          : undefined;
      const algorithms =
        directory.section === "algoritmos" && directory.exercise
          ? (details?.algorithms ?? (await api.algorithms()))
          : undefined;
      const entries = listDirectory(parent, dashboard, { unit, trail, algorithms });
      if (verb === "cd" && parent !== "/") entries.push("../");
      return entries
        .filter(
          (entry) =>
            (verb !== "cd" || entry.endsWith("/")) &&
            entry.toLowerCase().startsWith(search.toLowerCase()),
        )
        .map((entry) => command + prefix + entry);
    } catch {
      return [];
    }
  }

  async function help(argument: string) {
    const requested = argument.trim();
    if (requested === "all")
      return [
        ">> COMANDOS DO FORGEOS",
        "",
        `Linux     ${Object.keys(linuxManual).join("  ")}`,
        `ForgeOS   ${Object.keys(commandHelp).join("  ")}`,
        "",
        "cd + Tab abre as pastas. Setas escolhem. Enter abre.",
        "Ctrl+K foca o prompt. Ctrl+L limpa o terminal.",
        "Page Up / Page Down percorrem a saída da tela.",
        "help <comando> mostra exemplos. map mostra as telas.",
      ].join("\n");
    const manual = commandManual(requested.toLowerCase());
    if (manual) return manual;
    if (requested && !Object.hasOwn(screenMap, requested) && !/^[./~]/.test(requested)) {
      return `Sem ajuda para "${requested}". Use help all ou map.`;
    }
    const section = Object.hasOwn(screenMap, requested)
      ? screenMap[requested as keyof typeof screenMap][0]
      : undefined;
    const target = requested ? resolveForgePath(path, section ?? requested) : path;
    const targetRoute = directoryAt(target);
    const dashboard = data ?? (await pendingDashboard.current);
    if (!dashboard) return "Carregando o currículo. Digite map para consultar as telas.";
    const nearby = target === path && details ? details : await loadDetails(target);
    validateDirectory(target, dashboard, nearby.trail);
    if (
      targetRoute.section === "unidade" &&
      targetRoute.exercise &&
      !nearby.unit?.exercises.some(
        (exercise) => exercise.id.toLowerCase() === targetRoute.exercise?.toLowerCase(),
      )
    ) {
      return "Exercício desconhecido. Use ls na unidade para descobrir o ID.";
    }
    const algorithms = nearby.algorithms;
    const practice =
      algorithms &&
      targetRoute.section === "algoritmos" &&
      dsaSelection(
        algorithms,
        Number(targetRoute.item ?? algorithms.currentDay ?? algorithms.calendar.length),
        targetRoute.exercise,
      ).practice;
    const trailItem = nearby.trail?.nodes
      .find((node) => node.id === targetRoute.item)
      ?.items.find((item) => item.id === targetRoute.exercise);
    const [, title, description] = screenMap[targetRoute.section];
    return [
      `+--[ ${title} / ${target} ]--+`,
      description,
      "",
      ...contextActions(targetRoute, {
        sql: nearby.unit?.track === "sql",
        localAlgorithm: Boolean(
          practice && !practice.url && practice.sampleInput !== undefined,
        ),
        trailTopic: trailItem?.kind === "topic",
        projectMilestones: projects.some(
          (project) => projectSlug(project.id) === targetRoute.item,
        ),
      }).map((action) => `  ${action}`),
      "",
      "ls lista entradas. cd .. volta. map mostra as telas.",
    ].join("\n");
  }

  async function navigate(command: ForgeCommand): Promise<string | void> {
    if (command.kind === "help") return help(command.argument);
    if (command.kind === "man")
      return (
        commandManual(command.argument) ?? "Comando indisponível. Consulte help all."
      );
    const dashboard = data ?? (await pendingDashboard.current);
    if (!dashboard) return "Carregando o currículo…";
    if (command.kind === "cd" || command.kind === "list") {
      const requested =
        command.kind === "cd" && command.path === "-"
          ? workspace.previousPath
          : command.path;
      if (!requested) return "cd: nenhum diretório anterior nesta sessão.";
      let target = resolveForgePath(path, requested);
      const trail =
        directoryAt(target).section === "trilha"
          ? (details?.trail ?? (await api.trail()))
          : undefined;
      const selected = validateDirectory(target, dashboard, trail);
      let unit;
      if (
        selected.section === "unidade" &&
        selected.item &&
        (selected.exercise || command.kind === "list")
      ) {
        unit = await api.unit(selected.item);
        if (selected.exercise) {
          const exercise = unit.exercises.find(
            (item) => item.id.toLowerCase() === selected.exercise!.toLowerCase(),
          );
          if (!exercise)
            throw new Error(`cd: exercício inexistente: ${selected.exercise}`);
          target =
            "/unidade/" +
            [selected.track, selected.item, exercise.id].filter(Boolean).join("/");
        }
      }
      if (command.kind === "list") {
        const algorithms =
          selected.section === "algoritmos" && selected.exercise
            ? (details?.algorithms ?? (await api.algorithms()))
            : undefined;
        return formatListing(
          target,
          dashboard,
          { unit, trail, algorithms },
          command.long,
          command.showHidden,
        );
      }
      setWorkspace((state) =>
        desktop ? desktopPage(target, path) : openWorkspaceTab(state, target),
      );
      return;
    }
    if (command.kind === "tabs")
      return workspace.tabs
        .map(
          (tab, index) =>
            `${tab.id === workspace.active ? "*" : " "} ${index + 1}  ${tab.path}`,
        )
        .join("\n");
    if (command.kind === "tab" || command.kind === "close") {
      const tab =
        command.index === undefined
          ? workspace.tabs.find((entry) => entry.id === workspace.active)
          : workspace.tabs[command.index - 1];
      if (!tab) throw new Error("Aba inexistente. Use tabs.");
      setWorkspace((state) =>
        command.kind === "tab"
          ? selectWorkspaceTab(state, tab.id)
          : closeWorkspaceTab(state, tab.id),
      );
      return;
    }
    if (command.kind === "edit") return openEditor();
    if (command.kind === "focus") {
      if (route.section !== "unidade" || !route.item)
        return "Abra uma unidade e use focus.";
      const unit = await api.focus(route.item);
      setLoaded({ path, details: { unit } });
      setData(await api.dashboard());
      return `Unidade em foco: ${unit.id}.`;
    }
    if (command.kind === "start") {
      if (route.section === "semana" && route.item) {
        const week = getWeek(dashboard, route.item);
        localStorage.setItem(activeWeekKey, JSON.stringify(week.id));
        reread((count) => count + 1);
        return `Semana ${week.number} definida como padrão de /semana.`;
      }
      if (route.section !== "roteiro" || !route.item)
        return "Abra uma semana com cd /semana/<número> e execute start.";
      const day = formation.days[Number(route.item) - 1];
      setStudyStart(day.id);
      reread((count) => count + 1);
      return `Ponto de retomada do roteiro definido na sessão ${day.number}.`;
    }
    if (command.kind === "cat") {
      const target = resolveForgePath(path, command.argument);
      const split = target.lastIndexOf("/");
      const filename = target.slice(split + 1);
      const directory = directoryAt(target.slice(0, split));
      if (
        filename === "README.md" &&
        directory.section === "projetos" &&
        directory.item &&
        !directory.exercise
      ) {
        const project = dashboard.projects.find(
          (entry) => projectSlug(entry.id) === directory.item,
        );
        if (!project) return "Projeto desconhecido.";
        setMessage({ path, text: project.markdown });
        return "README.md exibido na aba.";
      }
      if (
        filename === "README.md" &&
        directory.section === "unidade" &&
        directory.item &&
        !directory.exercise
      ) {
        const unit =
          details?.unit?.id === directory.item
            ? details.unit
            : await api.unit(directory.item);
        setMessage({ path, text: unit.markdown });
        return "README.md exibido na aba.";
      }
      if (
        directory.section === "unidade" &&
        directory.item &&
        directory.exercise &&
        ["código", "codigo", "enunciado"].includes(filename)
      ) {
        const unit =
          details?.unit?.id === directory.item
            ? details.unit
            : await api.unit(directory.item);
        const exercise = unit.exercises.find((item) => item.id === directory.exercise);
        if (!exercise) throw new Error(`cat: arquivo inexistente: ${command.argument}`);
        if (filename === "enunciado")
          return exercise.detail?.objective || exercise.summary;
        const source = await api.exerciseSource(directory.item, exercise.id);
        setMessage({
          path,
          text:
            activeEditor?.path === target.slice(0, split)
              ? activeEditor.content
              : source.content,
        });
        return source.filename;
      }
      return "Uso: cat [caminho/]enunciado, cat [caminho/]código ou cat [caminho/]README.md";
    }
    if (command.kind === "write" || command.kind === "run")
      return executeCode(command.kind === "run");
    if (
      route.section === "conteudo" &&
      (command.kind === "check" ||
        command.kind === "uncheck" ||
        command.kind === "evidence")
    ) {
      const { legacy } = plansAt(route.item, route.exercise);
      if (
        !route.item ||
        (!route.exercise && !legacy) ||
        (route.item === "trilhas" && !route.lesson)
      ) {
        return "Abra uma pauta para registrar seu exemplo ou revisar o roteiro.";
      }
      if (command.kind === "evidence" ? !command.argument : Boolean(command.argument)) {
        return "Use evidence <texto>, check ou uncheck.";
      }
      const key = contentKey(route.item, route.exercise, route.lesson);
      const drafts = contentDrafts();
      const draft = { ...drafts[key] };
      if (command.kind === "evidence") draft.evidence = command.argument;
      else draft.ready = command.kind === "check";
      localStorage.setItem(contentNotesKey, JSON.stringify({ ...drafts, [key]: draft }));
      reread((count) => count + 1);
      return command.kind === "evidence"
        ? "Evidência salva neste navegador."
        : command.kind === "check"
          ? "Roteiro marcado como revisado."
          : "Marcação de revisão removida.";
    }
    if (command.kind === "check" || command.kind === "uncheck") {
      const checked = command.kind === "check";
      if (route.section === "trilha" && route.item && details?.trail) {
        const node = details.trail.nodes.find((entry) => entry.id === route.item);
        const topic = node?.items.find(
          (entry) => entry.id === (route.exercise ?? command.argument),
        );
        if (topic?.kind !== "topic" || (route.exercise && command.argument))
          return "Abra um tópico da trilha e use check ou uncheck.";
        const trail = await api.trailItem(topic.id, checked);
        setLoaded({ path, details: { trail } });
        setData(await api.dashboard());
        return checked ? "Tópico marcado." : "Marcação do tópico removida.";
      }
      if (route.section === "linux" && route.item && !command.argument) {
        const checkedLabs = new Set(readLocal<string[]>(linuxChecksKey, []));
        updateMark(checkedLabs, route.item, checked);
        localStorage.setItem(linuxChecksKey, JSON.stringify([...checkedLabs]));
        reread((count) => count + 1);
        return checked
          ? "Prática de terminal concluída."
          : "Marcação da prática removida.";
      }
      if (route.section === "algoritmos" && details?.algorithms) {
        if (command.argument) return "Use check ou uncheck nesta sessão.";
        const day = Number(
          route.item ??
            details.algorithms.currentDay ??
            details.algorithms.calendar.length,
        );
        const algorithms = await api.algorithmDay(day, checked);
        setLoaded({ path, details: { algorithms } });
        return `Sessão de algoritmos ${day}: ${checked ? "[x]" : "[ ]"}.`;
      }
      if (route.section === "roteiro") {
        const day = Number(route.item ?? currentFormationDay());
        if (command.argument) {
          const step = sessionSteps.find((item) => item === command.argument);
          if (!step) return "Etapas disponíveis: estudo, pratica.";
          const records = readLocal<Record<number, string[]>>(sessionChecksKey, {});
          const marks = new Set(records[day]);
          updateMark(marks, step, checked);
          localStorage.setItem(
            sessionChecksKey,
            JSON.stringify({ ...records, [day]: [...marks] }),
          );
        } else {
          const complete = new Set(readBrowserFormationDays());
          updateMark(complete, day, checked);
          localStorage.setItem(formationStorageKey, JSON.stringify([...complete]));
        }
        reread((count) => count + 1);
        return `Dia ${day}${command.argument ? " / " + command.argument : ""}: ${checked ? "[x]" : "[ ]"}.`;
      }
      if (route.section === "unidade" && route.item) {
        const exercise = route.exercise ?? command.argument;
        if (!exercise)
          return "Use check <exercício> na unidade ou check dentro da missão.";
        if (route.exercise && command.argument)
          return "Use check ou uncheck dentro da missão.";
        const unit = await api.markMission(route.item, exercise, checked);
        setLoaded({ path, details: { unit } });
        setData(await api.dashboard());
        return checked ? "Missão marcada como feita." : "Marcação manual removida.";
      }
    }
    if (
      (command.kind === "meta" ||
        command.kind === "check" ||
        command.kind === "uncheck" ||
        command.kind === "evidence") &&
      route.section === "semana"
    ) {
      const week = getWeek(dashboard, route.item);
      const records = readLocal<
        Record<string, { goals?: string[]; evidence?: string; nextStep?: string }>
      >(weekStorageKey, {});
      const record = { ...records[week.id] };
      if (command.kind === "evidence") {
        if (!command.argument)
          return "Use evidence <texto> para registrar uma evidência.";
        record.evidence = command.argument;
      } else {
        if (route.exercise && command.argument)
          return "Use check ou uncheck para a frente aberta.";
        const front = route.exercise ?? command.argument;
        const domain = studyDomains.find((entry) => entry.id === front);
        if (!domain) return "Use check <frente>. Digite help para ver os IDs.";
        const goals = new Set(record.goals ?? []);
        updateMark(
          goals,
          front,
          command.kind === "meta" ? !goals.has(front) : command.kind === "check",
        );
        record.goals = [...goals];
      }
      localStorage.setItem(
        weekStorageKey,
        JSON.stringify({ ...records, [week.id]: record }),
      );
      reread((count) => count + 1);
      return "Semana atualizada.";
    }
    if (
      (command.kind === "meta" ||
        command.kind === "check" ||
        command.kind === "uncheck") &&
      route.section === "projetos" &&
      route.item
    ) {
      const project = projects.find((entry) => projectSlug(entry.id) === route.item);
      const milestone = route.exercise ?? command.argument;
      if (
        (route.exercise && command.argument) ||
        !project?.milestones.some((item) => item.id === milestone)
      )
        return "Abra um marco ou informe o ID com check <marco>.";
      const key = `${project.id}/${milestone}`;
      const marks = new Set(readLocal<string[]>(milestoneStorageKey, []));
      updateMark(
        marks,
        key,
        command.kind === "meta" ? !marks.has(key) : command.kind === "check",
      );
      localStorage.setItem(milestoneStorageKey, JSON.stringify([...marks]));
      reread((count) => count + 1);
      return "Marco atualizado.";
    }
    if (command.kind === "hint" && route.section === "unidade" && route.item) {
      const level = Number(command.argument);
      if (![1, 2, 3].includes(level)) return "Uso: hint <1-3>";
      const unit = await api.revealHint(route.item, level);
      setLoaded({ path, details: { unit } });
      return `Dica ${level} aberta na aba.`;
    }
    if (command.kind === "reflect" && route.section === "unidade" && route.item) {
      const [confidence, ...words] = command.argument.split(" ");
      if (!/^[1-5]$/.test(confidence) || !words.length)
        return "Uso: reflect <confiança de 1 a 5> <reflexão>";
      const unit = await api.saveReflection(
        route.item,
        words.join(" "),
        Number(confidence),
      );
      setLoaded({ path, details: { unit } });
      setData(await api.dashboard());
      return unit.gate.badge
        ? "Reflexão salva. ★ Selo da unidade conquistado."
        : "Reflexão salva.";
    }
    if (command.kind === "log") {
      const [minutes, ...summary] = command.argument.split(" ");
      if (!/^\d+$/.test(minutes) || !summary.length) return "Uso: log <minutos> <resumo>";
      await api.session({
        minutes: Number(minutes),
        summary: summary.join(" "),
        unitId:
          route.section === "unidade"
            ? (route.item ?? dashboard.currentUnit.id)
            : dashboard.currentUnit.id,
      });
      setData(await api.dashboard());
      return "Sessão registrada.";
    }
    return "Comando indisponível neste diretório. Use help.";
  }

  function editorAction(run: boolean) {
    void executeCode(run)
      .then((text) => {
        if (text && !run) setMessage({ path, text });
      })
      .catch((error: Error) => setMessage({ path, text: error.message }));
  }

  function desktopAction(command: ForgeCommand) {
    void navigate(command)
      .then((text) => {
        if (text) setMessage({ path, text });
      })
      .catch((error: Error) => setMessage({ path, text: error.message }));
  }

  const needsDetails =
    (route.section === "unidade" && route.item) ||
    route.section === "algoritmos" ||
    route.section === "trilha" ||
    (route.section === "conteudo" && route.item === "algoritmos" && route.exercise);
  const screenProblem = !data
    ? fatal || "Inicializando ForgeOS…"
    : loaded?.path === path && loaded.error
      ? loaded.error
      : needsDetails && !details
        ? "Lendo diretório…"
        : undefined;
  const [title, ...body] =
    data && !screenProblem
      ? renderForgeScreen(path, data, details ?? {})
      : [screenMap[route.section][1], screenProblem ?? ""];

  const roots = useMemo(() => (trail ? buildExplorer(trail) : undefined), [trail]);
  const currentLevel = roots?.find((root) => root.state === "current") ?? roots?.[0];
  type Node = NonNullable<typeof roots>[number];
  const findCurrent = (nodes: Node[]): Node | undefined => {
    for (const node of nodes) {
      if (node.kind === "item" && node.state === "current") return node;
      const found = findCurrent(node.children ?? []);
      if (found) return found;
    }
  };
  const nextStep = roots ? findCurrent(roots)?.label : undefined;
  const bar = systemBar({
    levelName: currentLevel?.label ?? "ForgeOS",
    percent: trail?.sheet.xpPercent ?? 0,
    dsaToday,
    focusSeconds: focus.seconds,
    now,
    next: nextStep,
  });
  const dsaPractice = algorithms?.practices.find(
    (practice) => practice.id === algorithms.currentId,
  );
  const go = (target: string) => {
    void navigate({ kind: "cd", path: target }).catch((error: Error) =>
      setMessage({ path, text: error.message }),
    );
  };
  useEffect(() => {
    goRef.current = go;
  });
  const studyResults = useMemo(
    () =>
      desktop && data
        ? [
            ...Object.values(screenMap)
              .filter(([path]) => path !== "/linux")
              .map(([path, label]) => ({
                id: path,
                label,
                path,
                category: "Navegação",
              })),
            ...data.units.map((unit) => ({
              id: unit.id,
              label: unit.title,
              path: "/unidade/" + unit.id,
              category: "Unidade",
            })),
            ...data.projects.map((project) => ({
              id: project.id,
              label: project.title,
              path: "/projetos/" + projectSlug(project.id),
              category: "Projeto",
            })),
            ...(trail?.nodes ?? []).map((node) => ({
              id: node.id,
              label: node.title,
              path: "/trilha/" + node.id,
              category: "Trilha",
            })),
          ]
        : undefined,
    [desktop, data, trail],
  );
  const selectedUnit = desktop ? details?.unit : undefined;
  const selectedExercise = route.exercise
    ? selectedUnit?.exercises.find((entry) => entry.id === route.exercise)
    : undefined;
  const previous = directoryAt(workspace.previousPath ?? "/");
  const sourceError = editorProblem?.path === path ? editorProblem.text : undefined;
  const result = message?.path === path ? message.text : undefined;
  // Submissão aceita: registra a tentativa resolvida no servidor e, quando os dois
  // problemas da sessão estão aceitos, marca a sessão como concluída.
  const markSolved = (id: string, accepted?: DsaAccepted) => {
    markDsaSolved(id);
    setDsaToday(readDsaToday().length);
    if (!accepted) return;
    saveDsaAccepted(id);
    const routeDay =
      route.section === "algoritmos" && route.item ? Number(route.item) : undefined;
    void (async () => {
      try {
        let next = await api.algorithmAttempt({
          requestId: `sub-${id}-${Date.now()}`
            .replace(/[^a-zA-Z0-9-]/g, "-")
            .slice(0, 80),
          practiceId: id,
          minutes: Math.min(120, Math.max(1, accepted.minutes)),
          result: "autonomous",
          difficulty: "Submissão aceita no ForgeOS.",
          notes: `Aceito em ${practiceLanguageLabels[accepted.language]}: ${accepted.passed}/${accepted.total} casos, ${accepted.timeMs} ms.`,
          reviewDays: 7,
        });
        const day = routeDay ?? dsaDayOf(next, id);
        if (
          day &&
          !next.completedDays.includes(day) &&
          dsaSessionPractices(next, day).every((practice) => dsaSolved(practice))
        )
          next = await api.algorithmDay(day, true);
        setAlgorithms(next);
        setRefresh((value) => value + 1);
      } catch (error) {
        setMessage({
          path,
          text: error instanceof Error ? error.message : String(error),
        });
      }
    })();
  };

  return (
    <main
      className={desktop ? "ide ide--desktop" : "ide"}
      data-exercise-focus={exerciseFocused || undefined}
      data-mode={desktop ? (light ? "light" : "dark") : undefined}
      data-accent={desktop ? accent : undefined}
    >
      <SyncIndicator />
      {desktop && (
        <a
          className="desktop-skip-link"
          href="#desktop-content"
          onClick={(event) => {
            event.preventDefault();
            output.current?.focus();
          }}
        >
          Ir para o conteúdo
        </a>
      )}
      {desktop && (
        <DesktopContextMenu
          onOpen={go}
          back={workspace.previousPath}
          app={{
            palette: () => setPalette(true),
            refresh: () => setRefresh((value) => value + 1),
            toggleTheme: () => changeAppearance({ accent, light: !light }),
            shortcuts: () => setShortcutsOpen(true),
            focus: canFocusExercise
              ? () => setExerciseFocus((value) => !value)
              : undefined,
            light,
          }}
        />
      )}
      {desktop && <TitleBar>{appearanceError || undefined}</TitleBar>}
      {booting ? (
        <BootScreen
          onDone={endBoot}
          lines={[
            `trilha ${currentLevel?.label ?? "carregando"}`,
            `DSA hoje ${dsaToday}/2`,
            "Ctrl+K abre os comandos",
          ]}
        />
      ) : null}
      {desktop ? (
        <DesktopHeader
          path={path}
          onOpen={go}
          onPalette={() => setPalette(true)}
          onExplorer={() => setDrawer(true)}
          inspector={inspector}
          onInspector={() => setInspector((open) => !open)}
          exerciseFocused={exerciseFocused}
          onExerciseFocus={
            canFocusExercise ? () => setExerciseFocus((value) => !value) : undefined
          }
          light={light}
          onMode={() => changeAppearance({ accent, light: !light })}
        />
      ) : (
        <OsBar
          left={bar.left}
          right={bar.right}
          onOpen={go}
          onPalette={() => setPalette(true)}
          onExplorer={() => setDrawer(true)}
          onFocusToggle={() =>
            setFocus((state) => ({ ...state, running: !state.running }))
          }
          onTerminal={() => setPanel("terminal")}
        />
      )}
      <div
        className="ide-body"
        data-inspector={desktop && inspector ? "open" : undefined}
      >
        <Explorer
          roots={roots}
          active={desktop ? path : undefined}
          open={drawer}
          onOpen={go}
          onClose={() => setDrawer(false)}
        />
        <section className="ide-main" aria-label={`Tela ${path}`}>
          {!desktop && (
            <EditorTabs
              tabs={workspace.tabs}
              active={workspace.active}
              onSelect={(id) => setWorkspace((state) => selectWorkspaceTab(state, id))}
              onClose={(id) => setWorkspace((state) => closeWorkspaceTab(state, id))}
            />
          )}
          <div
            className="ide-editor os-output"
            ref={output}
            id={desktop ? "desktop-content" : undefined}
            tabIndex={desktop ? -1 : undefined}
            role={desktop ? "region" : undefined}
            aria-label={desktop ? title : undefined}
          >
            {desktop && data ? (
              screenProblem ? (
                <p role={loaded?.error ? "alert" : "status"}>
                  {screenProblem === "Lendo diretório…"
                    ? "Carregando conteúdo…"
                    : screenProblem}
                </p>
              ) : selectedUnit && selectedExercise ? (
                <DesktopExercise
                  key={path}
                  unit={selectedUnit}
                  exercise={selectedExercise}
                  onOpen={go}
                  onHint={(level) => navigate({ kind: "hint", argument: String(level) })}
                  onCheck={() => desktopAction({ kind: "check", argument: "" })}
                  onRun={() => editorAction(true)}
                  onSave={() => editorAction(false)}
                  filename={activeEditor?.filename}
                  sourceError={sourceError}
                  busy={busy}
                  message={result}
                  loading={Boolean(codeExercise && !activeEditor && !sourceError)}
                  editor={
                    activeEditor && (
                      <Suspense fallback={<p role="status">Carregando editor…</p>}>
                        <CodePad
                          key={activeEditor.path}
                          appearance="study"
                          filename={activeEditor.filename}
                          context={activeEditor.context}
                          initial={activeEditor.content}
                          busy={busy}
                          onChange={editCode}
                          onRun={() => editorAction(true)}
                          onSave={() => editorAction(false)}
                        />
                      </Suspense>
                    )
                  }
                />
              ) : selectedUnit ? (
                <DesktopLesson
                  key={selectedUnit.id}
                  unit={selectedUnit}
                  units={data.units}
                  onOpen={go}
                  startAtExercises={Boolean(
                    previous.item === selectedUnit.id && previous.exercise,
                  )}
                  busy={busy}
                  onRun={() => editorAction(true)}
                  onReflect={(confidence, text) =>
                    navigate({ kind: "reflect", argument: `${confidence} ${text}` })
                  }
                />
              ) : (
                <DesktopPages
                  key={path}
                  path={path}
                  title={title}
                  body={body}
                  details={details}
                  data={data}
                  onOpen={go}
                  onSolved={markSolved}
                  onCheck={(done) =>
                    desktopAction({ kind: done ? "check" : "uncheck", argument: "" })
                  }
                />
              )
            ) : (
              <>
                {path === "/" ? (
                  <pre className="os-wordmark" aria-hidden="true">
                    {[
                      "FFFF  OOO  RRR   GGG  EEEE",
                      "F    O   O R  R G     E",
                      "FFF  O   O RRR  G GG  EEE",
                      "F    O   O R R  G  G  E",
                      "F     OOO  R  R  GGG  EEEE",
                    ].join("\n")}
                  </pre>
                ) : null}
                <h1 className="os-output-title">{title}</h1>
                <pre className="os-screen">
                  {body.map((line, index) => {
                    const text = line.trimStart();
                    const style = text.startsWith("$ ")
                      ? "os-command-line"
                      : text.startsWith(">>")
                        ? "os-section-line"
                        : text.startsWith("[x]")
                          ? "os-done-line"
                          : undefined;
                    return (
                      <span className={style} key={index}>
                        {line}
                        {index < body.length - 1 ? "\n" : ""}
                      </span>
                    );
                  })}
                </pre>
              </>
            )}
            {!desktop && activeEditor ? (
              <section className="os-editor" aria-label="Editor de código">
                <header>
                  <strong>{activeEditor.filename}</strong>
                  <span>^S salvar · ^Enter rodar · ^` terminal</span>
                </header>
                <Suspense fallback={<p role="status">Carregando editor…</p>}>
                  <CodePad
                    key={activeEditor.path}
                    autoFocus
                    filename={activeEditor.filename}
                    context={activeEditor.context}
                    initial={activeEditor.content}
                    busy={busy}
                    onChange={editCode}
                    onRun={() => editorAction(true)}
                    onSave={() => editorAction(false)}
                  />
                </Suspense>
              </section>
            ) : null}
            {result && !selectedExercise ? (
              <pre
                aria-live={desktop ? "polite" : undefined}
                className="os-result"
                role="region"
                aria-label="Resultado da execução"
              >
                {result}
              </pre>
            ) : null}
          </div>
          {!desktop && (
            <BottomPanel
              tab={panel}
              onTab={setPanel}
              panes={{
                testes: (
                  <pre>
                    {testLog ||
                      "Rode test numa missão ou nos casos de DSA. O resultado aparece aqui."}
                  </pre>
                ),
                dsa: dsaPractice ? (
                  <AlgorithmWorkbench
                    key={dsaPractice.id}
                    practiceId={dsaPractice.id}
                    onSolved={markSolved}
                  />
                ) : (
                  <p className="ide-muted">
                    {algorithms
                      ? "A prática de hoje usa a plataforma indicada no enunciado. Abra /algoritmos."
                      : "Carregando DSA…"}
                  </p>
                ),
                terminal: (
                  <CommandBar
                    location={path}
                    onNavigate={navigate}
                    onComplete={complete}
                    onPage={(direction) => {
                      const viewport = output.current;
                      if (viewport)
                        viewport.scrollBy(0, direction * viewport.clientHeight * 0.85);
                    }}
                  />
                ),
              }}
            />
          )}
        </section>
        <ConfirmDialog
          open={longSession}
          title="Salvar uma sessão de mais de 3 horas?"
          description="Confira se você estudou mesmo todo esse tempo. Se cancelar, a sessão continua como está."
          confirmLabel="Salvar sessão"
          onConfirm={() => void changeStudyTimer("finish", true)}
          onCancel={() => setLongSession(false)}
        />
        {desktop && inspector && (
          <DesktopInspector
            sheet={trail?.sheet}
            timer={studyTimer}
            now={now.getTime()}
            dsaToday={dsaToday}
            onOpen={go}
            timerBusy={timerBusy}
            timerError={timerError}
            recentSessions={data?.recentSessions ?? []}
            onTimer={(action) => void changeStudyTimer(action)}
          />
        )}
      </div>
      {desktop && (
        <DesktopStatus
          accent={accent}
          onAccent={(color) => changeAppearance({ accent: color, light })}
          level={currentLevel?.label}
          mode={
            menus.find(
              (menu) =>
                (menu.path === "/" ? path === "/" : path.startsWith(menu.path)) ||
                menu.match.some((prefix) => path.startsWith(prefix)),
            )?.label
          }
          clock={now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
        />
      )}
      {desktop && (
        <ShortcutHelp open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      )}
      <CommandPalette
        studyResults={studyResults}
        open={palette}
        onClose={() => setPalette(false)}
        onOpen={go}
      />
      {desktop && <BooksOverlay />}
    </main>
  );
}
