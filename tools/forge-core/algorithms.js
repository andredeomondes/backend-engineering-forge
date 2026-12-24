import { getDatabase } from "./database.js";
import { addDays, localDateString } from "./dates.js";
import { algorithmCalendar, onlineAlgorithmPractices, roadmapPractices } from "./algorithm-calendar.js";
import { essentialPatterns, essentialProgress } from "./algorithm-essentials.js";
import companions from "./algorithm-companions.json" with { type: "json" };

export const algorithmPractices = [
  {
    id: "algo-01",
    title: "Entrada e saída: total de duas parcelas",
    topic: "Entrada e saída",
    statement:
      "Leia dois inteiros não negativos, separados por espaço ou quebra de linha, e imprima a soma em uma única linha. Cada valor está entre 0 e 1.000.000.",
    sampleInput: "12 8",
    sampleOutput: "20",
    guidance:
      "Leia os valores da entrada padrão e escreva na saída. Antes de codificar, faça a conta com papel e lápis. Confira dois zeros e o maior valor permitido.",
  },
  {
    id: "algo-02",
    title: "Condicionais: limite de atendimento",
    topic: "Condicionais",
    statement:
      "Leia dois inteiros: pessoas na fila (0 a 1.000) e capacidade disponível (0 a 1.000). Imprima CABE se todas as pessoas couberem, ou ESPERA em caso contrário. Uma fila vazia cabe.",
    sampleInput: "4 4",
    sampleOutput: "CABE",
    guidance:
      "Descreva a condição em português antes de codificar. Verifique fila menor, igual e maior que a capacidade. Compare resultado esperado e observado.",
  },
  {
    id: "algo-03",
    title: "Laços: contagem de dias positivos",
    topic: "Laços",
    statement:
      "Leia N (1 a 100), seguido por N inteiros entre -1.000 e 1.000. Imprima quantos desses valores são estritamente maiores que zero.",
    sampleInput: "5\n3 0 -2 8 1",
    sampleOutput: "3",
    guidance:
      "Acompanhe no papel quantos valores foram lidos e quantos foram aceitos. Teste um valor, nenhum positivo e todos positivos.",
  },
  ...onlineAlgorithmPractices,
  ...roadmapPractices,
  ...companions.map(({ id, title, topic, statement, sampleInput, sampleOutput }) =>
    ({ id, title, topic, statement, sampleInput, sampleOutput })),
];

export function listAlgorithmDays() {
  return getDatabase()
    .prepare(
      "SELECT day, completed_at AS completedAt FROM algorithm_calendar_progress ORDER BY day",
    )
    .all();
}

export function listAlgorithmAttempts() {
  return getDatabase()
    .prepare(
      `SELECT request_id AS requestId, practice_id AS practiceId,
    minutes, result, difficulty, notes, review_on AS reviewOn, created_at AS createdAt
    FROM algorithm_attempts ORDER BY created_at DESC, rowid DESC`,
    )
    .all();
}

export function getAlgorithms() {
  const attempts = listAlgorithmAttempts();
  const practices = algorithmPractices.map((practice) => {
    const latest = attempts.find((row) => row.practiceId === practice.id);
    return {
      ...practice,
      result: latest?.result ?? "new",
      reviewOn: latest?.reviewOn ?? null,
    };
  });
  const today = localDateString();
  const due = practices.filter(
    (practice) => practice.reviewOn && practice.reviewOn <= today,
  );
  const completedDays = listAlgorithmDays().map((entry) => entry.day);
  const currentDay =
    algorithmCalendar.find((entry) => !completedDays.includes(entry.day))?.day ?? null;
  const current = currentDay
    ? algorithmCalendar[currentDay - 1].practiceId
    : practices[0].id;
  return {
    practices,
    attempts,
    currentId: current,
    today,
    calendar: algorithmCalendar,
    completedDays,
    currentDay,
    essentials: { patterns: essentialPatterns, ...essentialProgress(completedDays) },
    dueIds: due.map((practice) => practice.id),
  };
}

export function markAlgorithmDay(input) {
  if (
    !input ||
    !Number.isInteger(input.day) ||
    !algorithmCalendar.some((entry) => entry.day === input.day) ||
    typeof input.done !== "boolean"
  )
    throw new Error("Sessão de algoritmos inválida.");
  const db = getDatabase();
  if (input.done) {
    db.prepare("INSERT OR IGNORE INTO algorithm_calendar_progress (day) VALUES (?)").run(
      input.day,
    );
  } else {
    db.prepare("DELETE FROM algorithm_calendar_progress WHERE day = ?").run(input.day);
  }
  return getAlgorithms();
}

export function recordAlgorithmAttempt(input) {
  if (!input || !algorithmPractices.some((practice) => practice.id === input.practiceId))
    throw new Error("Prática desconhecida.");
  if (
    typeof input.requestId !== "string" ||
    !/^[a-zA-Z0-9-]{8,80}$/.test(input.requestId)
  )
    throw new Error("Identificador de tentativa inválido.");
  if (!Number.isInteger(input.minutes) || input.minutes < 1 || input.minutes > 120)
    throw new Error("Registre de 1 a 120 minutos.");
  if (!["attempted", "helped", "autonomous"].includes(input.result))
    throw new Error("Escolha o resultado da tentativa.");
  for (const field of ["difficulty", "notes"]) {
    if (
      typeof input[field] !== "string" ||
      !input[field].trim() ||
      input[field].length > 3000
    )
      throw new Error("Descreva a dificuldade e o que tentou, com até 3.000 caracteres.");
  }
  if (![0, 1, 2, 7, 14].includes(input.reviewDays))
    throw new Error("Intervalo de revisão inválido.");
  const reviewOn = input.reviewDays ? addDays(localDateString(), input.reviewDays) : null;
  const db = getDatabase();
  const previous = db
    .prepare("SELECT * FROM algorithm_attempts WHERE request_id = ?")
    .get(input.requestId);
  if (
    previous &&
    (previous.practice_id !== input.practiceId ||
      previous.minutes !== input.minutes ||
      previous.result !== input.result ||
      previous.notes !== input.notes.trim() ||
      previous.difficulty !== input.difficulty.trim())
  )
    throw new Error(
      "Esta tentativa já foi salva com outros dados. Reabra o painel para registrar outra.",
    );
  db.prepare(
    `INSERT OR IGNORE INTO algorithm_attempts
    (request_id, practice_id, minutes, result, difficulty, notes, review_on)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    input.requestId,
    input.practiceId,
    input.minutes,
    input.result,
    input.difficulty.trim(),
    input.notes.trim(),
    reviewOn,
  );
  return getAlgorithms();
}
