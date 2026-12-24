import {
  completeReview,
  createStudySession,
  deleteStudySession,
  getSetting,
  getStudyStats,
  getUnitProgress,
  listExerciseProgress,
  listAllStudySessions,
  listAllHintReveals,
  listDueReviews,
  weekStudyMinutes,
  listRevealedHints,
  listReviews,
  listStudySessions,
  listUnitProgress,
  markUnitCompleted,
  recordMissionRun,
  recordTestRun,
  listStudyNotes,
  listTopicChecks,
  restoreData,
  revealHint,
  saveReflection,
  setExerciseManual,
  setSetting,
  setTopicCheck,
  upsertExerciseResult,
} from "./database.js";
import { exportBookData } from "./books.js";
import { readFileSync } from "node:fs";
import path from "node:path";

import { daysBetween, localDateString } from "./dates.js";
import {
  getUnit,
  listPhases,
  listPolyglotTracks,
  listProjects,
  listUnits,
} from "./curriculum.js";
import { PROGRESS_PATH, WORKSPACE_ROOT } from "./paths.js";
import { runUnitTests } from "./test-runner.js";
import { buildNodeItems, computeTrail } from "./trail.js";
import { loadTrailContent } from "./trail-content.js";
import { listAlgorithmAttempts, listAlgorithmDays } from "./algorithms.js";
import { algorithmCalendar } from "./algorithm-calendar.js";

// Progresso da trilha paralela de DSA, a partir das sessões concluídas.
function trailAlgorithm() {
  try {
    return { calendar: algorithmCalendar, completedDays: listAlgorithmDays().map((entry) => entry.day) };
  } catch {
    return { calendar: algorithmCalendar, completedDays: [] };
  }
}

function computeStreak(dates, today = localDateString()) {
  if (!dates.length) return 0;
  const gap = daysBetween(today, dates[0]);
  if (gap > 1) return 0;
  let streak = 1;
  for (let index = 1; index < dates.length; index += 1) {
    if (daysBetween(dates[index - 1], dates[index]) !== 1) break;
    streak += 1;
  }
  return streak;
}

/** "tests": a suíte ou todas as missões passaram. "manual": concluída por marcação. */
function completionEvidence(unit, progress, missionRows) {
  if (progress?.status !== "completed") return null;
  const passed = new Set(missionRows.filter((row) => row.lastResult === "pass").map((row) => row.exerciseId));
  const allMissions = unit.exercises.length > 0 && unit.exercises.every((exercise) => passed.has(exercise.id));
  return progress.lastTestSuccess || allMissions ? "tests" : "manual";
}

function unitSummary(unit, progress) {
  return {
    id: unit.id,
    track: unit.track,
    phase: unit.phase,
    number: unit.number,
    title: unit.title,
    exerciseCount: unit.exercises.length,
    estimatedHours: unit.estimatedHours,
    status: progress?.status || "available",
    attempts: progress?.attempts || 0,
    testsPassed: progress?.testsPassed || 0,
    testsFailed: progress?.testsFailed || 0,
    completedAt: progress?.completedAt || null,
  };
}

function completedProjects() {
  try {
    const text = readFileSync(PROGRESS_PATH, "utf8");
    return new Set(
      [...text.matchAll(/^\s*- \[x\] Project (\d+)\b/gim)].map((entry) =>
        Number(entry[1]),
      ),
    );
  } catch {
    return new Set();
  }
}

/**
 * A unidade atual guardada pode estar concluída (ex.: o estudante avançou sem
 * trocar o foco). Nesse caso a próxima missão é a primeira unidade não
 * concluída depois dela, ou a primeira não concluída da trilha.
 */
export function resolveCurrentUnit(units, progress, storedUnitId, order = units) {
  const done = (unit) => progress.get(unit.id)?.status === "completed";
  const stored = units.find((unit) => unit.id === storedUnitId) || units[0];
  if (!stored || !done(stored)) return stored;
  const after = order.slice(order.findIndex((unit) => unit.id === stored.id) + 1).find((unit) => !done(unit));
  return after || order.find((unit) => !done(unit)) || units.find((unit) => !done(unit)) || stored;
}

