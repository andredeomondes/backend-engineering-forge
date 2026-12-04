import { projects } from "../components/ProjectsView";
import type { AlgorithmsData, DashboardData, TrailData, UnitDetail } from "../types";
import { contentIdeas } from "./content-ideas";
import { contentSeriesRows, renderContent } from "./content-screen";
import { contentSeries } from "./content-series";
import { dsaSelection } from "./dsa-practice";
import { activeWeekKey, directoryAt, formation, listDirectory, milestoneStorageKey, projectSlug, readLocal, sessionChecksKey, studyDomains, studyWeeks, unitTracks, weekStorageKey } from "./forge-directories";
import { screenBranches, screenMap } from "./forge-help";
import { linuxChecksKey, linuxLabs } from "./linux-guide";
import { projectProgression } from "./project-progression";
import { nextStudyDay, readBrowserFormationDays } from "./roadmap-progress";
import { chooseStudyWeek, orderWeekUnits } from "./weekly-progress";

export type Details = { unit?: UnitDetail; algorithms?: AlgorithmsData; trail?: TrailData };
export const marker = (done: boolean) => done ? "[x]" : "[ ]";
type Screen = [title: string, ...body: string[]];
const videoTag = (idea: (typeof contentIdeas)[number]) =>
  ["", `[VÍDEO / IG + YT] ${idea.title}`, `$ cd /conteudo/${idea.id}`];

export function currentFormationDay() {
  return nextStudyDay(formation.days, new Set(readBrowserFormationDays()))?.number ?? formation.totalDays;
}

export function getWeek(data: DashboardData, item?: string) {
  if (item) return studyWeeks[Number(item) - 1];
  return chooseStudyWeek(studyWeeks, data.units, currentFormationDay(), readLocal<string | null>(activeWeekKey, null));
}

function displayWeek(data: DashboardData, item?: string, front?: string): Screen {
  const week = getWeek(data, item);
  const record = readLocal<Record<string, { goals?: string[]; evidence?: string }>>(weekStorageKey, {})[week.id];
  const label = (goal: (typeof week.goals)[number]) => `${marker(record?.goals?.includes(goal.id) ?? false)} ${goal.title}`;
  const progress = new Map(data.units.map((unit) => [unit.id, unit]));
  const planned = orderWeekUnits(week.unitTargets.flatMap((target) => {
    const unit = progress.get(target.id);
    return unit ? [{ ...target, ...unit }] : [];
  }));
  const targets = (goal: (typeof week.goals)[number]) => planned.filter((unit) => unit.front === goal.id);
  const unitCount = (units: typeof planned) =>
    `Unidades concluídas ${units.filter((unit) => unit.status === "completed").length}/${units.length}`;
  const outstanding = (unit: (typeof planned)[number]) => unit.status !== "completed" || unit.testsFailed > 0;
  const unitSummary = (units: typeof planned) => {
    const next = units.filter(outstanding);
    return next.length ? `${unitCount(units)} · Foco: ${next.map((unit) => unit.id).join(" → ")}` : unitCount(units);
  };
  const projectStage = [...projectProgression].reverse().find((entry) => entry.from <= week.start)!;
  const stageProject = data.projects.find((entry) => projectSlug(entry.id) === projectStage.id);
  const referenceProject = data.projects.find((entry) => projectSlug(entry.id) === "order-workbench" && entry.completed);
  const projectLines = stageProject ? [
    ...(referenceProject && projectStage.id !== "order-workbench" && (week.number === 3 || front === "projects")
      ? [`[x] ${referenceProject.title} · concluído · $ cd /projetos/order-workbench`] : []),
    `${marker(Boolean(stageProject.completed))} ${stageProject.title} · ${projectStage.scope}`,
    projectStage.result, `$ cd /projetos/${projectStage.id}`,
  ] : [];
  const goal = week.goals.find((entry) => entry.id === front);
  if (goal) {
    const units = targets(goal);
    return [`Semana ${week.number} / ${goal.title}`, `${label(goal)} · ${goal.topic}`, goal.goal,
      ...(units.length ? ["", unitSummary(units), ...units.flatMap((unit) => [
        `${unit.testsFailed > 0 ? "[!]" : marker(unit.status === "completed")} $ cd /unidade/${unit.id}`,
        ...(unit.testsFailed > 0 ? [`    ${unit.status === "completed" ? "Concluída. " : ""}Última suíte falhou. Rode test para revisar.`]
          : unit.task && outstanding(unit) ? [`    ${unit.task}`] : []),
      ])] : []),
      ...(goal.id === "dsa" ? ["", "$ cd /algoritmos   Exercícios em Python, com testes na plataforma"] : []),
      ...(goal.id === "projects" ? ["", ...projectLines] : []),
      ...(goal.module ? ["", `Módulo da matriz · $ cd /competencias/${goal.id}/${goal.module}`] : []),
      "", "$ check   $ uncheck   $ cd .."];
  }
  const nextBackend = planned.find((unit) => unit.front === "backend" && outstanding(unit));
  const unitHeader = planned.length ? [unitCount(planned)] : [];
  return [`Semana ${week.number}`, `${week.phaseTitle} · ${week.title}`, ...unitHeader, "",
    ...week.goals.flatMap((entry) => {
      const units = targets(entry);
      return [`${label(entry)} · ${entry.topic}`, `  ${entry.goal}`,
        ...(units.length ? [`  ${unitSummary(units)}`, `  $ cd /semana/${week.number}/${entry.id}`] : []),
        ...(entry.id === "backend" && nextBackend ? [`  ${nextBackend.status === "completed" ? "Revisão" : "Próxima unidade"} · $ cd /unidade/${nextBackend.id}`] : []),
        ...(entry.id === "projects" ? projectLines.map((line) => `  ${line}`) : []), ""];
    }),
    ...(record?.evidence ? [`Evidência · ${record.evidence}`, ""] : []),
    `$ check <frente>   $ ls /semana${item ? "   $ start" : ""}`,
  ];
}

