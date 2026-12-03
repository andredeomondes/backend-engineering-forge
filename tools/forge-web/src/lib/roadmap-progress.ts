import progress from "../../../../docs/curriculum/formation-progress.json" with { type: "json" };

export const formationStorageKey = "forge-formation-v3-completed";
const studyStartKey = "forge-formation-study-start-v1";

/** Legacy day 17 and later moved forward when the browser bridge was inserted. */
export function completedRoadmapDays(value: unknown, legacy = false): number[] {
  if (!Array.isArray(value)) return [];
  const maximum = legacy ? 365 : 379;
  return [...new Set(value
    .filter((day): day is number =>
      typeof day === "number" && Number.isInteger(day) && day >= 1 && day <= maximum)
    .map((day) => legacy && day >= 17 ? day + 14 : day))];
}

export function formationDays(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((day): day is number =>
    typeof day === "number" && Number.isInteger(day) && day >= 1 && day <= progress.totalDays))];
}

export function migrateFormationDays(value: unknown, original365 = false): number[] {
  const mapped = new Map(Object.entries(progress.legacyToCurrent).map(([old, current]) => [Number(old), current]));
  return completedRoadmapDays(value, original365)
    .map((day) => mapped.get(day)).filter((day): day is number => day !== undefined);
}

export function readFormationDays(storage: Pick<Storage, "getItem">): number[] {
  const current = storage.getItem(formationStorageKey);
  if (current !== null) return formationDays(JSON.parse(current));
  const bridge = storage.getItem("forge-roadmap-browser-bridge-completed");
  if (bridge !== null) return migrateFormationDays(JSON.parse(bridge));
  return migrateFormationDays(JSON.parse(storage.getItem("forge-roadmap-completed") ?? "[]"), true);
}

export function readBrowserFormationDays(): number[] {
  try {
    return readFormationDays(localStorage);
  } catch {
    return [];
  }
}

export function nextStudyDay<T extends { id: string; number: number }>(
  days: readonly T[],
  completed: ReadonlySet<number>,
): T | undefined {
  let start = 1;
  try {
    const id = localStorage.getItem(studyStartKey);
    start = days.find((day) => day.id === id)?.number ?? start;
  } catch {
    // Keep the default sequence if storage is blocked.
  }
  return days.find((day) => day.number >= start && !completed.has(day.number));
}

export function setStudyStart(dayId: string) {
  localStorage.setItem(studyStartKey, dayId);
}