/** Unidades essenciais na ordem das etapas: pula as opcionais e os níveis pausados ou arquivados. */
export function essentialUnits(units, content = loadTrailContent()) {
  const phases = content.levels
    .filter((level) => !level.parallel && !level.hidden)
    .flatMap((level) => level.phases);
  return phases.flatMap((phase) => {
    const node = content.nodes.find((entry) => entry.phase === phase && entry.units);
    if (!node) return [];
    return buildNodeItems({ ...node, items: [] }, units, new Set())
      .filter((item) => !item.optional)
      .map((item) => units.find((unit) => unit.id === item.id));
  });
}

export function getDashboard() {
  runMigrations();
  const units = listUnits();
  const progressRows = listUnitProgress();
  const progress = new Map(progressRows.map((row) => [row.unitId, row]));
  const storedUnitId = getSetting("current_unit", units[0]?.id || "js-01");
  const currentUnit = resolveCurrentUnit(units, progress, storedUnitId, essentialUnits(units));
  const stats = getStudyStats();
  const completed = progressRows.filter((row) => row.status === "completed").length;
  const assisted = progressRows.filter((row) => row.attempts > 0);
  const autonomy = assisted.length
    ? Math.round(
        assisted.reduce((sum, row) => sum + Math.max(0, 100 - row.helpLevel * 25), 0) /
          assisted.length,
      )
    : null;

  const activeExercises = new Map();
  const missionRows = Map.groupBy(listExerciseProgress(), (row) => row.unitId);
  for (const exercise of [...missionRows.values()].flat()) {
    const timestamp = [exercise.lastRunAt, exercise.manualAt]
      .filter(Boolean)
      .sort()
      .at(-1);
    const latest = activeExercises.get(exercise.unitId);
    if (timestamp && (!latest || timestamp > latest.timestamp)) {
      activeExercises.set(exercise.unitId, { id: exercise.exerciseId, timestamp });
    }
  }
  const unitSummaries = units.map((unit) => {
    const row = progress.get(unit.id);
    const summary = { ...unitSummary(unit, row), evidence: completionEvidence(unit, row, missionRows.get(unit.id) ?? []) };
    const active = activeExercises.get(unit.id);
    return active ? { ...summary, activeExerciseId: active.id } : summary;
  });
  const delivered = completedProjects();
  const projectSummaries = listProjects().map((project) => ({
    ...project,
    status: "available",
    completed: delivered.has(Number(/^project-(\d+)-/.exec(project.id)?.[1])),
  }));
  const phasePercents = trailPhasePercents(unitSummaries, currentUnit?.id);
  const phaseSummaries = listPhases().map((phase) => {
    let status = "available";
    if (phasePercents.get(phase.number) === 100) status = "completed";
    else if (currentUnit?.phase === phase.number) status = "active";
    return { ...phase, status };
  });

  return {
    currentUnit: unitSummaries.find((unit) => unit.id === currentUnit?.id) || null,
    stats: {
      minutes: stats.minutes,
      hours: Number((stats.minutes / 60).toFixed(1)),
      days: stats.days,
      streak: computeStreak(stats.dates),
      completedUnits: completed,
      totalUnits: units.length,
      retention: stats.reviewAverage ? Math.round((stats.reviewAverage / 5) * 100) : null,
      autonomy,
      weekMinutes: weekStudyMinutes(),
      dueReviews: todayReviews(units, currentUnit?.id).length,
      reviewBacklog: listDueReviews().length,
    },
    recentSessions: listStudySessions(5),
    units: unitSummaries,
    projects: projectSummaries,
    phases: phaseSummaries,
    polyglotTracks: listPolyglotTracks(),
  };
}

// Percentual de cada fase pela mesma conta da Trilha (unidades ou tópicos), para
// o Progresso e a Trilha nunca discordarem sobre o que está concluído.
function trailPhasePercents(units, currentUnitId) {
  let trail;
  try {
    trail = computeTrail({
      content: loadTrailContent(),
      units,
      checkedItemIds: listTopicChecks().map((check) => check.itemId),
      currentUnitId,
      algorithm: trailAlgorithm(),
    });
  } catch (error) {
    console.error("[forge] trilha indisponível para o status das fases:", error);
    return new Map();
  }
  return new Map(trail.nodes.map((node) => [node.phase, node.percent]));
}

