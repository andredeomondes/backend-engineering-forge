import { essentialProgress } from "./algorithm-essentials.js";

// Pure trail computation: content + unit summaries + topic checks -> TrailData.
// Fases e unidades vêm de trilha.json (`units: true`); nada de número fixo aqui.
const JAVA_PHASE = 2;

function percentOf(done, total) {
  return total === 0 ? 0 : Math.round((100 * done) / total);
}

function average(values) {
  return values.length
    ? values.reduce((sum, value) => sum + value, 0) / values.length
    : 0;
}

export function buildNodeItems(node, units, checked) {
  const optional = new Set(node.optionalUnits || []);
  const unitItems = node.units
    ? units
        .filter((unit) => unit.phase === node.phase)
        .sort((a, b) =>
          Number(b.id === node.firstUnit) - Number(a.id === node.firstUnit) ||
          (node.firstUnit ? Number(optional.has(a.id)) - Number(optional.has(b.id)) : 0) ||
          a.number - b.number,
        )
        .map((unit) => ({
          id: unit.id,
          label: unit.title,
          kind: "unit",
          done: unit.status === "completed",
          unitId: unit.id,
          optional: optional.has(unit.id),
        }))
    : [];
  const topicItems = node.items.map((item) => ({
    id: item.id,
    label: item.label,
    kind: "topic",
    done: checked.has(item.id),
    optional: item.optional === true,
    ...(item.project ? { project: item.project } : {}),
  }));
  return [...unitItems, ...topicItems];
}

// DSA (trilha paralela): cada item cobre etapas do calendário de algoritmos
// ("Etapa 3", "Etapas 4 e 5", "Etapas 12 a 14"). O item fica concluído quando
// todas as sessões dessas etapas foram feitas.
function stageRange(label) {
  const match = label.match(/Etapas?\s+(\d+)(?:\s+(?:e|a)\s+(\d+))?/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2] ?? match[1])];
}

const stageNumber = (entry) => Number(entry.stage?.match(/Etapa\s+(\d+)/)?.[1]);

export function dsaProgress(calendar = [], completedDays = []) {
  const completed = new Set(completedDays);
  const sessionsDone = calendar.filter((entry) => completed.has(entry.day)).length;
  const current = calendar.find((entry) => !completed.has(entry.day)) ?? null;
  return {
    percent: percentOf(sessionsDone, calendar.length),
    sessionsDone,
    sessionsTotal: calendar.length,
    essentials: essentialProgress(completedDays),
    currentDay: current?.day ?? null,
    stage: current?.stage ?? null,
    practiceId: current?.practiceId ?? null,
  };
}

function dsaItems(items, calendar, completedDays) {
  const completed = new Set(completedDays);
  const current = calendar.find((entry) => !completed.has(entry.day));
  return items.map((item) => {
    const range = stageRange(item.label);
    if (!range || !calendar.length) return item;
    const days = calendar.filter((entry) => stageNumber(entry) >= range[0] && stageNumber(entry) <= range[1]);
    const done = days.filter((entry) => completed.has(entry.day)).length;
    return {
      ...item,
      done: item.done || (days.length > 0 && done === days.length),
      detail: `${done}/${days.length} sessões`,
      current: Boolean(current && days.includes(current)),
    };
  });
}

// Itens opcionais aparecem na trilha, mas não contam para o percentual da fase.
function nodePercent(items) {
  const required = items.filter((item) => !item.optional);
  return percentOf(required.filter((item) => item.done).length, required.length);
}

