import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { api } from "./api";
import { CommandBar } from "./components/CommandBar";
import { projects } from "./components/ProjectsView";
import { dsaSelection, type PracticeLanguage } from "./lib/dsa-practice";
import { contentDrafts, contentKey } from "./lib/content-screen";
import { contentNotesKey, plansAt } from "./lib/content-series";
import { activeWeekKey, directoryAt, formation, listDirectory, milestoneStorageKey, projectSlug, readLocal, sessionChecksKey, sessionSteps, studyDomains, validateDirectory, weekStorageKey } from "./lib/forge-directories";
import { pathCompletion, resolveForgePath, type ForgeCommand } from "./lib/forge-commands";
import { commandHelp, contextActions, screenMap } from "./lib/forge-help";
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
const javascriptTemplate = `let input = "";
process.stdin.setEncoding("utf8");
for await (const chunk of process.stdin) input += chunk;

// Escreva a sua tentativa e imprima a resposta com console.log.
`;

type Editor = ExerciseSource & { path: string; key: string; practice?: string; language?: PracticeLanguage };
const editorKey = (unit: string, exercise: string) => `forge-code-draft-v2:${unit}:${exercise}`;
const showResult = (result: TestResult) =>
  `[${result.success ? "OK" : "FALHA"}] ${result.passed}/${result.total} testes passaram.\n\n${result.output}`;

function updateMark<T>(marks: Set<T>, item: T, complete: boolean) {
  if (complete) marks.add(item);
  else marks.delete(item);
}

async function loadDetails(path: string): Promise<Details> {
  const { section, item, exercise } = directoryAt(path);
  if (section === "unidade" && item) return { unit: await api.unit(item) };
  if (section === "algoritmos" || (section === "conteudo" && item === "algoritmos" && exercise)) {
    return { algorithms: await api.algorithms() };
  }
  if (section === "trilha") return { trail: await api.trail() };
  return {};
}

function commandManual(command: string) {
  const manual = Object.hasOwn(linuxManual, command) ? linuxManual[command] : undefined;
  if (manual) return [manual.usage, manual.description, `Exemplo: ${manual.example}`].join("\n");
  const name = ({ ide: "edit", run: "test", done: "check", close: "exit" } as Record<string, string>)[command] ?? command;
  if (!Object.hasOwn(commandHelp, name)) return;
  const [usage, description, example] = commandHelp[name as keyof typeof commandHelp];
  return [usage, description, `Exemplo: ${example}`].join("\n");
}