const MIN_REFLECTION_LENGTH = 30;
const MIN_REFLECTION_CONFIDENCE = 3;

function missionStatus(row) {
  if (row?.lastResult === "pass") return "passed";
  if (row?.manualDone) return "manual";
  if (row?.lastResult === "fail") return "failing";
  return "todo";
}

function listMissions(unit) {
  const rows = new Map(listExerciseProgress(unit.id).map((row) => [row.exerciseId, row]));
  return unit.exercises.map((exercise) => ({
    index: exercise.index,
    id: exercise.id,
    name: exercise.name,
    group: exercise.group,
    status: missionStatus(rows.get(exercise.id)),
  }));
}

export function getUnitDetail(unitId) {
  runMigrations();
  const unit = getUnit(unitId);
  if (!unit) throw new Error("Unidade não encontrada.");
  const progress = getUnitProgress(unitId);
  const revealed = new Set(listRevealedHints(unitId).map((item) => item.level));
  const tests = Boolean(progress.lastTestSuccess);
  const reflection =
    (progress.reflection || "").length >= MIN_REFLECTION_LENGTH &&
    (progress.confidence || 0) >= MIN_REFLECTION_CONFIDENCE;
  return {
    ...unitSummary(unit, progress),
    markdown: unit.markdown,
    // Caminho relativo ao workspace, com "/", para o comando copiável da missão.
    testPath: path
      .relative(WORKSPACE_ROOT, path.resolve(unit.testPath))
      .split(path.sep)
      .join("/"),
    missionTestable: unit.missionTestable !== false,
    exercises: unit.exercises,
    missions: listMissions(unit),
    progress,
    hints: unit.hints.map((hint) => ({ ...hint, revealed: revealed.has(hint.level) })),
    gate: {
      tests,
      reflection,
      completed: progress.status === "completed",
      badge: tests && reflection,
    },
  };
}

export function setCurrentUnit(unitId) {
  if (!getUnit(unitId)) throw new Error("Unidade não encontrada.");
  setSetting("current_unit", unitId);
  return getUnitDetail(unitId);
}

export function addStudySession(input) {
  const id = createStudySession(input);
  return listAllStudySessions().find((session) => session.id === id);
}

export function removeStudySession(id) {
  deleteStudySession(id);
  return { id: Number(id) };
}

export function revealUnitHint(unitId, level) {
  const unit = getUnit(unitId);
  const value = Number(level);
  if (!unit || ![1, 2, 3].includes(value)) throw new Error("Dica inválida.");
  revealHint(unitId, value);
  return getUnitDetail(unitId);
}

// Conclui a unidade quando a suíte fica verde ou todas as missões estão feitas.
// Nunca reabre uma unidade já concluída.
function evaluateCompletion(unitId) {
  const unit = getUnit(unitId);
  const progress = getUnitProgress(unitId);
  if (progress.status === "completed") return;
  const missionsDone =
    unit &&
    unit.exercises.length > 0 &&
    listMissions(unit).every((mission) => ["passed", "manual"].includes(mission.status));
  if (progress.lastTestSuccess || missionsDone) markUnitCompleted(unitId);
}

// Devolve true só quando PROGRESS.md e trilha.json foram lidos. Em erro, registra
// e devolve false: o guard fica sem marcar e o seed é tentado de novo depois.
function seedPhase0FromProgress() {
  try {
    const text = readFileSync(PROGRESS_PATH, "utf8");
    const lines = new Set(text.split(/\r?\n/).map((line) => line.trimEnd()));
    const phase0 = loadTrailContent().nodes.find((node) => node.id === "f00");
    for (const item of phase0?.items || [])
      if (lines.has(`- [x] ${item.label}`)) setTopicCheck(item.id, true);
    return true;
  } catch (error) {
    console.error("[forge] seed da Fase 0 ignorado:", error);
    return false;
  }
}

