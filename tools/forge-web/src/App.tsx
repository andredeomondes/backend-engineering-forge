import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { api } from "./api";
import { CommandBar } from "./components/CommandBar";
import { projects } from "./components/ProjectsView";
import { directoryAt, formation, listDirectory, milestoneStorageKey, readLocal, sessionChecksKey, sessionSteps, studyDomains, validateDirectory, weekStorageKey } from "./lib/forge-directories";
import { pathCompletion, resolveForgePath, type ForgeCommand } from "./lib/forge-commands";
import { currentFormationDay, formatListing, getWeek, renderForgeScreen, type Details } from "./lib/forge-screen";
import { formationStorageKey, readBrowserFormationDays, setStudyStart } from "./lib/roadmap-progress";
import { linuxChecksKey, linuxManual } from "./lib/linux-guide";
import { closeWorkspaceTab, initialTabs, openWorkspaceTab, selectWorkspaceTab } from "./lib/workspace-tabs";
import type { DashboardData, ExerciseSource, TestResult } from "./types";

const CodePad = lazy(async () => ({ default: (await import("./components/unit/CodePad")).CodePad }));
const javaTemplate = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        // Escreva a sua tentativa.
    }
}
`;

type Editor = ExerciseSource & { path: string; key: string; practice?: string };
const editorKey = (unit: string, exercise: string) => `forge-code-draft-v2:${unit}:${exercise}`;
const showResult = (result: TestResult) =>
  `[${result.success ? "OK" : "FALHA"}] ${result.passed}/${result.total} testes passaram.\n\n${result.output}`;

function updateMark<T>(marks: Set<T>, item: T, complete: boolean) {
  if (complete) marks.add(item);
  else marks.delete(item);
}

export function App() {
  const [workspace, setWorkspace] = useState(initialTabs);
  const tabStrip = useRef<HTMLDivElement>(null);
  const path = workspace.tabs.find((tab) => tab.id === workspace.active)!.path;
  const route = directoryAt(path);
  const [data, setData] = useState<DashboardData>();
  const pendingDashboard = useRef<Promise<DashboardData> | undefined>(undefined);
  const [loaded, setLoaded] = useState<{ path: string; details: Details; error?: string }>();
  const [fatal, setFatal] = useState("");
  const [editor, setEditor] = useState<Editor>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ path: string; text: string }>();
  const [, reread] = useState(0);
  const activeEditor = editor?.path === path ? editor : undefined;
  const details = loaded?.path === path ? loaded.details : undefined;

  useEffect(() => {
    let active = true;
    const request = pendingDashboard.current ?? api.dashboard();
    pendingDashboard.current = request;
    request.then((result) => { if (active) setData(result); })
      .catch((error: Error) => { if (active) setFatal(error.message); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    const destination = directoryAt(path);
    async function load(): Promise<Details> {
      if (destination.section === "unidade" && destination.item) return { unit: await api.unit(destination.item) };
      if (destination.section === "algoritmos") return { algorithms: await api.algorithms() };
      if (destination.section === "trilha") return { trail: await api.trail() };
      return {};
    }
    load().then((result) => { if (active) setLoaded({ path, details: result }); })
      .catch((error: Error) => { if (active) setLoaded({ path, details: {}, error: error.message }); });
    return () => { active = false; };
  }, [path]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const strip = tabStrip.current;
    const tab = strip?.querySelector<HTMLElement>('[aria-current="page"]');
    if (strip && tab) {
      const bounds = strip.getBoundingClientRect();
      const active = tab.getBoundingClientRect();
      if (active.left < bounds.left) strip.scrollLeft += active.left - bounds.left;
      if (active.right > bounds.right) strip.scrollLeft += active.right - bounds.right;
    }
  }, [path]);

  async function openEditor() {
    if (activeEditor) return "O editor desta aba já está aberto.";
    if (route.section === "unidade" && route.item && route.exercise) {
      const source = await api.exerciseSource(route.item, route.exercise);
      const key = editorKey(route.item, route.exercise);
      const draft = readLocal<{ content: string; revision: string } | null>(key, null);
      setEditor({ ...source, ...(draft ?? {}), key, path });
      return;
    }
    if (route.section === "algoritmos" && details?.algorithms) {
      const algorithms = details.algorithms;
      const day = Number(route.item ?? algorithms.currentDay ?? 60);
      const session = algorithms.calendar[day - 1];
      const practice = algorithms.practices.find((item) => item.id === session.practiceId);
      if (practice && !practice.url && practice.sampleInput !== undefined) {
        const key = `forge-algorithm-draft-v1:${practice.id}`;
        setEditor({ path, key, practice: practice.id, filename: "Main.java", content: localStorage.getItem(key) ?? javaTemplate, revision: "" });
        return;
      }
    }
    return "edit: abra uma missão de código ou uma prática local de algoritmos.";
  }

  function editCode(content: string) {
    if (!activeEditor) return;
    const next = { ...activeEditor, content };
    setEditor(next);
    try {
      localStorage.setItem(next.key, next.practice ? content : JSON.stringify({ content, revision: next.revision }));
    } catch { setMessage({ path, text: "Rascunho na tela. Use write para salvar." }); }
  }

  async function executeCode(run: boolean) {
    if (busy) return "Há uma execução em andamento.";
    setBusy(true);
    setMessage(undefined);
    try {
      if (activeEditor?.practice) {
        if (!run) return "Rascunho Java salvo neste navegador.";
        const result = await api.runAlgorithm(activeEditor.practice, activeEditor.content);
        const output = result.compileError || result.cases.map((entry, index) =>
          `[${entry.passed ? "OK" : "FALHA"}] Caso ${index + 1}\nEntrada: ${entry.input}\nEsperada: ${entry.expected}\nObtida: ${entry.actual || "(vazia)"}${entry.error ? "\n" + entry.error : ""}`).join("\n\n");
        setMessage({ path, text: output });
        return `${result.cases.filter((entry) => entry.passed).length}/${result.cases.length} casos passaram.`;
      }
      if (route.section === "algoritmos") return "Use edit para abrir a prática Java local antes de executar test.";
      if (route.section !== "unidade" || !route.item) return "Use cd /unidade/<id> para escolher o exercício.";
      if (!run) {
        if (!activeEditor || !route.exercise) return "Use edit dentro do exercício.";
        const saved = await api.saveExerciseSource(route.item, route.exercise, activeEditor);
        setEditor({ ...activeEditor, ...saved });
        localStorage.removeItem(activeEditor.key);
        return "Exercício salvo.";
      }
      const response = activeEditor && route.exercise
        ? await api.testExerciseSource(route.item, route.exercise, activeEditor)
        : await api.test(route.item, details?.unit?.track === "sql" ? undefined : route.exercise);
      if (activeEditor && "source" in response) {
        setEditor({ ...activeEditor, ...(response.source as ExerciseSource) });
        localStorage.removeItem(activeEditor.key);
      }
      setLoaded({ path, details: { unit: response.unit } });
      setData(await api.dashboard());
      setMessage({ path, text: response.noTests ? "Esta missão não tem teste individual." : showResult(response.result) });
      return response.noTests ? "Missão sem teste individual." : `${response.result.passed}/${response.result.total} testes passaram.`;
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
      const dashboard = data ?? await pendingDashboard.current;
      if (!dashboard) return [];
      const directory = validateDirectory(parent, dashboard.units);
      const unit = directory.section === "unidade" && directory.item && !directory.exercise
        ? details?.unit?.id === directory.item ? details.unit : await api.unit(directory.item)
        : undefined;
      const entries = listDirectory(parent, dashboard, unit);
      if (verb === "cd" && parent !== "/") entries.push("../");
      return entries
        .filter((entry) => (verb !== "cd" || entry.endsWith("/")) && entry.toLowerCase().startsWith(search.toLowerCase()))
        .map((entry) => command + prefix + entry);
    } catch {
      return [];
    }
  }

  async function navigate(command: ForgeCommand): Promise<string | void> {
    if (!data) return "Carregando o currículo…";
    if (command.kind === "cd" || command.kind === "list") {
      const requested = command.kind === "cd" && command.path === "-" ? workspace.previousPath : command.path;
      if (!requested) return "cd: nenhum diretório anterior nesta sessão.";
      let target = resolveForgePath(path, requested);
      const selected = validateDirectory(target, data.units);
      let unit;
      if (selected.section === "unidade" && selected.item && (selected.exercise || command.kind === "list")) {
        unit = await api.unit(selected.item);
        if (selected.exercise) {
          const exercise = unit.exercises.find((item) => item.id.toLowerCase() === selected.exercise!.toLowerCase());
          if (!exercise) throw new Error(`cd: exercício inexistente: ${selected.exercise}`);
          target = `/unidade/${selected.item}/${exercise.id}`;
        }
      }
      if (command.kind === "list") return formatListing(target, data, unit, command.long, command.showHidden);
      setWorkspace((state) => openWorkspaceTab(state, target));
      return;
    }
    if (command.kind === "tabs") return workspace.tabs.map((tab, index) =>
      `${tab.id === workspace.active ? "*" : " "} ${index + 1}  ${tab.path}`).join("\n");
    if (command.kind === "tab" || command.kind === "close") {
      const tab = command.index === undefined ? workspace.tabs.find((entry) => entry.id === workspace.active) : workspace.tabs[command.index - 1];
      if (!tab) throw new Error("Aba inexistente. Use tabs.");
      setWorkspace((state) => command.kind === "tab" ? selectWorkspaceTab(state, tab.id) : closeWorkspaceTab(state, tab.id));
      return;
    }
    if (command.kind === "edit") return openEditor();
    if (command.kind === "start") {
      if (route.section !== "roteiro" || !route.item) return "Escolha um dia com cd /roteiro/<dia> e execute start.";
      const day = formation.days[Number(route.item) - 1];
      setStudyStart(day.id);
      reread((count) => count + 1);
      return `Ponto de retomada definido no Dia ${day.number}. Use cd ~ para abrir Hoje.`;
    }
    if (command.kind === "man") {
      const manual = Object.hasOwn(linuxManual, command.argument) ? linuxManual[command.argument] : undefined;
      return manual ? `${manual.usage}\n${manual.description}\n$ ${manual.example}` : "Tópico indisponível. Consulte help ou cd /linux.";
    }
    if (command.kind === "cat") {
      const target = resolveForgePath(path, command.argument);
      const split = target.lastIndexOf("/");
      const filename = target.slice(split + 1);
      const directory = directoryAt(target.slice(0, split));
      if (filename === "README.md" && directory.section === "unidade" && directory.item && !directory.exercise) {
        const unit = details?.unit?.id === directory.item ? details.unit : await api.unit(directory.item);
        setMessage({ path, text: unit.markdown });
        return "README.md exibido na aba.";
      }
      if (directory.section === "unidade" && directory.item && directory.exercise && ["código", "codigo", "enunciado"].includes(filename)) {
        const unit = details?.unit?.id === directory.item ? details.unit : await api.unit(directory.item);
        const exercise = unit.exercises.find((item) => item.id === directory.exercise);
        if (!exercise) throw new Error(`cat: arquivo inexistente: ${command.argument}`);
        if (filename === "enunciado") return exercise.detail?.objective || exercise.summary;
        const source = await api.exerciseSource(directory.item, exercise.id);
        setMessage({ path, text: activeEditor?.path === target.slice(0, split) ? activeEditor.content : source.content });
        return source.filename;
      }
      return "Uso: cat [caminho/]enunciado, cat [caminho/]código ou cat [caminho/]README.md";
    }
    if (command.kind === "write" || command.kind === "run") return executeCode(command.kind === "run");
    if (command.kind === "check" || command.kind === "uncheck") {
      const checked = command.kind === "check";
      if (route.section === "linux" && route.item && !command.argument) {
        const checkedLabs = new Set(readLocal<string[]>(linuxChecksKey, []));
        updateMark(checkedLabs, route.item, checked);
        localStorage.setItem(linuxChecksKey, JSON.stringify([...checkedLabs]));
        reread((count) => count + 1);
        return checked ? "Prática de terminal concluída." : "Marcação da prática removida.";
      }
      if (route.section === "algoritmos" && details?.algorithms) {
        if (command.argument) return "Use check ou uncheck nesta sessão.";
        const day = Number(route.item ?? details.algorithms.currentDay ?? 60);
        const algorithms = await api.algorithmDay(day, checked);
        setLoaded({ path, details: { algorithms } });
        return `Sessão de algoritmos ${day}: ${checked ? "[x]" : "[ ]"}.`;
      }
      if (route.section === "hoje" || route.section === "roteiro") {
        const day = Number(route.item ?? currentFormationDay());
        if (command.argument) {
          const step = sessionSteps.find((item) => item === command.argument);
          if (!step) return "Etapas disponíveis: estudo, pratica, ingles.";
          const records = readLocal<Record<number, string[]>>(sessionChecksKey, {});
          const marks = new Set(records[day]);
          updateMark(marks, step, checked);
          localStorage.setItem(sessionChecksKey, JSON.stringify({ ...records, [day]: [...marks] }));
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
        if (!exercise) return "Use check <exercício> na unidade ou check dentro da missão.";
        if (route.exercise && command.argument) return "Use check ou uncheck dentro da missão.";
        const unit = await api.markMission(route.item, exercise, checked);
        setLoaded({ path, details: { unit } });
        setData(await api.dashboard());
        return checked ? "Missão marcada como feita." : "Marcação manual removida.";
      }
    }
    if ((command.kind === "meta" || command.kind === "check" || command.kind === "uncheck" || command.kind === "evidence") &&
      route.section === "semana") {
      if (!command.argument) return "Informe o ID da meta ou um texto de evidência.";
      const week = getWeek(route.item);
      const records = readLocal<Record<string, { goals?: string[]; evidence?: string; nextStep?: string }>>(weekStorageKey, {});
      const record = { ...records[week.id] };
      if (command.kind === "evidence") record.evidence = command.argument;
      else {
        if (!studyDomains.some((domain) => domain.id === command.argument)) return "Meta desconhecida.";
        const goals = new Set(record.goals ?? []);
        updateMark(goals, command.argument, command.kind === "meta" ? !goals.has(command.argument) : command.kind === "check");
        record.goals = [...goals];
      }
      localStorage.setItem(weekStorageKey, JSON.stringify({ ...records, [week.id]: record }));
      reread((count) => count + 1);
      return "Semana atualizada.";
    }
    if ((command.kind === "meta" || command.kind === "check" || command.kind === "uncheck") && route.section === "projetos" && route.item) {
      const project = projects.find((entry) => entry.name.toLowerCase() === route.item);
      if (!project?.milestones.some((item) => item.id === command.argument)) return "Marco desconhecido nesta pasta.";
      const key = `${project.id}/${command.argument}`;
      const marks = new Set(readLocal<string[]>(milestoneStorageKey, []));
      updateMark(marks, key, command.kind === "meta" ? !marks.has(key) : command.kind === "check");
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
      if (!/^[1-5]$/.test(confidence) || !words.length) return "Uso: reflect <confiança de 1 a 5> <reflexão>";
      const unit = await api.saveReflection(route.item, words.join(" "), Number(confidence));
      setLoaded({ path, details: { unit } });
      setData(await api.dashboard());
      return unit.gate.badge ? "Reflexão salva. ★ Selo da unidade conquistado." : "Reflexão salva.";
    }
    if (command.kind === "log") {
      const [minutes, ...summary] = command.argument.split(" ");
      if (!/^\d+$/.test(minutes) || !summary.length) return "Uso: log <minutos> <resumo>";
      await api.session({ minutes: Number(minutes), summary: summary.join(" "), unitId: route.section === "unidade" ? route.item ?? data.currentUnit.id : data.currentUnit.id });
      setData(await api.dashboard());
      return "Sessão registrada.";
    }
    return "Comando indisponível neste diretório. Use help.";
  }

  function editorAction(run: boolean) {
    void executeCode(run).then((text) => {
      if (text && !run) setMessage({ path, text });
    }).catch((error: Error) => setMessage({ path, text: error.message }));
  }

  const needsDetails = (route.section === "unidade" && route.item) || route.section === "algoritmos" || route.section === "trilha";
  const screen = !data ? fatal || "Inicializando ForgeOS…" : needsDetails && !details
    ? "Lendo diretório…"
    : loaded?.path === path && loaded.error
      ? loaded.error
      : renderForgeScreen(path, data, details ?? {}).join("\n");

  return (
    <div className="forge-os">
      <header className="os-top">
        <div className="os-status"><strong>forgeOS</strong><span>tty1 · workspace local</span></div>
        <div className="os-tabs" ref={tabStrip} aria-label="Abas abertas">
          {workspace.tabs.map((tab, index) => (
            <span key={tab.id} aria-current={tab.id === workspace.active ? "page" : undefined}>
              [{index + 1}] {tab.path}
            </span>
          ))}
        </div>
      </header>
      <main className="os-desktop">
        <section className="os-window" aria-label={`Tela ${path}`}>
          <header className="os-window-title"><code>{path}</code><span>stdout</span></header>
          <pre className="os-screen">{screen}</pre>
          {activeEditor ? (
            <section className="os-editor" aria-label="Editor de código">
              <header><strong>{activeEditor.filename}</strong><span>^S salvar · ^Enter rodar · ^K terminal</span></header>
              <Suspense fallback={<p role="status">Carregando editor…</p>}>
                <CodePad key={activeEditor.path} autoFocus filename={activeEditor.filename} initial={activeEditor.content}
                  busy={busy} onChange={editCode} onRun={() => editorAction(true)} onSave={() => editorAction(false)} />
              </Suspense>
            </section>
          ) : null}
          {message?.path === path ? <pre className="os-result" role="region" aria-label="Resultado da execução">{message.text}</pre> : null}
        </section>
      </main>
      <div className="os-dock"><CommandBar location={path} onNavigate={navigate} onComplete={complete} /></div>
    </div>
  );
}
