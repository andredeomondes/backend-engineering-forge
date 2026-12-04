import { projects } from "../components/ProjectsView";
import type { AlgorithmsData, DashboardData, TrailData, UnitDetail } from "../types";
import { contentIdeas } from "./content-ideas";
import { activeWeekKey, directoryAt, formation, listDirectory, milestoneStorageKey, projectSlug, readLocal, sessionChecksKey, studyDomains, studyWeeks, unitTracks, weekStorageKey } from "./forge-directories";
import { screenBranches, screenMap } from "./forge-help";
import { linuxChecksKey, linuxLabs } from "./linux-guide";
import { nextStudyDay, readBrowserFormationDays } from "./roadmap-progress";

export type Details = { unit?: UnitDetail; algorithms?: AlgorithmsData; trail?: TrailData };
export const marker = (done: boolean) => done ? "[x]" : "[ ]";
type Screen = [title: string, ...body: string[]];
const videoTag = (idea: (typeof contentIdeas)[number]) =>
  ["", `[VÍDEO / IG + YT] ${idea.title}`, `$ cd /conteudo/${idea.id}`];

export function currentFormationDay() {
  return nextStudyDay(formation.days, new Set(readBrowserFormationDays()))?.number ?? formation.totalDays;
}

export function getWeek(item?: string) {
  if (item) return studyWeeks[Number(item) - 1];
  const activeId = readLocal<string | null>(activeWeekKey, null);
  const current = currentFormationDay();
  return studyWeeks.find((week) => week.id === activeId) ??
    studyWeeks.find((week) => week.start <= current && week.end >= current)!;
}

function displayWeek(data: DashboardData, item?: string, front?: string): Screen {
  const week = getWeek(item);
  const record = readLocal<Record<string, { goals?: string[]; evidence?: string }>>(weekStorageKey, {})[week.id];
  const label = (goal: (typeof week.goals)[number]) => `${marker(record?.goals?.includes(goal.id) ?? false)} ${goal.title}`;
  const unitStatuses = new Map(data.units.map(({ id, status }) => [id, status === "completed"]));
  const targets = (goal: (typeof week.goals)[number]) => week.unitTargets.filter((unit) => unit.front === goal.id);
  const unitCount = (units: ReturnType<typeof targets>) =>
    `Unidades concluídas ${units.filter((unit) => unitStatuses.get(unit.id)).length}/${units.length}`;
  const unitSummary = (units: ReturnType<typeof targets>) => `${unitCount(units)} · ${units.map((unit) => unit.id).join(", ")}`;
  const goal = week.goals.find((entry) => entry.id === front);
  if (goal) {
    const units = targets(goal);
    return [`Semana ${week.number} / ${goal.title}`, `${label(goal)} · ${goal.topic}`, goal.goal,
      ...(units.length ? ["", unitSummary(units), ...units.flatMap((unit) => [
        `${marker(unitStatuses.get(unit.id) ?? false)} $ cd /unidade/${unit.id}`, ...(unit.task ? [`    ${unit.task}`] : []),
      ])] : []),
      ...(goal.module ? ["", `Módulo da matriz · $ cd /competencias/${goal.id}/${goal.module}`] : []),
      "", "$ check   $ uncheck   $ cd .."];
  }
  const unitHeader = week.unitTargets.length ? [unitCount(week.unitTargets)] : [];
  return [`Semana ${week.number}`, `${week.phaseTitle} · ${week.title}`, ...unitHeader, "",
    ...week.goals.flatMap((entry) => {
      const units = targets(entry);
      return [`${label(entry)} · ${entry.topic}`, `  ${entry.goal}`,
        ...(units.length ? [`  ${unitSummary(units)}`, `  $ cd /semana/${week.number}/${entry.id}`] : []), ""];
    }),
    ...(record?.evidence ? [`Evidência · ${record.evidence}`, ""] : []),
    `$ check <frente>   $ ls /semana${item ? "   $ start" : ""}`,
  ];
}