export function runMigrations() {
  if (!getSetting("migration_trail_v1")) {
    for (const row of listUnitProgress()) {
      if (row.status !== "completed") continue;
      const unit = getUnit(row.unitId);
      if (!unit) continue;
      for (const exercise of unit.exercises)
        upsertExerciseResult(row.unitId, exercise.id, true);
    }
    setSetting("migration_trail_v1", "done");
  }
  if (!getSetting("migration_trail_phase0_v1")) {
    if (seedPhase0FromProgress()) setSetting("migration_trail_phase0_v1", "done");
  }
}

function requireUnit(unitId) {
  const unit = getUnit(unitId);
  if (!unit) throw new Error("Unidade não encontrada.");
  return unit;
}

export function markMission(unitId, exerciseId, done) {
  const unit = requireUnit(unitId);
  if (!unit.exercises.some((exercise) => exercise.id === exerciseId))
    throw new Error("Exercício desconhecido.");
  setExerciseManual(unitId, exerciseId, Boolean(done));
  evaluateCompletion(unitId);
  return getUnitDetail(unitId);
}

export function markAllMissions(unitId) {
  const unit = requireUnit(unitId);
  for (const exercise of unit.exercises) setExerciseManual(unitId, exercise.id, true);
  evaluateCompletion(unitId);
  return getUnitDetail(unitId);
}

export function saveUnitReflection(unitId, reflection, confidence) {
  requireUnit(unitId);
  const value = Number(confidence);
  if (!Number.isInteger(value) || value < 1 || value > 5)
    throw new Error("A confiança deve ser de 1 a 5.");
  saveReflection(unitId, String(reflection ?? ""), value);
  evaluateCompletion(unitId);
  return getUnitDetail(unitId);
}

export async function testUnit(unitId, exerciseId, runTests = runUnitTests) {
  const unit = getUnit(unitId);
  if (exerciseId) {
    if (!unit?.exercises.some((exercise) => exercise.id === exerciseId))
      throw new Error("Exercício desconhecido.");
    if (unit.missionTestable === false)
      throw new Error("Esta unidade não tem teste por missão.");
  }
  const result = await runTests(unitId, exerciseId || undefined);
  if (exerciseId) {
    // Rodar uma missão nunca mexe no resultado da suíte nem nas tentativas da
    // unidade; mas, se era a última missão pendente, evaluateCompletion conclui.
    recordMissionRun(unitId, result);
    // Sem teste com esse nome (missão só de tipos): não há resultado a gravar.
    if (result.total !== 0) upsertExerciseResult(unitId, exerciseId, result.success);
  } else {
    recordTestRun(unitId, result);
    if (result.success && unit) {
      for (const exercise of unit.exercises)
        upsertExerciseResult(unitId, exercise.id, true);
    }
  }
  evaluateCompletion(unitId);
  return {
    result,
    unit: getUnitDetail(unitId),
    noTests: Boolean(exerciseId) && result.total === 0 && !result.executionError,
  };
}

export const DAILY_REVIEWS = 3;

/**
 * Até 3 revisões por dia, uma por unidade: primeiro os pré-requisitos da unidade
 * atual, depois as mais atrasadas. As demais continuam guardadas.
 */
export function todayReviews(units = listUnits(), currentUnitId = getDashboard().currentUnit?.id) {
  const today = localDateString();
  const doneToday = listReviews().filter(
    (review) => review.completedAt && localDateString(new Date(`${review.completedAt.replace(" ", "T")}Z`)) === today,
  );
  const needed = new Set(units.find((unit) => unit.id === currentUnitId)?.prerequisites ?? []);
  const seen = new Set(doneToday.map((review) => review.unitId));
  return listDueReviews(today)
    .sort((a, b) => Number(needed.has(b.unitId)) - Number(needed.has(a.unitId)))
    .filter((review) => !seen.has(review.unitId) && seen.add(review.unitId))
    .slice(0, Math.max(0, DAILY_REVIEWS - doneToday.length));
}

