import formation from "../../../../docs/curriculum/formation-plan.json";
import { projects } from "../components/ProjectsView";
import { contentIdeas } from "./content-ideas";
import { routes } from "./forge-commands";
import { studyDomains } from "./study-domains";
import { linuxLabs } from "./linux-guide";
import { studyWeeks } from "./weekly-plan";
import type { DashboardData, TrailData, UnitDetail } from "../types";

export { formation, studyDomains, studyWeeks };
export const weekStorageKey = "forge-weekly-mission-evidence-v1";
export const activeWeekKey = "forge-active-week-v1";
export const milestoneStorageKey = "forge-project-milestones-v1";
export const sessionChecksKey = "forge-session-checks-v1";
export const sessionSteps = ["estudo", "pratica"] as const;

export const unitTracks = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  node: "Node.js",
  sql: "SQL / PostgreSQL",
  java: "Java",
  dsa: "DSA",
} as const satisfies Record<DashboardData["units"][number]["track"], string>;

export type Directory = {
  section: (typeof routes)[number];
  item?: string;
  exercise?: string;
  track?: keyof typeof unitTracks;
};

export function directoryAt(path: string): Directory {
  const [section = "hoje", item, exercise, mission] = path.split("/").filter(Boolean);
  if (!routes.some((name) => name === section)) throw new Error(`cd: diretório inexistente: ${path}`);
  if (section === "unidade" && item && Object.hasOwn(unitTracks, item)) {
    return { section, track: item as keyof typeof unitTracks, item: exercise, exercise: mission };
  }
  return { section: section as Directory["section"], item, exercise };
}

const matchesNumber = (input: string, max: number) =>
  /^[1-9]\d*$/.test(input) && Number(input) <= max;

export const projectSlug = (id: string) => id.replace(/^project-\d+-/, "");

export function validateDirectory(path: string, data: DashboardData, trail?: TrailData) {
  const directory = directoryAt(path);
  const { section, item, exercise, track } = directory;
  const depth = path.split("/").filter(Boolean).length - Number(Boolean(track));
  if (!item) return directory;
  const valid = depth <= (["unidade", "competencias", "trilha", "projetos", "semana"].includes(section) ? 3 : 2) && (
    (section === "unidade" && data.units.some((unit) => unit.id === item && (!track || unit.track === track))) ||
    (section === "roteiro" && matchesNumber(item, formation.totalDays)) ||
    (section === "semana" && matchesNumber(item, studyWeeks.length) &&
      (!exercise || studyDomains.some((domain) => domain.id === exercise))) ||
    (section === "algoritmos" && matchesNumber(item, 60)) ||
    (section === "competencias" && studyDomains.some((domain) =>
      domain.id === item && (!exercise || (domain.modules as readonly string[]).includes(exercise)))) ||
    (section === "projetos" && data.projects.some((project) =>
      projectSlug(project.id) === item && (!exercise ||
        projects.find((entry) => entry.id === project.id)?.milestones.some((milestone) => milestone.id === exercise)))) ||
    (section === "conteudo" && contentIdeas.some((idea) => idea.id === item)) ||
    (section === "trilha" && trail?.nodes.some((node) =>
      node.id === item && (!exercise || node.items.some((entry) => entry.id === exercise)))) ||
    (section === "linux" && linuxLabs.some((lab) => lab.id === item))
  );
  if (!valid) throw new Error(`cd: diretório inexistente: ${path}`);
  return directory;
}

export function listDirectory(path: string, data: DashboardData, { unit, trail }: { unit?: UnitDetail; trail?: TrailData } = {}): string[] {
  const { section, item, exercise, track } = directoryAt(path);
  if (path === "/") return routes.filter((route) => route !== "hoje").map((route) => route + "/");
  if (section === "unidade") {
    if (!item) return track
      ? data.units.filter((entry) => entry.track === track).map((entry) => entry.id + "/")
      : Object.keys(unitTracks).map((id) => id + "/");
    if (exercise) return ["enunciado", "código"];
    return [...(unit?.exercises.map((entry) => entry.id + "/") ?? []), "README.md"];
  }
  if (section === "competencias" && !exercise) {
    if (!item) return studyDomains.map((domain) => domain.id + "/");
    return (studyDomains.find((domain) => domain.id === item)?.modules ?? []).map((id) => id + "/");
  }
  if (section === "semana" && !exercise) return item
    ? studyDomains.map((domain) => domain.id + "/")
    : studyWeeks.map((week) => week.number + "/");
  if (section === "roteiro" && !item) return formation.days.map((day) => day.number + "/");
  if (section === "algoritmos" && !item) return Array.from({ length: 60 }, (_, index) => index + 1 + "/");
  if (section === "projetos" && !exercise) {
    if (!item) return data.projects.map((project) => projectSlug(project.id) + "/");
    return [...(projects.find((project) => projectSlug(project.id) === item)?.milestones.map((milestone) => milestone.id + "/") ?? []), "README.md"];
  }
  if (section === "trilha" && !exercise) {
    const entries = item ? trail?.nodes.find((node) => node.id === item)?.items : trail?.nodes;
    return entries?.map((entry) => entry.id + "/") ?? [];
  }
  if (section === "conteudo" && !item) return contentIdeas.map((idea) => idea.id + "/");
  if (section === "linux" && !item) return linuxLabs.map((lab) => lab.id + "/");
  return [];
}

export function readLocal<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback; } catch { return fallback; }
}
