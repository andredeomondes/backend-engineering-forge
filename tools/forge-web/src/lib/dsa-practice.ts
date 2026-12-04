import companions from "../../../forge-core/algorithm-companions.json";
import type { AlgorithmsData } from "../types";

export const practiceLanguages = ["java", "javascript"] as const;
export type PracticeLanguage = typeof practiceLanguages[number];

export const companionByDay = new Map(companions.map(({ day, id }) => [day, id]));

export function dsaSelection(data: AlgorithmsData, day: number, slot?: string) {
  const session = data.calendar[day - 1];
  const id = slot === "2" ? companionByDay.get(day) : session?.practiceId;
  return { session, practice: data.practices.find((entry) => entry.id === id) };
}