const text = (value: string) => value
  .replace(/^#{1,6}\s*/gm, "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");

export function renderForgeScreen(path: string, data: DashboardData, details: Details): Screen {
  const route = directoryAt(path);
  const { section, item, exercise, track } = route;
  if (section === "mapa") return ["Mapa do ForgeOS", "Use cd + Tab para explorar pastas ou help <caminho> para consultar uma tela.", "",
    ...Object.entries(screenMap).flatMap(([name, [directory, title, summary]]) => {
      const branch = screenBranches[name as keyof typeof screenBranches];
      return [`${directory === "/" ? "$ cd ~" : "$ cd " + directory}   ${title}`, `  ${summary}`,
        ...(branch ? [`  cd + Tab   ${branch}`] : []), ""];
    })];
  if (section === "hoje" || section === "semana") return displayWeek(data, item, exercise);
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
  if (section === "conteudo") {
    const idea = contentIdeas.find((entry) => entry.id === item);
    return [idea?.title ?? "Série / Instagram + YouTube", ...(idea
      ? [">> REEL / SHORT", idea.reel, "", ">> YOUTUBE / DEMONSTRAÇÃO", idea.youtube, "",
        `$ cd /roteiro/${idea.day}`, ...("unit" in idea ? [`$ cd /unidade/${idea.unit}`] : []), "$ cd .."]
      : ["Pautas em ordem de estudo, do primeiro exemplo à operação.", "", ...contentIdeas.map((entry) =>
        `[${String(entry.day).padStart(3, "0")}] ${entry.id.padEnd(19)} ${entry.title}`), "", "$ cd sha256   $ cd n-mais-um"])];
  }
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
    }), "", "$ cd <módulo>"];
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
    if (catalog) return [catalog.title, ...(project ? [project.description, "", ...project.milestones.map((entry) =>
      `${marker(marks.includes(`${project.id}/${entry.id}`))} ${entry.id.padEnd(10)} ${entry.title}`),
      "", "cd + Tab abre um marco."] : []), "$ cat README.md"];
    return ["Projetos", ...data.projects.map((entry) => `$ cd ${projectSlug(entry.id)}   ${entry.title}`)];
  }
  if (section === "algoritmos" && details.algorithms) {
    const algorithms = details.algorithms;
    const day = Number(item ?? algorithms.currentDay ?? 60);
    const session = algorithms.calendar[day - 1];
    const practice = algorithms.practices.find((entry) => entry.id === session.practiceId)!;
    return [`Algoritmos / Sessão ${day}`, `${marker(algorithms.completedDays.includes(day))} ${session.concept}`,
      ...(!practice.url && practice.sampleInput !== undefined ? ["$ ide  Abrir IDE    $ test  Rodar casos"] : []),
      practice.title, "", practice.statement, ...(practice.sampleInput ? ["", ">> EXEMPLO", practice.sampleInput, `=> ${practice.sampleOutput}`] : []),
      ...(practice.url ? ["", practice.url] : ["", "$ check"]), "$ ls /algoritmos"];
  }
  if (section === "trilha" && details.trail) {
    const node = details.trail.nodes.find((entry) => entry.id === item);
    const selected = node?.items.find((entry) => entry.id === exercise);
    if (selected) return [selected.label, `${marker(selected.done)} ${selected.optional ? "Opcional" : node?.title}`, "",
      ...(selected.unitId ? [`$ cd /unidade/${selected.unitId}`] : ["$ check   $ uncheck"]), "$ cd .."];
    if (node) return [node.title, `Progresso ${node.percent}%`, "", node.who, node.becomes, "",
      ...node.items.map((entry) => `${marker(entry.done)} ${entry.id}  ${entry.label}${entry.optional ? " (opcional)" : ""}`),
      "", "cd + Tab abre um item.   $ cd .."];
    return ["Trilha", `XP ${details.trail.sheet.xpPercent}%`, "",
      "Digite cd e pressione Tab para abrir uma fase.", "",
      ...details.trail.nodes.map((entry) => `${entry.id}  ${entry.title} · ${entry.percent}%`)];
  }
  if (section === "dashboard") {
    const week = getWeek();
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
