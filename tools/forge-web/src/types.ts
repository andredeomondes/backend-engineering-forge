export type UnitSummary = {
  id: string;
  track: "javascript" | "java" | "sql" | "typescript" | "node" | "dsa";
  phase: number;
  number: number;
  title: string;
  exerciseCount: number;
  estimatedHours: number;
  status: string;
  attempts: number;
  testsPassed: number;
  testsFailed: number;
  activeExerciseId?: string;
  completedAt: string | null;
  /** "tests": testes passaram; "manual": marcada pelo estudante; null: não concluída. */
  evidence?: "tests" | "manual" | null;
};

export type Session = {
  id: number;
  date: string;
  minutes: number;
  durationSeconds?: number | null;
  summary: string;
  difficulty: string;
  nextStep: string;
  unitId: string;
};

export type DesktopAccent = "neutral" | "emerald" | "glacier" | "amethyst" | "amber";
export type DesktopAppearance = { accent: DesktopAccent; light: boolean };

export type StudyTimer = { unitId: string | null; startedAt: number | null; elapsedMs: number; lastSeenAt?: number; pausedByIdle?: boolean };
export type StudyTimerAction = "start" | "pause" | "finish" | "beat";
export type AgentLevel = { id: string; unlocks: string; next: string | null };
export type Review = {
  id: number;
  unitId: string;
  unitTitle: string;
  scheduledFor: string;
  completedAt: string | null;
  today: boolean;
  due: boolean;
};

export type DashboardData = {
  currentUnit: UnitSummary;
  stats: {
    minutes: number;
    hours: number;
    days: number;
    streak: number;
    completedUnits: number;
    totalUnits: number;
    retention: number | null;
    autonomy: number | null;
    weekMinutes?: number;
    dueReviews?: number;
    reviewBacklog?: number;
  };
  recentSessions: Session[];
  units: UnitSummary[];
  projects: Array<{
    id: string;
    title: string;
    unlockAfter: string | null;
    status: string;
    completed?: boolean;
    markdown: string;
  }>;
  phases: Array<{
    number: number;
    title: string;
    label: string;
    status: "completed" | "active" | "available";
  }>;
  polyglotTracks: Array<{
    id: "dotnet" | "go";
    title: string;
    modules: string;
    status: "available";
  }>;
};

export type MissionDetail = {
  objective: string;
  uses?: string;
  example?: { input: string; output: string };
  rules: string[];
  pitfalls: string[];
  aiPractice?: { mode: string; reason: string; prompt?: string; check: string };
};

export type Exercise = {
  index: number;
  id: string;
  name: string;
  group: string;
  summary: string;
  detail: MissionDetail | null;
};

export type MissionStatus = "todo" | "failing" | "passed" | "manual";

export type Mission = {
  index: number;
  id: string;
  name: string;
  group: string;
  status: MissionStatus;
};

export type UnitDetail = UnitSummary & {
  markdown: string;
  /** Workspace-relative path with "/" (for the copyable command). */
  testPath: string;
  /** False for units without per-mission tests (SQL). */
  missionTestable: boolean;
  exercises: Exercise[];
  missions: Mission[];
  progress: {
    status: string;
    attempts: number;
    testsPassed: number;
    testsFailed: number;
    lastTestSuccess: number;
    reflection: string;
    confidence: number | null;
    helpLevel: number;
  };
  hints: Array<{ level: number; title: string; content: string; revealed: boolean }>;
  gate: { tests: boolean; reflection: boolean; completed: boolean; badge: boolean };
};

export type TestResult = {
  success: boolean;
  passed: number;
  failed: number;
  total: number;
  durationMs: number;
  output: string;
};

export type TestResponse = { result: TestResult; unit: UnitDetail; noTests: boolean };
export type ExerciseEdit = { content: string; revision: string };
export type ExerciseSource = ExerciseEdit & {
  filename: string;
  context?: { before: string; after: string };
};
export type CodeTestResponse = TestResponse & { source: ExerciseSource };
export type AlgorithmRun = {
  compileError: string;
  anyAnswer?: boolean;
  cases: Array<{
    input: string; expected: string; actual: string; passed: boolean; error: string;
    origin?: string; stderr?: string; timeMs?: number;
  }>;
};

export type AlgorithmCase = { input: string; expected: string; origin?: string };

export type AlgorithmCases = {
  cases: AlgorithmCase[];
  anyAnswer: boolean;
  note: string;
  source: string;
  templates: { cpp?: string };
};

export type RunLanguage = "cpp" | "c" | "python" | "java" | "javascript" | "typescript";

export type CodeRun = {
  compileError: string;
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timeMs: number;
  timedOut: boolean;
};

export type TrailLevelId = `lv${number}`;

export type TrailItem = {
  id: string;
  label: string;
  kind: "unit" | "topic";
  done: boolean;
  unitId?: string;
  /** Aparece na trilha, mas não conta para o percentual da fase. */
  optional: boolean;
  /** DSA: sessões feitas nas etapas do item ("12/108 sessões"). */
  detail?: string;
  /** DSA: etapa da sessão atual. */
  current?: boolean;
  /** Item que é um projeto: abre /projetos/<slug>. */
  project?: string;
};

export type TrailNode = {
  id: string;
  kind: "phase" | "dsa";
  phase: number;
  level: TrailLevelId | null;
  title: string;
  shortTitle: string;
  who: string;
  becomes: string;
  percent: number;
  state: "done" | "current" | "todo";
  items: TrailItem[];
};

