type PlannedWeek = { id: string; start: number; end: number; unitTargets: readonly { id: string }[] };
type UnitProgress = { id: string; status: string; testsFailed: number; activeExerciseId?: string };

export function chooseStudyWeek<T extends PlannedWeek>(weeks: readonly T[], units: readonly UnitProgress[], day: number, pinnedId?: string | null): T {
  const pinned = weeks.find((week) => week.id === pinnedId);
  if (pinned) return pinned;
  const recorded = new Map(units.map((unit) => [unit.id, unit]));
  const position = weeks.findIndex((week) => week.start <= day && day <= week.end);
  const remaining = weeks.slice(Math.max(0, position));
  return remaining.find((week) => week.unitTargets.some(({ id }) => {
    const unit = recorded.get(id);
    return unit && unit.status !== "completed";
  })) ?? remaining.find((week) => week.unitTargets.length === 0) ?? remaining[0] ?? weeks.at(-1)!;
}

export function orderWeekUnits<T extends UnitProgress>(units: readonly T[]) {
  const rank = (unit: T) => unit.testsFailed > 0 ? 0
    : unit.status === "completed" ? 3
      : unit.activeExerciseId || unit.status === "in_progress" ? 1 : 2;
  return [...units].sort((left, right) => rank(left) - rank(right));
}
