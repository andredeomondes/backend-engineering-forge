import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import { inlineImages } from "./inline-images.js";
import {
  DSA_UNITS_PATH,
  JAVA_UNITS_PATH,
  JAVASCRIPT_UNITS_PATH,
  NODE_UNITS_PATH,
  PROJECTS_PATH,
  ROADMAP_PATH,
  SQL_UNITS_PATH,
  TYPESCRIPT_UNITS_PATH,
} from "./paths.js";

// Fase de cada trilha na cronologia Java-first (ver ROADMAP.md e ADR 0002).
const TRACK_CONFIG = {
  javascript: { prefix: "js", phase: 1, extension: "js" },
  java: { prefix: "java", phase: 2, extension: "java" },
  sql: { prefix: "sql", phase: 3, extension: "sql" },
  typescript: { prefix: "ts", phase: 6, extension: "ts" },
  node: { prefix: "node", phase: 9, extension: "ts" },
  dsa: { prefix: "dsa", phase: 12, extension: "js" },
};

// Unidades Java vivem num projeto Maven único: o código fica em src/ e test/ do
// módulo, não ao lado do README. Ex.: java-01 -> Unit01Exercises.java.
function javaUnitFiles(number) {
  const className = `Unit${String(number).padStart(2, "0")}Exercises`;
  const base = path.join(JAVA_UNITS_PATH, "src");
  return {
    className,
    exercisePath: path.join(base, "main", "java", "forge", "java", `${className}.java`),
    testPath: path.join(base, "test", "java", "forge", "java", `${className}Test.java`),
  };
}

function titleFromMarkdown(markdown, fallback) {
  return markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() || fallback;
}

const SIGNATURE_KEYWORDS =
  /^(?:(?:export|default|abstract|class|interface|type|const|enum|function)\s+)+/;

// "class ValidationError extends Error" -> "ValidationError", "identity<T>(x)" -> "identity"
function missionId(name) {
  const stripped = name.trim().replace(SIGNATURE_KEYWORDS, "");
  return stripped.match(/^[A-Za-z_$][\w$]*/)?.[0] ?? name.trim();
}