export const AGENT_LEVELS = [
  { id: "L0", unlocks: "explicações e pistas", next: "Refazer uma rota sem IA, com os testes passando." },
  { id: "L1", unlocks: "agente revisa meu código", next: "Escrever uma spec com 5 critérios, criar um teste que falha e achar 3 de 4 defeitos plantados." },
  { id: "L2", unlocks: "agente edita um módulo", next: "5 entregas seguidas explicadas sem consulta e 1 bug corrigido sem IA." },
  { id: "L3", unlocks: "várias tarefas ou worktrees", next: "CI que bloqueia merge, ameaças escritas e uma reversão ensaiada." },
  { id: "L4", unlocks: "projeto grande", next: null },
];

export function getAgentLevel() {
  const id = getSetting("agent_level", "L0");
  return AGENT_LEVELS.find((level) => level.id === id) ?? AGENT_LEVELS[0];
}

export function setAgentLevel(id) {
  if (!AGENT_LEVELS.some((level) => level.id === id)) throw new Error("Nível de agente inválido.");
  setSetting("agent_level", id);
  return getAgentLevel();
}

export function getReviews() {
  const units = new Map(listUnits().map((unit) => [unit.id, unit]));
  const today = new Set(todayReviews().map((review) => review.id));
  return listReviews().map((review) => ({
    ...review,
    today: today.has(review.id),
    unitTitle: units.get(review.unitId)?.title || review.unitId,
    due: !review.completedAt && review.scheduledFor <= localDateString(),
  }));
}

export function finishReview(reviewId, confidence) {
  completeReview(reviewId, confidence);
  return getReviews();
}

export function exportData() {
  // Garante que o backup já contém o resultado das migrações da trilha.
  runMigrations();
  return {
    exportedAt: new Date().toISOString(),
    currentUnit: getSetting("current_unit", "js-01"),
    sessions: listAllStudySessions(),
    progress: listUnitProgress(),
    hints: listAllHintReveals(),
    reviews: listReviews(),
    exerciseProgress: listExerciseProgress(),
    topicChecks: listTopicChecks(),
    studyNotes: listStudyNotes(),
    ...exportBookData(),
    algorithmAttempts: listAlgorithmAttempts(),
    algorithmDays: listAlgorithmDays(),
  };
}

export function importData(data, options) {
  if (data.currentUnit && !getUnit(data.currentUnit)) {
    throw new Error("O backup aponta para uma unidade que não existe neste currículo.");
  }
  restoreData(data, options);
  return getDashboard();
}

export function exportSessionsCsv() {
  const escape = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  const rows = listAllStudySessions().map((session) =>
    [
      session.date,
      session.minutes,
      session.unitId,
      session.summary,
      session.difficulty,
      session.nextStep,
    ]
      .map(escape)
      .join(","),
  );
  return ["date,minutes,unit,summary,difficulty,next_step", ...rows].join("\n");
}

function trailUnits() {
  const progress = new Map(listUnitProgress().map((row) => [row.unitId, row]));
  return listUnits().map((unit) => unitSummary(unit, progress.get(unit.id)));
}

export function getTrail() {
  runMigrations();
  const units = trailUnits();
  return computeTrail({
    content: loadTrailContent(),
    units,
    checkedItemIds: listTopicChecks().map((check) => check.itemId),
    currentUnitId: resolveCurrentUnit(
      units,
      new Map(listUnitProgress().map((row) => [row.unitId, row])),
      getSetting("current_unit", units[0]?.id || "js-01"),
      essentialUnits(units),
    )?.id,
    algorithm: trailAlgorithm(),
  });
}

export function setTrailItem(itemId, done) {
  runMigrations();
  if (typeof done !== "boolean") throw new Error("Valor 'done' deve ser booleano.");
  const known = loadTrailContent().nodes.some((node) =>
    node.items.some((item) => item.id === itemId),
  );
  if (!known) throw new Error("Item da trilha desconhecido.");
  setTopicCheck(itemId, done);
  return getTrail();
}

export function markTrailNode(nodeId) {
  runMigrations();
  const node = loadTrailContent().nodes.find((candidate) => candidate.id === nodeId);
  if (!node) throw new Error("Nó da trilha desconhecido.");
  for (const item of buildNodeItems(node, trailUnits(), new Set())) {
    if (item.kind === "unit") markAllMissions(item.unitId);
    else setTopicCheck(item.id, true);
  }
  return getTrail();
}