export function App() {
  const [workspace, setWorkspace] = useState(initialTabs);
  const output = useRef<HTMLDivElement>(null);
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
    loadDetails(path).then((result) => { if (active) setLoaded({ path, details: result }); })
      .catch((error: Error) => { if (active) setLoaded({ path, details: {}, error: error.message }); });
    return () => { active = false; };
  }, [path]);

  useEffect(() => {
    output.current?.scrollTo(0, 0);
  }, [path]);

  async function openEditor() {
    if (activeEditor) return "O editor desta aba já está aberto.";
    if (route.section === "unidade" && route.item && !route.exercise) {
      return "Digite cd e pressione Tab para escolher um exercício. Depois use ide.";
    }
    if (route.section === "unidade" && route.item && route.exercise) {
      if (details?.unit?.track === "sql") return "Esta missão usa os arquivos SQL da unidade. Rode a suíte com test.";
      const source = await api.exerciseSource(route.item, route.exercise);
      const key = editorKey(route.item, route.exercise);
      const draft = readLocal<{ content: string; revision: string } | null>(key, null);
      setEditor({ ...source, ...(draft ?? {}), key, path });
      return;
    }
    if (route.section === "algoritmos" && details?.algorithms) {
      const algorithms = details.algorithms;
      const day = Number(route.item ?? algorithms.currentDay ?? 60);
      const { practice } = dsaSelection(algorithms, day, route.exercise);
      if (practice && !practice.url && practice.sampleInput !== undefined) {
        const language = route.lesson === "javascript" ? "javascript" : "java";
        const key = `forge-algorithm-draft-v1:${practice.id}${language === "javascript" ? ":javascript" : ""}`;
        const template = language === "java" ? javaTemplate : javascriptTemplate;
        const filename = language === "java" ? "Main.java" : "solution.mjs";
        setEditor({ path, key, practice: practice.id, language, filename, content: localStorage.getItem(key) ?? template, revision: "" });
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
      localStorage.setItem(next.key, next.practice ? content : JSON.stringify({ content, revision: next.revision }));
    } catch { setMessage({ path, text: "Rascunho na tela. Use write para salvar." }); }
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
        const result = await api.runAlgorithm(activeEditor.practice, activeEditor.content, activeEditor.language);
        const output = result.compileError || result.cases.map((entry, index) =>
          `[${entry.passed ? "OK" : "FALHA"}] Caso ${index + 1}\nEntrada: ${entry.input}\nEsperada: ${entry.expected}\nObtida: ${entry.actual || "(vazia)"}${entry.error ? "\n" + entry.error : ""}`).join("\n\n");
        setMessage({ path, text: output });
        return `${result.cases.filter((entry) => entry.passed).length}/${result.cases.length} casos passaram.`;
      }
      if (route.section === "algoritmos") return "Abra a prática local com ide antes de executar test.";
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
      const trail = directoryAt(parent).section === "trilha" ? details?.trail ?? await api.trail() : undefined;
      const directory = validateDirectory(parent, dashboard, trail);
      const unit = directory.section === "unidade" && directory.item && !directory.exercise
        ? details?.unit?.id === directory.item ? details.unit : await api.unit(directory.item)
        : undefined;
      const algorithms = directory.section === "algoritmos" && directory.exercise
        ? details?.algorithms ?? await api.algorithms() : undefined;
      const entries = listDirectory(parent, dashboard, { unit, trail, algorithms });
      if (verb === "cd" && parent !== "/") entries.push("../");
      return entries
        .filter((entry) => (verb !== "cd" || entry.endsWith("/")) && entry.toLowerCase().startsWith(search.toLowerCase()))
        .map((entry) => command + prefix + entry);
    } catch {
      return [];
    }
  }

  async function help(argument: string) {
    const requested = argument.trim();
    if (requested === "all") return [
      ">> COMANDOS DO FORGEOS", "",
      `Linux     ${Object.keys(linuxManual).join("  ")}`,
      `ForgeOS   ${Object.keys(commandHelp).join("  ")}`, "",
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
    const section = Object.hasOwn(screenMap, requested) ? screenMap[requested as keyof typeof screenMap][0] : undefined;
    const target = requested ? resolveForgePath(path, section ?? requested) : path;
    const targetRoute = directoryAt(target);
    const dashboard = data ?? await pendingDashboard.current;
    if (!dashboard) return "Carregando o currículo. Digite map para consultar as telas.";
    const nearby = target === path && details ? details : await loadDetails(target);
    validateDirectory(target, dashboard, nearby.trail);
    if (targetRoute.section === "unidade" && targetRoute.exercise &&
      !nearby.unit?.exercises.some((exercise) => exercise.id.toLowerCase() === targetRoute.exercise?.toLowerCase())) {
      return "Exercício desconhecido. Use ls na unidade para descobrir o ID.";
    }
    const algorithms = nearby.algorithms;
    const practice = algorithms && targetRoute.section === "algoritmos" &&
      dsaSelection(algorithms, Number(targetRoute.item ?? algorithms.currentDay ?? 60), targetRoute.exercise).practice;
    const trailItem = nearby.trail?.nodes.find((node) => node.id === targetRoute.item)?.items.find((item) => item.id === targetRoute.exercise);
    const [, title, description] = screenMap[targetRoute.section];
    return [
      `+--[ ${title} / ${target} ]--+`, description, "",
      ...contextActions(targetRoute, {
        sql: nearby.unit?.track === "sql",
        localAlgorithm: Boolean(practice && !practice.url && practice.sampleInput !== undefined),
        trailTopic: trailItem?.kind === "topic",
        projectMilestones: projects.some((project) => projectSlug(project.id) === targetRoute.item),
      }).map((action) => `  ${action}`),
      "", "ls lista entradas. cd .. volta. map mostra as telas.",
    ].join("\n");
  }

  async function navigate(command: ForgeCommand): Promise<string | void> {
    if (command.kind === "help") return help(command.argument);
    if (command.kind === "man") return commandManual(command.argument) ?? "Comando indisponível. Consulte help all.";
    const dashboard = data ?? await pendingDashboard.current;
    if (!dashboard) return "Carregando o currículo…";
    if (command.kind === "cd" || command.kind === "list") {
      const requested = command.kind === "cd" && command.path === "-" ? workspace.previousPath : command.path;
      if (!requested) return "cd: nenhum diretório anterior nesta sessão.";
      let target = resolveForgePath(path, requested);
      const trail = directoryAt(target).section === "trilha" ? details?.trail ?? await api.trail() : undefined;
      const selected = validateDirectory(target, dashboard, trail);
      let unit;
      if (selected.section === "unidade" && selected.item && (selected.exercise || command.kind === "list")) {
        unit = await api.unit(selected.item);
        if (selected.exercise) {
          const exercise = unit.exercises.find((item) => item.id.toLowerCase() === selected.exercise!.toLowerCase());
          if (!exercise) throw new Error(`cd: exercício inexistente: ${selected.exercise}`);
          target = "/unidade/" + [selected.track, selected.item, exercise.id].filter(Boolean).join("/");
        }
      }
      if (command.kind === "list") {
        const algorithms = selected.section === "algoritmos" && selected.exercise
          ? details?.algorithms ?? await api.algorithms() : undefined;
        return formatListing(target, dashboard, { unit, trail, algorithms }, command.long, command.showHidden);
      }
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
    if (command.kind === "focus") {
      if (route.section !== "unidade" || !route.item) return "Abra uma unidade e use focus.";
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
      if (route.section !== "roteiro" || !route.item) return "Abra uma semana com cd /semana/<número> e execute start.";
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
      if (filename === "README.md" && directory.section === "projetos" && directory.item && !directory.exercise) {
        const project = dashboard.projects.find((entry) => projectSlug(entry.id) === directory.item);
        if (!project) return "Projeto desconhecido.";
        setMessage({ path, text: project.markdown });
        return "README.md exibido na aba.";
      }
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
    if (route.section === "conteudo" && (command.kind === "check" || command.kind === "uncheck" || command.kind === "evidence")) {
      const { legacy } = plansAt(route.item, route.exercise);
      if (!route.item || (!route.exercise && !legacy) || (route.item === "trilhas" && !route.lesson)) {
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
      return command.kind === "evidence" ? "Evidência salva neste navegador." :
        command.kind === "check" ? "Roteiro marcado como revisado." : "Marcação de revisão removida.";
    }
    if (command.kind === "check" || command.kind === "uncheck") {
      const checked = command.kind === "check";
      if (route.section === "trilha" && route.item && details?.trail) {
        const node = details.trail.nodes.find((entry) => entry.id === route.item);
        const topic = node?.items.find((entry) => entry.id === (route.exercise ?? command.argument));
        if (topic?.kind !== "topic" || (route.exercise && command.argument)) return "Abra um tópico da trilha e use check ou uncheck.";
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
        return checked ? "Prática de terminal concluída." : "Marcação da prática removida.";
      }
      if (route.section === "algoritmos" && details?.algorithms) {
        if (command.argument) return "Use check ou uncheck nesta sessão.";
        const day = Number(route.item ?? details.algorithms.currentDay ?? 60);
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
      const week = getWeek(dashboard, route.item);
      const records = readLocal<Record<string, { goals?: string[]; evidence?: string; nextStep?: string }>>(weekStorageKey, {});
      const record = { ...records[week.id] };
      if (command.kind === "evidence") {
        if (!command.argument) return "Use evidence <texto> para registrar uma evidência.";
        record.evidence = command.argument;
      } else {
        if (route.exercise && command.argument) return "Use check ou uncheck para a frente aberta.";
        const front = route.exercise ?? command.argument;
        const domain = studyDomains.find((entry) => entry.id === front);
        if (!domain) return "Use check <frente>. Digite help para ver os IDs.";
        const goals = new Set(record.goals ?? []);
        updateMark(goals, front, command.kind === "meta" ? !goals.has(front) : command.kind === "check");
        record.goals = [...goals];
      }
      localStorage.setItem(weekStorageKey, JSON.stringify({ ...records, [week.id]: record }));
      reread((count) => count + 1);
      return "Semana atualizada.";
    }
    if ((command.kind === "meta" || command.kind === "check" || command.kind === "uncheck") && route.section === "projetos" && route.item) {
      const project = projects.find((entry) => projectSlug(entry.id) === route.item);
      const milestone = route.exercise ?? command.argument;
      if ((route.exercise && command.argument) || !project?.milestones.some((item) => item.id === milestone)) return "Abra um marco ou informe o ID com check <marco>.";
      const key = `${project.id}/${milestone}`;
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
      await api.session({ minutes: Number(minutes), summary: summary.join(" "), unitId: route.section === "unidade" ? route.item ?? dashboard.currentUnit.id : dashboard.currentUnit.id });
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

  const needsDetails = (route.section === "unidade" && route.item) || route.section === "algoritmos" || route.section === "trilha" ||
    (route.section === "conteudo" && route.item === "algoritmos" && route.exercise);
  const screenProblem = !data ? fatal || "Inicializando ForgeOS…"
    : loaded?.path === path && loaded.error ? loaded.error
      : needsDetails && !details ? "Lendo diretório…" : undefined;
  const [title, ...body] = data && !screenProblem
    ? renderForgeScreen(path, data, details ?? {})
    : [screenMap[route.section][1], screenProblem ?? ""];

  return (
    <main className="forge-os">
      <section className="os-window" aria-label={`Tela ${path}`}>
        <header className="os-window-caption"><span aria-hidden="true">[&gt;_]</span> forgeOS</header>
        <div className="os-output" ref={output}>
          {path === "/" ? (
            <pre className="os-wordmark" aria-hidden="true">{[
              "FFFF  OOO  RRR   GGG  EEEE",
              "F    O   O R  R G     E",
              "FFF  O   O RRR  G GG  EEE",
              "F    O   O R R  G  G  E",
              "F     OOO  R  R  GGG  EEEE",
            ].join("\n")}</pre>
          ) : null}
          <h1 className="os-output-title">{title}</h1>
          <pre className="os-screen">{body.map((line, index) => {
            const text = line.trimStart();
            const style = text.startsWith("$ ") ? "os-command-line" : text.startsWith(">>") ? "os-section-line" :
              text.startsWith("[x]") ? "os-done-line" : undefined;
            return <span className={style} key={index}>{line}{index < body.length - 1 ? "\n" : ""}</span>;
          })}</pre>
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
        </div>
        <CommandBar location={path} onNavigate={navigate} onComplete={complete}
          onPage={(direction) => {
            const viewport = output.current;
            if (viewport) viewport.scrollBy(0, direction * viewport.clientHeight * 0.85);
          }} />
      </section>
    </main>
  );
}