const text = (value: string) => value
  .replace(/^#{1,6}\s*/gm, "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");

export function renderForgeScreen(path: string, data: DashboardData, details: Details): Screen {
  const route = directoryAt(path);
  const { section, item, exercise, track, lesson } = route;
  if (section === "mapa") return ["Mapa do ForgeOS", "Use cd + Tab para explorar pastas ou help <caminho> para consultar uma tela.", "",
    ...Object.entries(screenMap).flatMap(([name, [directory, title, summary]]) => {
      const branch = screenBranches[name as keyof typeof screenBranches];
      return [`${directory === "/" ? "$ cd ~" : "$ cd " + directory}   ${title}`, `  ${summary}`,
        ...(branch ? [`  cd + Tab   ${branch}`] : []), ""];
    })];
  if (section === "hoje") return ["Trilha de estudos",
    ">> FORMAÇÃO COMPLETA",
    "$ cd /trilha             Fases, conhecimentos e progresso da sua trilha",
    "$ cd /competencias       Módulos, tópicos e evidências por frente",
    "$ cd /roteiro            Roteiro das 540 sessões",
    "$ cd /semana             Metas semanais por frente", "",
    ">> SÉRIES DE AULAS E CARROSSÉIS",
    "Comece por JavaScript. Cada série acompanha a formação e reaproveita o que você estuda.", "",
    ...contentSeriesRows(), "",
    "$ cd /unidade             Exercícios por linguagem",
    "$ cd /conteudo/trilhas    Pautas por frente de estudo"];
  if (section === "semana") return displayWeek(data, item, exercise);
  if (section === "roteiro") {
    const dayNumber = item ? Number(item) : currentFormationDay();
    const day = formation.days[dayNumber - 1];
    const checks = readLocal<Record<number, string[]>>(sessionChecksKey, {})[dayNumber] ?? [];
    return [
      `Roteiro / Sessão ${day.number}`,
      `${marker(readBrowserFormationDays().includes(day.number))} ${day.block}`,
      "", `${marker(checks.includes("estudo"))} ESTUDO     $ check estudo`, day.focus,
      ...day.topics.map((topic) => `   - ${topic}`),
      "", `${marker(checks.includes("pratica"))} PRÁTICA    $ check pratica`, day.practice,
      "", `$ cd /roteiro/${day.number}     $ cd /semana     $ check`,
      ...(item ? ["$ start   Define o ponto de retomada"] : []),
      ...(day.unitIds.length ? ["", ...day.unitIds.map((id) => `$ cd /unidade/${id}`)] : []),
      "", `$ cd /conteudo/estudo/${day.number}   Pauta de carrossel`,
      ...contentSeries.flatMap((series) => series.episodes.filter((episode) => episode.day === dayNumber)
        .map((episode) => `$ cd /conteudo/${series.id}/${episode.id}   ${episode.title}`)),
      ...contentIdeas.filter((idea) => idea.day === dayNumber).flatMap(videoTag),
    ];
  }
  if (section === "linux") {
    const lab = linuxLabs.find((entry) => entry.id === item);
    const checked = readLocal<string[]>(linuxChecksKey, []);
    return [lab?.title ?? "Prática de terminal", ...(lab
      ? [`${marker(checked.includes(lab.id))} Prática concluída`, "", ...lab.lines.map((line, index) => `${index + 1}. ${line}`), "", "$ check   $ cd /linux"]
      : ["Treine os comandos enquanto navega pelo currículo.", "", ...linuxLabs.map((entry) =>
        `${marker(checked.includes(entry.id))} ${entry.title}   $ cd ${entry.id}`), "", "$ man cd   $ man ls   $ help"])];
  }
  if (section === "conteudo") return renderContent(data, item, exercise, lesson, details.algorithms);
  if (section === "unidade") {
    const unit = details.unit;
    if (!item || !unit) return track
      ? [unitTracks[track], "cd + Tab escolhe uma unidade.", "",
        ...data.units.filter((entry) => entry.track === track).map((entry) =>
          `${marker(entry.status === "completed")} ${entry.id.padEnd(8)} ${entry.title}`)]
      : ["Unidades", "cd + Tab escolhe uma linguagem.", "",
        ...Object.entries(unitTracks).map(([id, label]) => `$ cd ${id.padEnd(12)} ${label}`)];
    const selected = unit.exercises.find((entry) => entry.id === exercise);
    if (!selected) return [unit.title, "cd + Tab escolhe um exercício.", "",
    `${unit.gate.badge ? "★" : "[ ]"} Selo da unidade`,
    `${marker(unit.gate.tests)} Testes    ${marker(unit.gate.reflection)} Reflexão`, "",
    ...unit.missions.map((mission) => `${marker(mission.status === "passed" || mission.status === "manual")} ${mission.id.padEnd(23)} ${mission.status}`),
    "", "$ cat README.md   $ cd <missão>   $ test",
    "$ check <missão>  $ reflect <1-5> <reflexão>",
    `$ cd /conteudo/unidades/${unit.id}   Pauta de carrossel`,
    ...contentSeries.flatMap((series) => series.episodes.filter((episode) => "unit" in episode && episode.unit === unit.id)
      .map((episode) => `$ cd /conteudo/${series.id}/${episode.id}   ${episode.title}`)),
    ...contentIdeas.filter((idea) => "unit" in idea && idea.unit === unit.id).flatMap(videoTag)];
    const mission = unit.missions.find((entry) => entry.id === selected.id);
    const hint = unit.hints.filter((item) => item.revealed).at(-1);
    return [selected.name, `Exercício ${selected.index} · Status ${mission?.status ?? "todo"}`,
      ...(unit.missionTestable ? ["$ ide  Abrir IDE    $ test  Rodar testes"] : []),
      "", ">> ENUNCIADO", text(selected.detail?.objective || selected.summary),
      ...(selected.detail?.example ? ["", ">> EXEMPLO", selected.detail.example.input, `=> ${selected.detail.example.output}`] : []),
      ...(selected.detail?.rules.length ? ["", ">> REGRAS", ...selected.detail.rules.map((rule) => `- ${rule}`)] : []),
      ...(hint ? ["", `>> DICA ${hint.level}`, text(hint.content)] : []),
      ...contentIdeas.filter((idea) => idea.id === "sha256" && selected.id === "sha256Hex").flatMap(videoTag),
      "", unit.track === "sql" ? "$ test  (suíte SQL da unidade)   $ check" : "$ check   $ hint <1-3>   $ cd ..",
    ];
  }
  if (section === "competencias") {
    const domain = studyDomains.find((entry) => entry.id === item);
    const module = formation.modules.find((entry) => entry.id === exercise);
    if (module) return [module.title, `${domain?.title} · ${module.id}`, module.delivery, "",
      module.objective, ...module.topics.map((topic) => `- ${topic}`), "", module.evidence,
      ...module.unitIds.map((id) => `$ cd /unidade/${id}`), "$ cd .."];
    if (domain) return [domain.title, domain.description, "", ...domain.modules.map((id) => {
      const entry = formation.modules.find((module) => module.id === id)!;
      return `${id}  ${entry.title}  [${entry.mode}]`;
    }), "", "$ cd <módulo>",
      ...(domain.id === "dsa" ? ["$ cd /algoritmos   Dois exercícios por sessão"] : []),
      `$ cd /conteudo/trilhas/${domain.id}   Conteúdos aula por aula`];
    return ["Competências", ...studyDomains.map((domain) => `${domain.id.padEnd(16)}  ${domain.title}`), "", "$ ls   $ cd cloud"];
  }
  if (section === "projetos") {
    const marks = readLocal<string[]>(milestoneStorageKey, []);
    const project = projects.find((entry) => projectSlug(entry.id) === item);
    const milestone = project?.milestones.find((entry) => entry.id === exercise);
    const catalog = data.projects.find((entry) => projectSlug(entry.id) === item);
    if (milestone && project) return [milestone.title,
      `${marker(marks.includes(`${project.id}/${milestone.id}`))} ${project.name}`, "", milestone.evidence, "",
      `$ cd /roteiro/${milestone.day}`, "$ check   $ uncheck   $ cd .."];
    if (catalog) return [catalog.title, ...(catalog.completed ? ["[x] Entrega concluída no seu progresso.", ""] : []), ...(project ? [project.description, "", ...project.milestones.map((entry) =>
      `${marker(marks.includes(`${project.id}/${entry.id}`))} ${entry.id.padEnd(10)} ${entry.title}`),
      "", "cd + Tab abre um marco."] : []), "$ cat README.md"];
    const stages = [...projectProgression].sort((left, right) => left.size - right.size).flatMap((stage) => {
      const entry = data.projects.find((candidate) => projectSlug(candidate.id) === stage.id);
      return entry ? [`${marker(Boolean(entry.completed))} ${entry.title} · ${stage.scope}`,
        `    ${stage.result}`, `    $ cd ${stage.id}`, ""] : [];
    });
    const delivered = data.projects.filter((entry) => entry.completed).length;
    return ["Projetos", `Entregas concluídas: ${delivered} · Do menor escopo à operação em produção`, "", ...stages, "Outros projetos e laboratórios",
      ...data.projects.filter((entry) => !projectProgression.some((stage) => stage.id === projectSlug(entry.id)))
        .map((entry) => `$ cd ${projectSlug(entry.id)}   ${entry.title}`)];
  }
  if (section === "algoritmos" && details.algorithms) {
    const algorithms = details.algorithms;
    const day = Number(item ?? algorithms.currentDay ?? 60);
    if (!item) return ["DSA / Exercícios", "Dois exercícios por sessão. As práticas locais têm editor e testes aqui na plataforma, em Python (Java e JavaScript opcionais).", "",
      `$ cd ${day}   Abrir a sessão atual`, "$ cd /unidade/dsa/dsa-01   Big O e arrays", "",
      ...algorithms.calendar.map(({ day, concept }) =>
        `${marker(algorithms.completedDays.includes(day))} Sessão ${day} · ${concept}   $ cd ${day}`)];
    const { session, practice } = dsaSelection(algorithms, day, exercise);
    if (!exercise) {
      const companion = dsaSelection(algorithms, day, "2").practice;
      return [`DSA / Sessão ${day}`, `${marker(algorithms.completedDays.includes(day))} ${session.concept}`, session.objective, "",
        `$ cd 1   ${practice?.title}`,
        `$ cd 2   ${companion?.title ?? "Variação · prática guiada"}`, "",
        "$ check   Registrar a sessão", `$ cd /conteudo/algoritmos/${day}   Pauta da aula`];
    }
    if (!practice) return [`DSA / Sessão ${day} / Variação`, session.objective,
      "Crie uma entrada diferente, calcule o resultado esperado e confira seu raciocínio.",
      "O enunciado com testes próprios será preparado ao se aproximar desta sessão.", "", "$ cd .."];
    const exercisePath = `/algoritmos/${day}/${exercise}`;
    return [practice.title, `Sessão ${day} · Exercício ${exercise}`, "", practice.statement,
      ...(practice.sampleInput !== undefined ? ["", ">> EXEMPLO", practice.sampleInput, `=> ${practice.sampleOutput}`] : []),
      ...(practice.url ? ["", practice.url] : lesson
        ? ["", ({ python: "Python", java: "Java", javascript: "JavaScript" } as Record<string, string>)[lesson] ?? lesson, "$ ide   Abrir editor", "$ test  Rodar casos",
          `$ cd ${exercisePath}   Voltar à escolha de linguagem`]
        : ["", "$ cd python       Abrir em Python", "$ cd java         Abrir em Java", "$ cd javascript   Abrir em JavaScript", "$ ide             Abrir em Python agora"]),
      `$ cd /algoritmos/${day}   Voltar para a sessão`];
  }
  if (section === "trilha" && details.trail) {
    const node = details.trail.nodes.find((entry) => entry.id === item);
    const selected = node?.items.find((entry) => entry.id === exercise);
    if (selected) return [selected.label, `${marker(selected.done)} ${selected.optional ? "Opcional" : node?.title}`, "",
      ...(selected.unitId ? [`$ cd /unidade/${selected.unitId}`] : ["$ check   $ uncheck"]), "$ cd .."];
    if (node) return [node.title, `Progresso ${node.percent}%`, "", node.who, node.becomes, "",
      ...(node.kind === "dsa" ? ["$ cd /algoritmos   Exercícios de DSA no site", ""] : []),
      ...node.items.map((entry) => `${marker(entry.done)} ${entry.id}  ${entry.label}${entry.optional ? " (opcional)" : ""}`),
      "", "cd + Tab abre um item.   $ cd .."];
    return ["Trilha", `XP ${details.trail.sheet.xpPercent}%`, "",
      "Digite cd e pressione Tab para abrir uma fase.", "",
      ...details.trail.nodes.map((entry) => `${entry.id}  ${entry.title} · ${entry.percent}%`)];
  }
  if (section === "dashboard") {
    const week = getWeek(data);
    return ["Dashboard", "Unidade em foco", data.currentUnit.title, `$ cd /unidade/${data.currentUnit.id}`,
      "", `Semana ${week.number} · ${week.title}`, "$ cd /semana", "$ cd /progresso"];
  }
  return ["Progresso", `Unidade em foco: ${data.currentUnit.id}`, `Tempo: ${data.stats.hours} h · ${data.stats.days} dias de estudo`,
    `Unidades concluídas: ${data.stats.completedUnits}/${data.stats.totalUnits}`,
    "", ">> SESSÕES RECENTES", ...data.recentSessions.map((session) => `${session.date}  ${session.minutes} min  ${session.summary}`),
    "", "$ log <minutos> <resumo>    $ cd /unidade"];
}

export function formatListing(path: string, data: DashboardData, details: Details, long: boolean, all: boolean) {
  const entries = [...(all ? ["./", "../"] : []), ...listDirectory(path, data, details)];
  if (!entries.length) return "(sem entradas)";
  if (long) return entries.map((entry) => `${entry.endsWith("/") ? "dr-xr-xr-x" : "-r--r--r--"}  ${entry}`).join("\n");
  const rows: string[] = [];
  for (let index = 0; index < entries.length; index += 4) rows.push(entries.slice(index, index + 4).join("  "));
  return rows.join("\n");
}
