import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

import { DATABASE_PATH, FORGE_DATA_DIR, LEGACY_STATE_PATH } from "./paths.js";
import { localDateString } from "./dates.js";

let database;

function initializeSchema(db) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS study_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      study_date TEXT NOT NULL,
      minutes INTEGER NOT NULL CHECK (minutes BETWEEN 1 AND 600),
      duration_seconds INTEGER,
      summary TEXT NOT NULL,
      difficulty TEXT NOT NULL DEFAULT '',
      next_step TEXT NOT NULL DEFAULT '',
      unit_id TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS unit_progress (
      unit_id TEXT PRIMARY KEY,
      status TEXT NOT NULL DEFAULT 'available',
      attempts INTEGER NOT NULL DEFAULT 0,
      tests_passed INTEGER NOT NULL DEFAULT 0,
      tests_failed INTEGER NOT NULL DEFAULT 0,
      last_test_success INTEGER NOT NULL DEFAULT 0,
      last_test_at TEXT,
      reflection TEXT NOT NULL DEFAULT '',
      confidence INTEGER CHECK (confidence BETWEEN 1 AND 5),
      help_level INTEGER NOT NULL DEFAULT 0 CHECK (help_level BETWEEN 0 AND 3),
      completed_at TEXT
    );

    CREATE TABLE IF NOT EXISTS test_runs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unit_id TEXT NOT NULL,
      passed INTEGER NOT NULL,
      failed INTEGER NOT NULL,
      success INTEGER NOT NULL,
      duration_ms INTEGER NOT NULL,
      output TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS hint_reveals (
      unit_id TEXT NOT NULL,
      level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 3),
      revealed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (unit_id, level)
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unit_id TEXT NOT NULL,
      cycle_days INTEGER NOT NULL,
      scheduled_for TEXT NOT NULL,
      completed_at TEXT,
      confidence INTEGER CHECK (confidence BETWEEN 1 AND 5),
      UNIQUE (unit_id, cycle_days)
    );

    CREATE TABLE IF NOT EXISTS project_progress (
      project_id TEXT PRIMARY KEY,
      status TEXT NOT NULL DEFAULT 'locked',
      started_at TEXT,
      completed_at TEXT,
      retrospective TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS exercise_progress (
      unit_id TEXT NOT NULL,
      exercise_id TEXT NOT NULL,
      last_result TEXT CHECK (last_result IN ('pass','fail')),
      last_run_at TEXT,
      manual_done INTEGER NOT NULL DEFAULT 0,
      manual_at TEXT,
      PRIMARY KEY (unit_id, exercise_id)
    );

    CREATE TABLE IF NOT EXISTS topic_checks (
      item_id TEXT PRIMARY KEY,
      checked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS algorithm_attempts (
      request_id TEXT PRIMARY KEY,
      practice_id TEXT NOT NULL,
      minutes INTEGER NOT NULL CHECK (minutes BETWEEN 1 AND 120),
      result TEXT NOT NULL CHECK (result IN ('attempted', 'helped', 'autonomous')),
      difficulty TEXT NOT NULL,
      notes TEXT NOT NULL,
      review_on TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS algorithm_calendar_progress (
      day INTEGER PRIMARY KEY CHECK (day BETWEEN 1 AND 60),
      completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS study_notes (
      item_id TEXT PRIMARY KEY,
      summary TEXT NOT NULL DEFAULT '',
      mindmap TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS book_progress (
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('lido', 'pulado')),
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (book, chapter)
    );
    CREATE TABLE IF NOT EXISTS book_highlights (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      quote TEXT NOT NULL,
      start_offset INTEGER NOT NULL,
      end_offset INTEGER NOT NULL,
      color TEXT NOT NULL DEFAULT 'amarelo',
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_book_highlights_chapter ON book_highlights (book, chapter);
    CREATE TABLE IF NOT EXISTS book_drawings (
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      lang TEXT NOT NULL DEFAULT 'en',
      zoom INTEGER NOT NULL,
      strokes TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (book, chapter, lang)
    );
  `);
  if (
    !db
      .prepare("PRAGMA table_info(study_sessions)")
      .all()
      .some(({ name }) => name === "duration_seconds")
  ) {
    db.exec("ALTER TABLE study_sessions ADD COLUMN duration_seconds INTEGER");
  }
  if (
    !db
      .prepare("PRAGMA table_info(book_highlights)")
      .all()
      .some(({ name }) => name === "lang")
  ) {
    db.exec("ALTER TABLE book_highlights ADD COLUMN lang TEXT NOT NULL DEFAULT 'en'");
  }
}

function unitIdFromLegacyFocus(focus) {
  const match = focus?.match(/Unidade\s+(\d+)/i);
  return match ? `js-${String(match[1]).padStart(2, "0")}` : "js-01";
}

function importLegacyState(db) {
  const imported = db
    .prepare("SELECT value FROM settings WHERE key = ?")
    .get("legacy_imported");
  if (imported) return;

  let state = { currentFocus: null, entries: [] };
  if (existsSync(LEGACY_STATE_PATH)) {
    try {
      state = JSON.parse(readFileSync(LEGACY_STATE_PATH, "utf8"));
    } catch {
      // A malformed legacy file must not prevent the new local app from starting.
    }
  }

  const insertSetting = db.prepare(
    "INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)",
  );
  insertSetting.run("current_unit", unitIdFromLegacyFocus(state.currentFocus));

  const insertSession = db.prepare(`
    INSERT INTO study_sessions (study_date, minutes, summary, unit_id)
    VALUES (?, ?, ?, ?)
  `);
  for (const entry of Array.isArray(state.entries) ? state.entries : []) {
    if (entry.date && entry.minutes && entry.summary) {
      insertSession.run(
        entry.date,
        entry.minutes,
        entry.summary,
        unitIdFromLegacyFocus(state.currentFocus),
      );
    }
  }
  insertSetting.run("legacy_imported", new Date().toISOString());
}

export function getDatabase() {
  if (database) return database;
  mkdirSync(FORGE_DATA_DIR, { recursive: true });
  database = new DatabaseSync(DATABASE_PATH, { timeout: 5_000 });
  initializeSchema(database);
  importLegacyState(database);
  return database;
}

export function getSetting(key, fallback = null) {
  const row = getDatabase().prepare("SELECT value FROM settings WHERE key = ?").get(key);
  return row?.value ?? fallback;
}

export function setSetting(key, value) {
  getDatabase()
    .prepare(
      "INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)",
    )
    .run(key, String(value));
}

const timerKey = "desktop_study_timer";
const emptyTimer = { unitId: null, startedAt: null, elapsedMs: 0 };

// Sem atividade por 15 min, a sessão pausa e conta só até o último sinal.
export const STUDY_IDLE_MS = 15 * 60 * 1000;
export const LONG_SESSION_MS = 3 * 60 * 60 * 1000;

/** Fecha a contagem no último sinal de atividade quando ele ficou velho demais. */
export function settleStudyTimer(timer, now = Date.now(), idleMs = STUDY_IDLE_MS) {
  if (timer.startedAt === null) return timer;
  const lastSeen = Math.max(timer.startedAt, timer.lastSeenAt ?? timer.startedAt);
  if (now - lastSeen <= idleMs) return timer;
  return {
    unitId: timer.unitId,
    startedAt: null,
    elapsedMs: timer.elapsedMs + (lastSeen - timer.startedAt),
    pausedByIdle: true,
  };
}

function storedStudyTimer() {
  return JSON.parse(getSetting(timerKey, JSON.stringify(emptyTimer)));
}

export function readStudyTimer(now = Date.now()) {
  return settleStudyTimer(storedStudyTimer(), now);
}

/** Ao abrir o app: uma contagem que ficou ligada vira pausa no último sinal de atividade. */
export function pauseStudyTimerOnStartup(now = Date.now()) {
  const timer = storedStudyTimer();
  if (timer.startedAt === null) return timer;
  const settled = settleStudyTimer(timer, now, -1);
  setSetting(timerKey, JSON.stringify(settled));
  return settled;
}

export function updateStudyTimer(action, unitId, now = Date.now(), { confirmed = false } = {}) {
  if (!["start", "pause", "finish", "beat"].includes(action))
    throw new Error("Ação de estudo inválida.");
  const db = getDatabase();
  db.exec("BEGIN IMMEDIATE");
  try {
    const timer = { ...readStudyTimer(now) };
    if (action === "start") {
      if (timer.startedAt === null) timer.startedAt = now;
      timer.lastSeenAt = now;
      timer.unitId ??= unitId;
      delete timer.pausedByIdle;
    } else if (action === "beat") {
      if (timer.startedAt !== null) timer.lastSeenAt = now;
    } else {
      if (timer.startedAt !== null) timer.elapsedMs += Math.max(0, now - timer.startedAt);
      timer.startedAt = null;
      delete timer.lastSeenAt;
    }
    const seconds = Math.floor(timer.elapsedMs / 1000);
    if (action === "finish" && timer.elapsedMs > LONG_SESSION_MS && !confirmed) {
      throw new Error("Sessão com mais de 3 horas: confirme a duração antes de salvar.");
    }
    if (action === "finish" && seconds > 0) {
      db.prepare(
        `INSERT INTO study_sessions (study_date, minutes, duration_seconds, summary, unit_id)
                  VALUES (?, ?, ?, ?, ?)`,
      ).run(
        localDateString(new Date(now)),
        Math.max(1, Math.min(600, Math.round(seconds / 60))),
        seconds,
        "Sessão de estudo no ForgeOS",
        timer.unitId,
      );
    }
    const next = action === "finish" ? emptyTimer : timer;
    setSetting(timerKey, JSON.stringify(next));
    db.exec("COMMIT");
    return next;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

/** Minutos estudados de segunda a domingo da semana de `date`. */
export function weekStudyMinutes(date = localDateString()) {
  const monday = new Date(`${date}T12:00:00`);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  return getDatabase()
    .prepare("SELECT COALESCE(SUM(minutes), 0) AS minutes FROM study_sessions WHERE study_date BETWEEN ? AND ?")
    .get(localDateString(monday), localDateString(sunday)).minutes;
}

export function createStudySession({
  date,
  minutes,
  summary,
  difficulty = "",
  nextStep = "",
  unitId,
}) {
  const parsedMinutes = Number(minutes);
  if (!Number.isInteger(parsedMinutes) || parsedMinutes < 1 || parsedMinutes > 600) {
    throw new Error("Informe uma duração entre 1 e 600 minutos.");
  }
  if (!summary?.trim()) throw new Error("O resumo da sessão não pode ficar vazio.");

  const result = getDatabase()
    .prepare(
      `
      INSERT INTO study_sessions
        (study_date, minutes, summary, difficulty, next_step, unit_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `,
    )
    .run(
      date || localDateString(),
      parsedMinutes,
      summary.trim(),
      difficulty.trim(),
      nextStep.trim(),
      unitId || getSetting("current_unit", "js-01"),
    );
  return Number(result.lastInsertRowid);
}

export function listStudySessions(limit = 8) {
  return getDatabase()
    .prepare(
      `
      SELECT id, study_date AS date, minutes, duration_seconds AS durationSeconds, summary, difficulty,
             next_step AS nextStep, unit_id AS unitId, created_at AS createdAt
      FROM study_sessions
      ORDER BY study_date DESC, id DESC
      LIMIT ?
    `,
    )
    .all(limit);
}

export function listAllStudySessions() {
  return getDatabase()
    .prepare(
      `
      SELECT id, study_date AS date, minutes, duration_seconds AS durationSeconds, summary, difficulty,
             next_step AS nextStep, unit_id AS unitId, created_at AS createdAt
      FROM study_sessions ORDER BY study_date, id
    `,
    )
    .all();
}

export function deleteStudySession(id) {
  const result = getDatabase()
    .prepare("DELETE FROM study_sessions WHERE id = ?")
    .run(Number(id));
  if (result.changes === 0) throw new Error("Sessão não encontrada.");
}

export function ensureUnitProgress(unitId) {
  getDatabase()
    .prepare("INSERT OR IGNORE INTO unit_progress (unit_id) VALUES (?)")
    .run(unitId);
}

export function getUnitProgress(unitId) {
  ensureUnitProgress(unitId);
  return getDatabase()
    .prepare(
      `
      SELECT unit_id AS unitId, status, attempts, tests_passed AS testsPassed,
             tests_failed AS testsFailed, last_test_success AS lastTestSuccess,
             last_test_at AS lastTestAt, reflection, confidence,
             help_level AS helpLevel, completed_at AS completedAt
      FROM unit_progress WHERE unit_id = ?
    `,
    )
    .get(unitId);
}

export function listUnitProgress() {
  return getDatabase()
    .prepare(
      `
      SELECT unit_id AS unitId, status, attempts, tests_passed AS testsPassed,
             tests_failed AS testsFailed, last_test_success AS lastTestSuccess,
             last_test_at AS lastTestAt, reflection, confidence,
             help_level AS helpLevel, completed_at AS completedAt
      FROM unit_progress ORDER BY unit_id
    `,
    )
    .all();
}

export function recordTestRun(unitId, result) {
  const db = getDatabase();
  ensureUnitProgress(unitId);
  db.prepare(
    `
    INSERT INTO test_runs (unit_id, passed, failed, success, duration_ms, output)
    VALUES (?, ?, ?, ?, ?, ?)
  `,
  ).run(
    unitId,
    result.passed,
    result.failed,
    result.success ? 1 : 0,
    result.durationMs,
    result.output,
  );
  db.prepare(
    `
    UPDATE unit_progress
       SET attempts = attempts + 1,
           tests_passed = ?, tests_failed = ?, last_test_success = ?,
           last_test_at = CURRENT_TIMESTAMP
     WHERE unit_id = ?
  `,
  ).run(result.passed, result.failed, result.success ? 1 : 0, unitId);
}

export function revealHint(unitId, level) {
  ensureUnitProgress(unitId);
  const db = getDatabase();
  db.prepare("INSERT OR IGNORE INTO hint_reveals (unit_id, level) VALUES (?, ?)").run(
    unitId,
    level,
  );
  db.prepare(
    "UPDATE unit_progress SET help_level = MAX(help_level, ?) WHERE unit_id = ?",
  ).run(level, unitId);
}

export function listRevealedHints(unitId) {
  return getDatabase()
    .prepare(
      "SELECT level, revealed_at AS revealedAt FROM hint_reveals WHERE unit_id = ? ORDER BY level",
    )
    .all(unitId);
}

export function listAllHintReveals() {
  return getDatabase()
    .prepare(
      "SELECT unit_id AS unitId, level, revealed_at AS revealedAt FROM hint_reveals ORDER BY unit_id, level",
    )
    .all();
}

export function saveReflection(unitId, reflection, confidence) {
  ensureUnitProgress(unitId);
  getDatabase()
    .prepare("UPDATE unit_progress SET reflection = ?, confidence = ? WHERE unit_id = ?")
    .run(reflection.trim(), Number(confidence), unitId);
}

export function markUnitCompleted(unitId, completedDate = localDateString()) {
  const db = getDatabase();
  db.prepare(
    `
    UPDATE unit_progress
       SET status = 'completed', completed_at = COALESCE(completed_at, CURRENT_TIMESTAMP)
     WHERE unit_id = ?
  `,
  ).run(unitId);
  const insertReview = db.prepare(`
    INSERT OR IGNORE INTO reviews (unit_id, cycle_days, scheduled_for)
    VALUES (?, ?, ?)
  `);
  for (const cycle of [2, 7, 30]) {
    const scheduled = new Date(`${completedDate}T12:00:00`);
    scheduled.setDate(scheduled.getDate() + cycle);
    insertReview.run(unitId, cycle, localDateString(scheduled));
  }
}

export function listDueReviews(date = localDateString()) {
  return getDatabase()
    .prepare(
      `
      SELECT id, unit_id AS unitId, cycle_days AS cycleDays,
             scheduled_for AS scheduledFor, completed_at AS completedAt, confidence
      FROM reviews
      WHERE completed_at IS NULL AND scheduled_for <= ?
      ORDER BY scheduled_for, id
    `,
    )
    .all(date);
}

export function listReviews() {
  return getDatabase()
    .prepare(
      `
      SELECT id, unit_id AS unitId, cycle_days AS cycleDays,
             scheduled_for AS scheduledFor, completed_at AS completedAt, confidence
      FROM reviews ORDER BY scheduled_for, id
    `,
    )
    .all();
}

export function completeReview(reviewId, confidence) {
  const value = Number(confidence);
  if (!Number.isInteger(value) || value < 1 || value > 5) {
    throw new Error("A confiança da revisão deve ficar entre 1 e 5.");
  }
  getDatabase()
    .prepare(
      "UPDATE reviews SET completed_at = CURRENT_TIMESTAMP, confidence = ? WHERE id = ?",
    )
    .run(value, reviewId);
}

export function getStudyStats() {
  const db = getDatabase();
  const totals = db
    .prepare(
      "SELECT COALESCE(SUM(minutes), 0) AS minutes, COUNT(DISTINCT study_date) AS days FROM study_sessions",
    )
    .get();
  const dates = db
    .prepare(
      "SELECT DISTINCT study_date AS date FROM study_sessions ORDER BY study_date DESC",
    )
    .all()
    .map((row) => row.date);
  const review = db
    .prepare(
      "SELECT AVG(confidence) AS average FROM reviews WHERE completed_at IS NOT NULL",
    )
    .get();
  return {
    minutes: totals.minutes,
    days: totals.days,
    dates,
    reviewAverage: review.average,
  };
}

// keepTestRuns: a sincronização entre computadores não transporta o histórico
// bruto de execuções, então ele fica como está neste banco.
export function restoreData(data, { keepTestRuns = false } = {}) {
  if (!data || !Array.isArray(data.sessions) || !Array.isArray(data.progress)) {
    throw new Error("Backup inválido: sessões ou progresso ausentes.");
  }

  const db = getDatabase();
  db.exec("BEGIN IMMEDIATE");
  try {
    if (!keepTestRuns) db.exec("DELETE FROM test_runs");
    db.exec(`
      DELETE FROM hint_reveals;
      DELETE FROM reviews;
      DELETE FROM unit_progress;
      DELETE FROM study_sessions;
    `);

    const insertSession = db.prepare(`
      INSERT INTO study_sessions
        (id, study_date, minutes, duration_seconds, summary, difficulty, next_step, unit_id, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, COALESCE(?, CURRENT_TIMESTAMP))
    `);
    for (const session of data.sessions) {
      insertSession.run(
        session.id,
        session.date,
        session.minutes,
        session.durationSeconds ?? null,
        session.summary,
        session.difficulty || "",
        session.nextStep || "",
        session.unitId || null,
        session.createdAt || null,
      );
    }

    const insertProgress = db.prepare(`
      INSERT INTO unit_progress
        (unit_id, status, attempts, tests_passed, tests_failed, last_test_success,
         last_test_at, reflection, confidence, help_level, completed_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const progress of data.progress) {
      insertProgress.run(
        progress.unitId,
        progress.status || "available",
        progress.attempts || 0,
        progress.testsPassed || 0,
        progress.testsFailed || 0,
        progress.lastTestSuccess ? 1 : 0,
        progress.lastTestAt || null,
        progress.reflection || "",
        progress.confidence || null,
        progress.helpLevel || 0,
        progress.completedAt || null,
      );
    }

    const insertHint = db.prepare(
      "INSERT INTO hint_reveals (unit_id, level, revealed_at) VALUES (?, ?, COALESCE(?, CURRENT_TIMESTAMP))",
    );
    for (const hint of Array.isArray(data.hints) ? data.hints : []) {
      insertHint.run(hint.unitId, hint.level, hint.revealedAt || null);
    }

    const insertReview = db.prepare(`
      INSERT INTO reviews
        (id, unit_id, cycle_days, scheduled_for, completed_at, confidence)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const review of Array.isArray(data.reviews) ? data.reviews : []) {
      insertReview.run(
        review.id,
        review.unitId,
        review.cycleDays,
        review.scheduledFor,
        review.completedAt || null,
        review.confidence || null,
      );
    }
    // Backups novos trazem missões e tópicos: substituem as tabelas. Backups
    // antigos não trazem: as tabelas ficam como estão e a migração correspondente
    // roda de novo contra os dados restaurados (no próximo runMigrations).
    if (Array.isArray(data.exerciseProgress)) {
      db.exec("DELETE FROM exercise_progress");
      const insertExercise = db.prepare(`
        INSERT INTO exercise_progress
          (unit_id, exercise_id, last_result, last_run_at, manual_done, manual_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `);
      for (const row of data.exerciseProgress) {
        insertExercise.run(
          row.unitId,
          row.exerciseId,
          ["pass", "fail"].includes(row.lastResult) ? row.lastResult : null,
          row.lastRunAt || null,
          row.manualDone ? 1 : 0,
          row.manualAt || null,
        );
      }
    } else {
      db.prepare("DELETE FROM settings WHERE key = ?").run("migration_trail_v1");
    }

    if (Array.isArray(data.topicChecks)) {
      db.exec("DELETE FROM topic_checks");
      const insertCheck = db.prepare(
        "INSERT OR IGNORE INTO topic_checks (item_id, checked_at) VALUES (?, COALESCE(?, CURRENT_TIMESTAMP))",
      );
      for (const check of data.topicChecks)
        insertCheck.run(check.itemId, check.checkedAt || null);
    } else {
      db.prepare("DELETE FROM settings WHERE key = ?").run("migration_trail_phase0_v1");
    }

    if (Array.isArray(data.studyNotes)) {
      db.exec("DELETE FROM study_notes");
      const insertNote = db.prepare(
        "INSERT OR IGNORE INTO study_notes (item_id, summary, mindmap, updated_at) VALUES (?, ?, ?, COALESCE(?, CURRENT_TIMESTAMP))",
      );
      for (const note of data.studyNotes) {
        if (STUDY_NOTE_ID.test(note.itemId)) {
          insertNote.run(
            note.itemId,
            String(note.summary ?? ""),
            String(note.mindmap ?? ""),
            note.updatedAt || null,
          );
        }
      }
    }

    if (Array.isArray(data.bookProgress)) {
      db.exec("DELETE FROM book_progress");
      const insertProgress = db.prepare(
        "INSERT OR IGNORE INTO book_progress (book, chapter, status, updated_at) VALUES (?, ?, ?, COALESCE(?, CURRENT_TIMESTAMP))",
      );
      for (const row of data.bookProgress) {
        if (/^[a-z0-9-]{1,64}$/.test(row.book) && Number.isInteger(row.chapter) && ["lido", "pulado"].includes(row.status)) {
          insertProgress.run(row.book, row.chapter, row.status, row.updatedAt || null);
        }
      }
    }
    if (Array.isArray(data.bookHighlights)) {
      db.exec("DELETE FROM book_highlights");
      const insertHighlight = db.prepare(
        "INSERT INTO book_highlights (book, chapter, quote, start_offset, end_offset, color, note, created_at, lang) VALUES (?, ?, ?, ?, ?, ?, ?, COALESCE(?, CURRENT_TIMESTAMP), ?)",
      );
      for (const row of data.bookHighlights) {
        if (/^[a-z0-9-]{1,64}$/.test(row.book) && Number.isInteger(row.chapter) && typeof row.quote === "string") {
          insertHighlight.run(row.book, row.chapter, row.quote.slice(0, 5000), Number(row.start) || 0, Number(row.end) || 0,
            String(row.color || "amarelo"), String(row.note ?? "").slice(0, 5000), row.createdAt || null, row.lang === "pt" ? "pt" : "en");
        }
      }
    }

    if (Array.isArray(data.bookDrawings)) {
      db.exec("DELETE FROM book_drawings");
      const insertDrawing = db.prepare(
        "INSERT OR REPLACE INTO book_drawings (book, chapter, lang, zoom, strokes) VALUES (?, ?, ?, ?, ?)",
      );
      for (const row of data.bookDrawings) {
        if (/^[a-z0-9-]{1,64}$/.test(row.book) && Number.isInteger(row.chapter) && typeof row.strokes === "string") {
          insertDrawing.run(row.book, row.chapter, row.lang === "pt" ? "pt" : "en", Number(row.zoom) || 100, row.strokes.slice(0, 1_500_000));
        }
      }
    }

    setSetting("current_unit", data.currentUnit || "js-01");
    if (Array.isArray(data.algorithmAttempts)) {
      db.exec("DELETE FROM algorithm_attempts");
      const insert = db.prepare(`INSERT INTO algorithm_attempts
        (request_id, practice_id, minutes, result, difficulty, notes, review_on, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
      // Export lists newest first. Insert oldest first to preserve ordering
      // between attempts sharing the same timestamp.
      for (const row of [...data.algorithmAttempts].reverse()) {
        insert.run(
          row.requestId,
          row.practiceId,
          row.minutes,
          row.result,
          row.difficulty,
          row.notes,
          row.reviewOn ?? null,
          row.createdAt,
        );
      }
    }
    if (Array.isArray(data.algorithmDays)) {
      db.exec("DELETE FROM algorithm_calendar_progress");
      const insertDay = db.prepare(
        "INSERT INTO algorithm_calendar_progress (day, completed_at) VALUES (?, ?)",
      );
      for (const row of data.algorithmDays) insertDay.run(row.day, row.completedAt);
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function upsertExerciseResult(unitId, exerciseId, pass) {
  getDatabase()
    .prepare(
      `INSERT INTO exercise_progress (unit_id, exercise_id, last_result, last_run_at)
       VALUES (?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(unit_id, exercise_id) DO UPDATE SET
         last_result = excluded.last_result,
         last_run_at = excluded.last_run_at`,
    )
    .run(unitId, exerciseId, pass ? "pass" : "fail");
}

export function setExerciseManual(unitId, exerciseId, done) {
  getDatabase()
    .prepare(
      `INSERT INTO exercise_progress (unit_id, exercise_id, manual_done, manual_at)
       VALUES (?, ?, ?, CASE WHEN ? = 1 THEN CURRENT_TIMESTAMP END)
       ON CONFLICT(unit_id, exercise_id) DO UPDATE SET
         manual_done = excluded.manual_done,
         manual_at = excluded.manual_at`,
    )
    .run(unitId, exerciseId, done ? 1 : 0, done ? 1 : 0);
}

export function listExerciseProgress(unitId) {
  const rows = getDatabase()
    .prepare(
      `SELECT unit_id AS unitId, exercise_id AS exerciseId, last_result AS lastResult,
              last_run_at AS lastRunAt, manual_done AS manualDone, manual_at AS manualAt
       FROM exercise_progress
       ${unitId ? "WHERE unit_id = ?" : ""}
       ORDER BY unit_id, exercise_id`,
    )
    .all(...(unitId ? [unitId] : []));
  return rows.map((row) => ({ ...row, manualDone: row.manualDone === 1 }));
}

export function setTopicCheck(itemId, done) {
  const db = getDatabase();
  if (done) {
    db.prepare("INSERT OR IGNORE INTO topic_checks (item_id) VALUES (?)").run(itemId);
  } else {
    db.prepare("DELETE FROM topic_checks WHERE item_id = ?").run(itemId);
  }
}

export const STUDY_NOTE_ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const MAX_SUMMARY = 20_000;
const MAX_MINDMAP = 2_000_000;

export function getStudyNote(itemId) {
  const row = getDatabase()
    .prepare(
      "SELECT summary, mindmap, updated_at AS updatedAt FROM study_notes WHERE item_id = ?",
    )
    .get(itemId);
  return row || { summary: "", mindmap: "", updatedAt: null };
}

/** Resumo (texto) e mapa mental (JSON do Excalidraw) por item da trilha. Campos ausentes mantêm o valor salvo. */
export function saveStudyNote(itemId, { summary, mindmap }) {
  if (!STUDY_NOTE_ID.test(itemId)) throw new Error("Item inválido.");
  if (
    summary !== undefined &&
    (typeof summary !== "string" || summary.length > MAX_SUMMARY)
  ) {
    throw new Error("Resumo inválido ou grande demais.");
  }
  if (mindmap !== undefined) {
    if (typeof mindmap !== "string" || mindmap.length > MAX_MINDMAP)
      throw new Error("Mapa mental grande demais.");
    if (mindmap) JSON.parse(mindmap);
  }
  const current = getStudyNote(itemId);
  getDatabase()
    .prepare(
      `INSERT INTO study_notes (item_id, summary, mindmap, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(item_id) DO UPDATE SET summary = excluded.summary, mindmap = excluded.mindmap, updated_at = CURRENT_TIMESTAMP`,
    )
    .run(itemId, summary ?? current.summary, mindmap ?? current.mindmap);
  return getStudyNote(itemId);
}

export function listStudyNotes() {
  return getDatabase()
    .prepare(
      "SELECT item_id AS itemId, summary, mindmap, updated_at AS updatedAt FROM study_notes ORDER BY item_id",
    )
    .all();
}

export function listTopicChecks() {
  return getDatabase()
    .prepare(
      "SELECT item_id AS itemId, checked_at AS checkedAt FROM topic_checks ORDER BY item_id",
    )
    .all();
}

// Rodada de uma missão isolada: guarda o histórico em test_runs, mas não mexe
// no resultado da suíte nem nas tentativas da unidade (unit_progress).
export function recordMissionRun(unitId, result) {
  getDatabase()
    .prepare(
      `
    INSERT INTO test_runs (unit_id, passed, failed, success, duration_ms, output)
    VALUES (?, ?, ?, ?, ?, ?)
  `,
    )
    .run(
      unitId,
      result.passed,
      result.failed,
      result.success ? 1 : 0,
      result.durationMs,
      result.output,
    );
}