export type TrailData = {
  sheet: {
    className: "Backend Dev";
    level: { id: string; name: string };
    nextLevel: { id: string; name: string; firstPhase: number } | null;
    xpPercent: number;
    phasesDone: number;
    phasesTotal: number;
    unitsDone: number;
    unitsTotal: number;
    currentPhase: number;
    currentUnitId: string;
    remainingInPhase: number;
    java: { percent: number };
    dsa: {
      percent: number; sessionsDone?: number; sessionsTotal?: number;
      essentials?: DsaEssentials;
      currentDay?: number | null; stage?: string | null; practiceId?: string | null;
    };
  };
  levels: Array<{ id: TrailLevelId; name: string; phases: number[]; compact?: boolean; parallel?: boolean }>;
  nodes: TrailNode[];
};

export type DsaEssentials = { done: number; total: number; nextDay: number | null };

export type AlgorithmResult = "attempted" | "helped" | "autonomous";
export type AlgorithmsData = {
  practices: Array<{
    id: string; title: string; topic: string; statement: string;
    sampleInput?: string; sampleOutput?: string; guidance?: string;
    source?: string; url?: string; difficulty?: string; contract?: string;
    access?: string; verifiedOn?: string;
    result: AlgorithmResult | "new"; reviewOn: string | null;
  }>;
  attempts: Array<{
    requestId: string; practiceId: string; minutes: number; result: AlgorithmResult;
    difficulty: string; notes: string; reviewOn: string | null; createdAt: string;
  }>;
  currentId: string;
  today: string;
  calendar: Array<{
    day: number; stage: string; block: string; practiceId: string; concept: string; objective: string;
    lesson?: { title: string; url: string; exercises?: string };
  }>;
  completedDays: number[];
  currentDay: number | null;
  essentials: DsaEssentials & { patterns: Array<{ id: string; title: string; days: number[] }> };
  dueIds: string[];
};

export type StudyNote = { summary: string; mindmap: string; updatedAt: string | null };

export type TheoryPage = {
  itemId: string;
  nodeId: string;
  label: string;
  markdown: string | null;
  readingMinutes: number;
  note: StudyNote;
  practice: boolean;
  /** Modelo do quadro (Excalidraw) para itens de desenho. */
  board: string | null;
};

export type PracticeFile = { name: string; content: string; revision: string };
export type Practice = {
  statement: string;
  hints: string[];
  takeaway: string;
  folder: string;
  file: PracticeFile;
  support: Array<{ name: string; content: string }>;
  ready: boolean;
  install: string;
};
export type PracticeRun = {
  success: boolean;
  passed: number;
  failed: number;
  total: number;
  durationMs: number;
  executionError: boolean;
  output: string;
};

export type BookSummary = {
  slug: string;
  title: string;
  authors: string[];
  area: string;
  edition: string;
  pages: number;
  chapterCount: number;
  translatedChapters: number;
  read: number;
  skipped: number;
};

export type BookChapterRow = {
  number: number;
  title: string;
  pdfPages: [number, number];
  printedPages: string[];
  minutes: number;
  status: "lido" | "pulado" | null;
  highlights: number;
  translated: boolean;
};

export type BookDetail = BookSummary & { chapters: BookChapterRow[] };

export type HighlightColor = "amarelo" | "verde" | "azul" | "rosa";

export type BookHighlight = {
  id: number;
  quote: string;
  start: number;
  end: number;
  color: HighlightColor;
  note: string;
  createdAt: string;
  chapter?: number;
};

export type InkStroke = { c: string; w: number; p: number[] };

export type BookChapterData = {
  book: { slug: string; title: string };
  chapter: { number: number; title: string; pdfPages: [number, number]; printedPages: string[]; minutes: number };
  previous: { number: number; title: string } | null;
  next: { number: number; title: string } | null;
  status: "lido" | "pulado" | null;
  lang: "en" | "pt";
  translated: boolean;
  englishAvailable: boolean;
  drawing: { zoom: number; strokes: InkStroke[] } | null;
  markdown: string;
  highlights: BookHighlight[];
};

export type ReadingPointer = {
  chapter: number;
  chapterTitle: string;
  section: string | null;
  originalSection: string | null;
  page: number | null;
  printedPages: string[] | null;
  status: "lido" | "pulado" | null;
};

export type ReadingEntry = {
  topic: string;
  competency: string;
  application: string;
  priority: string;
  book: string;
  bookTitle: string;
  pointers: ReadingPointer[];
};

export type Readings = {
  module: string | null;
  available: boolean;
  entries: ReadingEntry[];
  books: { slug: string; title: string }[];
};

export type GitSyncStatus = {
  enabled: boolean;
  running: boolean;
  pending: boolean;
  pendingReasons: string[];
  delayMs: number;
  lastRunAt: string | null;
  lastCommit: string | null;
  lastResult: string | null;
  lastError: string | null;
};

export type SyncState = "starting" | "syncing" | "synced" | "pending" | "offline" | "conflict" | "error" | "disabled";

export interface SyncStatus {
  state: SyncState;
  message: string;
  lastSyncAt: string | null;
  /** Sobe quando dados de outro computador entram no banco local. */
  revision: number;
  enabled: boolean;
}