function extractExercises(markdown) {
  const headings = [...markdown.matchAll(/^## (.+)$/gm)].map((match) => ({
    position: match.index,
    group: match[1].replace(/\s*\(\d+\)\s*$/, "").trim(),
  }));
  return [
    ...markdown.matchAll(
      /^\d+\.\s+\*\*`([^`]+)`\*\*([^\n]*(?:\n(?!\s*\n|\d+\.\s)[^\n]*)*)/gm,
    ),
  ].map((match, index) => {
    const heading = headings.filter((item) => item.position < match.index).at(-1);
    const summary = match[2]
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^[—–-]\s*/, "");
    return {
      index: index + 1,
      id: missionId(match[1]),
      name: match[1],
      group: heading?.group || "",
      summary: summary || match[1],
    };
  });
}

/** Exemplos gerados dos testes (tools/forge-core/derive-examples.js). */
export function readExamples(directory) {
  const examplesPath = path.join(directory, "examples.json");
  if (!existsSync(examplesPath)) return {};
  try {
    return JSON.parse(readFileSync(examplesPath, "utf8"));
  } catch {
    return {};
  }
}

/** Todo enunciado mostra Entrada e Saída: o exemplo escrito na missão ou o gerado dos testes. */
export function withExamples(exercises, examples) {
  return exercises.map((exercise) => {
    const example = examples[exercise.id];
    if (!example || exercise.detail?.example) return exercise;
    return {
      ...exercise,
      detail: exercise.detail
        ? { ...exercise.detail, example }
        : { objective: exercise.summary || exercise.name, rules: [], pitfalls: [], example },
    };
  });
}

export function mergeMissions(exercises, missions, filePath) {
  if (!missions) return exercises.map((exercise) => ({ ...exercise, detail: null }));
  const ids = new Set(exercises.map((exercise) => exercise.id));
  for (const key of Object.keys(missions)) {
    if (!ids.has(key)) {
      throw new Error(`${filePath}: a chave "${key}" não corresponde a nenhum exercício`);
    }
  }
  return exercises.map((exercise) => ({
    ...exercise,
    detail: missions[exercise.id] ?? null,
  }));
}

export function readMissions(directory) {
  const missionsPath = path.join(directory, "missions.json");
  if (!existsSync(missionsPath)) return { missions: null, missionsPath };
  try {
    const missions = JSON.parse(readFileSync(missionsPath, "utf8"));
    if (!missions || typeof missions !== "object" || Array.isArray(missions)) {
      throw new Error("o conteúdo deve ser um objeto { idDoExercício: detalhe }");
    }
    return { missions, missionsPath };
  } catch (error) {
    throw new Error(`${missionsPath}: missions.json inválido (${error.message})`, {
      cause: error,
    });
  }
}

function parseHints(markdown) {
  return markdown
    .split(/^## Nível /m)
    .slice(1)
    .map((section) => {
      const newline = section.indexOf("\n");
      const heading = section.slice(0, newline).trim();
      return {
        level: Number(heading.match(/^([1-3])/)?.[1]),
        title: heading.replace(/^\d+\s*[—-]?\s*/, ""),
        content: section.slice(newline + 1).trim(),
      };
    })
    .filter((hint) => hint.level);
}

function extractSqlExercises(sql) {
  return [
    ...sql.matchAll(
      /^-- TODO(?:\s+\d+|\s+Migration\s+\d+|\s+Seed|\s+Paginação|:)?\s*:?\s*(.*)$/gim,
    ),
  ].map((match, index) => ({
    index: index + 1,
    id: `sql-ex-${index + 1}`,
    name: match[1].trim() || `Exercício ${index + 1}`,
    group: "Exercícios",
    summary: match[1].trim() || `Exercício ${index + 1}`,
  }));
}

function readUnit(root, directoryName, track) {
  const directory = path.join(root, directoryName);
  const readmePath = path.join(directory, "README.md");
  if (!existsSync(readmePath)) return null;

  const raw = readFileSync(readmePath, "utf8");
  const parsed = matter(raw);
  const numberMatch = directoryName.match(/(?:unit|session)-(\d+)/);
  const number = Number(numberMatch?.[1] || 0);
  const { prefix, phase, extension } = TRACK_CONFIG[track];
  const hintsPath = path.join(directory, "hints.md");
  const hintsRaw = existsSync(hintsPath) ? readFileSync(hintsPath, "utf8") : "";
  const javaFiles = track === "java" ? javaUnitFiles(number) : null;
  const exercisePath =
    javaFiles?.exercisePath ??
    path.join(directory, track === "sql" ? "exercises.sql" : `exercises.${extension}`);
  const exerciseRaw = existsSync(exercisePath) ? readFileSync(exercisePath, "utf8") : "";
  const { missions, missionsPath } = readMissions(directory);
  const catalogPath = path.join(directory, "exercise-catalog.json");
  const baseExercises =
    track === "sql"
      ? existsSync(catalogPath)
        ? JSON.parse(readFileSync(catalogPath, "utf8"))
        : extractSqlExercises(exerciseRaw)
      : extractExercises(parsed.content);

  return {
    id: parsed.data.id || `${prefix}-${String(number).padStart(2, "0")}`,
    track,
    phase,
    number,
    slug: directoryName,
    title: parsed.data.title || titleFromMarkdown(parsed.content, directoryName),
    estimatedHours: Number(parsed.data.estimatedHours || 4),
    prerequisites: parsed.data.prerequisites || [],
    directory,
    readmePath,
    testPath:
      javaFiles?.testPath ??
      path.join(
        directory,
        track === "sql" ? "checks.sql" : `exercises.test.${extension}`,
      ),
    javaClass: javaFiles?.className ?? null,
    exercisePath,
    markdown: parsed.content,
    exercises: withExamples(mergeMissions(baseExercises, missions, missionsPath), readExamples(directory)),
    missionTestable: track !== "sql",
    hints: parseHints(hintsRaw),
  };
}

function scanRoot(root, track) {
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^(?:unit|session)-\d+/.test(entry.name))
    .map((entry) => readUnit(root, entry.name, track))
    .filter(Boolean)
    .sort((a, b) => a.number - b.number);
}

export function listUnits() {
  return [
    ...scanRoot(JAVASCRIPT_UNITS_PATH, "javascript"),
    ...scanRoot(path.join(JAVA_UNITS_PATH, "units"), "java"),
    ...scanRoot(SQL_UNITS_PATH, "sql"),
    ...scanRoot(TYPESCRIPT_UNITS_PATH, "typescript"),
    ...scanRoot(NODE_UNITS_PATH, "node"),
    ...scanRoot(DSA_UNITS_PATH, "dsa"),
  ];
}

export function getUnit(unitId) {
  return listUnits().find((unit) => unit.id === unitId) || null;
}

export function listProjects() {
  if (!existsSync(PROJECTS_PATH)) return [];
  return readdirSync(PROJECTS_PATH, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        existsSync(path.join(PROJECTS_PATH, entry.name, "README.md")),
    )
    .map((entry) => {
      const raw = readFileSync(path.join(PROJECTS_PATH, entry.name, "README.md"), "utf8");
      return { entry, parsed: matter(raw) };
    })
    .filter(({ parsed }) => parsed.data.trail === true)
    .map(({ entry, parsed }) => {
      return {
        id: parsed.data.id || entry.name,
        title: parsed.data.title || titleFromMarkdown(parsed.content, entry.name),
        unlockAfter: parsed.data.unlockAfter || null,
        status: parsed.data.status || "planned",
        markdown: inlineImages(parsed.content, path.join(PROJECTS_PATH, entry.name)),
      };
    });
}

export function listPhases() {
  const markdown = readFileSync(ROADMAP_PATH, "utf8");
  return [
    ...markdown.matchAll(/^\|\s*(\d{1,2})\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/gm),
  ].map((match) => {
    const label = match[3].trim();
    return {
      number: Number(match[1]),
      title: match[2].trim(),
      label,
      status: "available",
    };
  });
}

// Java virou trilha principal (Fases 2, 4 e 5); restam .NET e Go como opcionais.
export function listPolyglotTracks() {
  return [
    {
      id: "dotnet",
      title: "C# + .NET",
      modules: "DOTNET-01–DOTNET-09",
      status: "available",
    },
    { id: "go", title: "Go para backend", modules: "GO-01–GO-09", status: "available" },
  ];
}
