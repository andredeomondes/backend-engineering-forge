import { invoke, isTauri } from "@tauri-apps/api/core";
import type { DesktopAppearance } from "./types";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  if (isTauri()) {
    try {
      return await invoke<T>("desktop_api", {
        path,
        method: options?.method ?? "GET",
        body: options?.body ?? null,
      });
    } catch (error) {
      throw error instanceof Error ? error : new Error(String(error));
    }
  }

  const response = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "A operação não foi concluída.");
  return data;
}

function missionCode(unitId: string, exerciseId: string) {
  return `/api/units/${unitId}/missions/${encodeURIComponent(exerciseId)}/code`;
}

export const api = {
  syncStatus: () => request<import("./types").SyncStatus>("/api/sync/status"),
  syncNow: () => request<import("./types").SyncStatus>("/api/sync/now", { method: "POST", body: "{}" }),
  syncClientState: (input: { base: Record<string, string> | null; local: Record<string, string> }) =>
    request<{ values: Record<string, string>; revision: number }>("/api/sync/client-state", {
      method: "POST", body: JSON.stringify(input),
    }),
  algorithms: () => request<import("./types").AlgorithmsData>("/api/algorithms"),
  algorithmAttempt: (input: Record<string, unknown>) =>
    request<import("./types").AlgorithmsData>("/api/algorithms/attempts", {
      method: "POST", body: JSON.stringify(input),
    }),
  algorithmDay: (day: number, done: boolean) =>
    request<import("./types").AlgorithmsData>("/api/algorithms/days", {
      method: "POST", body: JSON.stringify({ day, done }),
    }),
  runAlgorithm: (practiceId: string, code: string, language: import("./lib/dsa-practice").PracticeLanguage = "cpp",
    cases: import("./types").AlgorithmCase[] = []) =>
    request<import("./types").AlgorithmRun>(`/api/algorithms/${practiceId}/run`, {
      method: "POST", body: JSON.stringify({ code, language, cases }),
    }),
  algorithmCases: (practiceId: string) =>
    request<import("./types").AlgorithmCases>(`/api/algorithms/${encodeURIComponent(practiceId)}/cases`),
  runCode: (code: string, language: import("./types").RunLanguage, stdin = "") =>
    request<import("./types").CodeRun>("/api/run", {
      method: "POST", body: JSON.stringify({ code, language, stdin }),
    }),
  gitSync: () => request<import("./types").GitSyncStatus>("/api/git-sync"),
  gitSyncNow: () => request<import("./types").GitSyncStatus>("/api/git-sync", { method: "POST" }),
  setGitSync: (enabled: boolean) =>
    request<import("./types").GitSyncStatus>("/api/git-sync", { method: "PUT", body: JSON.stringify({ enabled }) }),
  dashboard: () => request<import("./types").DashboardData>("/api/dashboard"),
  desktopAppearance: () => request<DesktopAppearance | null>("/api/desktop-appearance"),
  saveDesktopAppearance: (appearance: DesktopAppearance) =>
    request<DesktopAppearance>("/api/desktop-appearance", { method: "PUT", body: JSON.stringify(appearance) }),
  studySessions: () => request<import("./types").Session[]>("/api/study-sessions"),
  studyTimer: () => request<import("./types").StudyTimer>("/api/study-timer"),
  updateStudyTimer: (action: import("./types").StudyTimerAction, unitId: string, confirmed = false) =>
    request<import("./types").StudyTimer>("/api/study-timer", { method: "POST", body: JSON.stringify({ action, unitId, confirmed }) }),
  agentLevel: () => request<import("./types").AgentLevel>("/api/agent-level"),
  setAgentLevel: (level: string) =>
    request<import("./types").AgentLevel>("/api/agent-level", { method: "PUT", body: JSON.stringify({ level }) }),
  reviews: () => request<import("./types").Review[]>("/api/reviews"),
  finishReview: (id: number, confidence: number) =>
    request<import("./types").Review[]>(`/api/reviews/${id}/complete`, { method: "POST", body: JSON.stringify({ confidence }) }),
  unit: (unitId: string) => request<import("./types").UnitDetail>(`/api/units/${unitId}`),
  focus: (unitId: string) =>
    request<import("./types").UnitDetail>("/api/focus", {
      method: "POST",
      body: JSON.stringify({ unitId }),
    }),
  session: (input: Record<string, unknown>) =>
    request<import("./types").Session>("/api/study-sessions", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  deleteSession: (id: number) =>
    request<{ id: number }>(`/api/study-sessions/${id}`, { method: "DELETE" }),
  revealHint: (unitId: string, level: number) =>
    request<import("./types").UnitDetail>(`/api/units/${unitId}/hints/${level}`, {
      method: "POST",
    }),
  test: (unitId: string, exerciseId?: string) =>
    request<import("./types").TestResponse>(`/api/units/${unitId}/tests`, {
      method: "POST",
      body: JSON.stringify({ exerciseId }),
    }),
  exerciseSource: (unitId: string, exerciseId: string) =>
    request<import("./types").ExerciseSource>(missionCode(unitId, exerciseId)),
  saveExerciseSource: (unitId: string, exerciseId: string, edit: import("./types").ExerciseEdit) =>
    request<import("./types").ExerciseSource>(missionCode(unitId, exerciseId), {
      method: "PUT", body: JSON.stringify(edit),
    }),
  testExerciseSource: (unitId: string, exerciseId: string, edit: import("./types").ExerciseEdit) =>
    request<import("./types").CodeTestResponse>(`${missionCode(unitId, exerciseId)}/tests`, {
      method: "POST", body: JSON.stringify(edit),
    }),
  markMission: (unitId: string, exerciseId: string, done: boolean) =>
    request<import("./types").UnitDetail>(
      `/api/units/${unitId}/missions/${encodeURIComponent(exerciseId)}`,
      { method: "POST", body: JSON.stringify({ done }) },
    ),
  markAllMissions: (unitId: string) =>
    request<import("./types").UnitDetail>(`/api/units/${unitId}/missions`, {
      method: "POST",
    }),
  saveReflection: (unitId: string, reflection: string, confidence: number) =>
    request<import("./types").UnitDetail>(`/api/units/${unitId}/reflection`, {
      method: "POST",
      body: JSON.stringify({ reflection, confidence }),
    }),
  trail: () => request<import("./types").TrailData>("/api/trail"),
  theory: (itemId: string) =>
    request<import("./types").TheoryPage>(`/api/theory/${encodeURIComponent(itemId)}`),
  practice: (itemId: string) =>
    request<import("./types").Practice>(`/api/theory/${encodeURIComponent(itemId)}/practice`),
  savePractice: (itemId: string, content: string, revision: string) =>
    request<import("./types").PracticeFile>(`/api/theory/${encodeURIComponent(itemId)}/practice`, {
      method: "PUT", body: JSON.stringify({ content, revision }),
    }),
  testPractice: (itemId: string) =>
    request<import("./types").PracticeRun>(`/api/theory/${encodeURIComponent(itemId)}/practice/tests`, {
      method: "POST", body: "{}",
    }),
  saveTheoryNote: (itemId: string, note: { summary?: string; mindmap?: string }) =>
    request<import("./types").StudyNote>(`/api/theory/${encodeURIComponent(itemId)}/note`, {
      method: "PUT", body: JSON.stringify(note),
    }),
  books: () => request<{ available: boolean; books: import("./types").BookSummary[] }>("/api/books"),
  book: (slug: string) => request<import("./types").BookDetail>(`/api/books/${slug}`),
  bookChapter: (slug: string, chapter: number, lang: "en" | "pt" = "pt") =>
    request<import("./types").BookChapterData>(`/api/books/${slug}/chapters/${chapter}?lang=${lang}`),
  bookAsset: (slug: string, file: string) =>
    request<{ dataUrl: string }>(`/api/books/${slug}/assets/${encodeURIComponent(file)}`),
  chapterStatus: (slug: string, chapter: number, status: "lido" | "pulado" | null) =>
    request<{ status: string | null }>(`/api/books/${slug}/chapters/${chapter}/status`, {
      method: "PUT", body: JSON.stringify({ status }),
    }),
  saveDrawing: (slug: string, chapter: number, input: { lang: "en" | "pt"; zoom: number; strokes: import("./types").InkStroke[] }) =>
    request<{ saved: boolean }>(`/api/books/${slug}/chapters/${chapter}/drawing`, {
      method: "PUT", body: JSON.stringify(input),
    }),
  addHighlight: (slug: string, chapter: number, input: { quote: string; start: number; end: number; color: string; note?: string; lang?: "en" | "pt" }) =>
    request<import("./types").BookHighlight>(`/api/books/${slug}/chapters/${chapter}/highlights`, {
      method: "POST", body: JSON.stringify(input),
    }),
  updateHighlight: (id: number, input: { color?: string; note?: string; quote?: string }) =>
    request<import("./types").BookHighlight>(`/api/highlights/${id}`, { method: "PUT", body: JSON.stringify(input) }),
  deleteHighlight: (id: number) => request<{ deleted: boolean }>(`/api/highlights/${id}`, { method: "DELETE" }),
  readings: (id: string, track?: string) =>
    request<import("./types").Readings>(`/api/readings/${encodeURIComponent(id)}${track ? `?track=${track}` : ""}`),
  trailItem: (itemId: string, done: boolean) =>
    request<import("./types").TrailData>(
      `/api/trail/items/${encodeURIComponent(itemId)}`,
      { method: "POST", body: JSON.stringify({ done }) },
    ),
  trailNodeComplete: (nodeId: string) =>
    request<import("./types").TrailData>(
      `/api/trail/nodes/${encodeURIComponent(nodeId)}/complete`,
      { method: "POST" },
    ),
};