// Níveis `hidden` (opcionais) saem da trilha, do explorador e do XP; as unidades continuam abertas.
export function computeTrail({ content: fullContent, units, checkedItemIds, currentUnitId, algorithm }) {
  const hiddenPhases = new Set(
    fullContent.levels.filter((level) => level.hidden).flatMap((level) => level.phases),
  );
  const content = {
    levels: fullContent.levels.filter((level) => !level.hidden),
    nodes: fullContent.nodes.filter((node) => !hiddenPhases.has(node.phase)),
  };
  const checked = new Set(checkedItemIds);
  const currentUnit = units.find((unit) => unit.id === currentUnitId) || units[0];
  const currentPhase = currentUnit?.phase ?? 0;

  const dsa = algorithm ? dsaProgress(algorithm.calendar, algorithm.completedDays) : null;
  const built = content.nodes.map((node) => {
    let items = buildNodeItems(node, units, checked);
    if (node.kind === "dsa" && algorithm) {
      items = dsaItems(items, algorithm.calendar, algorithm.completedDays);
      // O percentual da DSA segue as sessões feitas, não só as etapas fechadas.
      return { node, items, percent: Math.max(dsa.percent, nodePercent(items)) };
    }
    return { node, items, percent: nodePercent(items) };
  });
  const byPhase = new Map(built.map((entry) => [entry.node.phase, entry]));

  // XP conta as fases principais; DSA e níveis `parallel` (trilhas paralelas) ficam de fora.
  const parallelPhases = new Set(
    content.levels.filter((level) => level.parallel).flatMap((level) => level.phases),
  );
  const xpPhaseNumbers = built
    .filter((entry) => entry.node.kind === "phase" && !parallelPhases.has(entry.node.phase))
    .map((entry) => entry.node.phase)
    .sort((a, b) => a - b);
  const xpPhases = xpPhaseNumbers.map((phase) => byPhase.get(phase));
  const xpPercent = Math.round(average(xpPhases.map((entry) => entry.percent)));
  const phasesDone = xpPhases.filter((entry) => entry.percent === 100).length;

  const levelOfPhase = (phase) =>
    content.levels.find((level) => level.phases.includes(phase)) || null;
  const mainLevels = content.levels.filter((candidate) => !candidate.parallel);
  let level = parallelPhases.has(currentPhase) ? null : levelOfPhase(currentPhase);
  if (!level) {
    const pending = xpPhaseNumbers.find(
      (phase) => (byPhase.get(phase)?.percent ?? 100) < 100,
    );
    level =
      (pending === undefined ? null : levelOfPhase(pending)) ||
      mainLevels[mainLevels.length - 1];
  }
  const levelIndex = mainLevels.findIndex((candidate) => candidate.id === level.id);
  const next = mainLevels[levelIndex + 1] || null;

  const nodes = built.map(({ node, items, percent }) => {
    let state = "todo";
    if (percent === 100) state = "done";
    else if (node.phase === currentPhase) state = "current";
    else if (node.kind === "dsa" && dsa) state = "current";
    return {
      id: node.id,
      kind: node.kind,
      phase: node.phase,
      level: levelOfPhase(node.phase)?.id || null,
      title: node.title,
      shortTitle: node.shortTitle,
      who: node.who,
      becomes: node.becomes,
      percent,
      state,
      items,
    };
  });

  const currentEntry = byPhase.get(currentPhase);
  const unitsDone = units.filter((unit) => unit.status === "completed").length;

  return {
    sheet: {
      className: "Backend Dev",
      level: { id: level.id, name: level.name },
      nextLevel: next
        ? { id: next.id, name: next.name, firstPhase: next.phases[0] }
        : null,
      xpPercent,
      phasesDone,
      phasesTotal: xpPhases.length,
      unitsDone,
      unitsTotal: units.length,
      currentPhase,
      currentUnitId: currentUnit?.id ?? currentUnitId,
      remainingInPhase: currentEntry
        ? currentEntry.items.filter((item) => !item.done).length
        : 0,
      java: { percent: byPhase.get(JAVA_PHASE)?.percent ?? 0 },
      dsa: dsa ?? {
        percent: built.find((entry) => entry.node.kind === "dsa")?.percent ?? 0,
      },
    },
    levels: content.levels,
    nodes,
  };
}
