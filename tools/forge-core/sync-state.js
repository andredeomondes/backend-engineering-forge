// Estado sincronizável do Forge: o que sai do banco local e do localStorage vai
// para progress/forge-state.json (versionado), e volta mesclado de outro computador.
//
// O arquivo não guarda IDs locais (autoincremento colide entre máquinas) nem o
// texto citado dos livros (a biblioteca é privada e o repositório é público).

export const STATE_FORMAT = "forge-state";
export const STATE_VERSION = 1;

const stamp = (...fields) => (record) =>
  fields.map((field) => record[field]).filter(Boolean).sort().at(-1) ?? "";

/** Coleções do backup: chave natural, campos locais removidos e campo de data para desempate. */
export const COLLECTIONS = {
  sessions: {
    key: (r) => [r.createdAt, r.date, r.summary].join("|"),
    omit: ["id"],
    time: stamp("createdAt"),
  },
  progress: { key: (r) => r.unitId, time: stamp("completedAt", "lastTestAt") },
  hints: { key: (r) => `${r.unitId}|${r.level}`, time: stamp("revealedAt") },
  reviews: {
    key: (r) => `${r.unitId}|${r.cycleDays}`,
    omit: ["id"],
    time: stamp("completedAt", "scheduledFor"),
  },
  exerciseProgress: {
    key: (r) => `${r.unitId}|${r.exerciseId}`,
    time: stamp("lastRunAt", "manualAt"),
  },
  topicChecks: { key: (r) => r.itemId, time: stamp("checkedAt") },
  studyNotes: { key: (r) => r.itemId, time: stamp("updatedAt") },
  bookProgress: { key: (r) => `${r.book}|${r.chapter}`, time: stamp("updatedAt") },
  bookDrawings: { key: (r) => `${r.book}|${r.chapter}|${r.lang}`, time: () => "" },
  bookHighlights: {
    key: (r) => [r.book, r.chapter, r.lang, r.start, r.end, r.createdAt].join("|"),
    omit: ["id", "quote"],
    time: stamp("createdAt"),
  },
  algorithmAttempts: { key: (r) => r.requestId, time: stamp("createdAt") },
  algorithmDays: { key: (r) => String(r.day), time: stamp("completedAt") },
};

/** Chaves do localStorage que descrevem o aparelho, não o estudo: ficam fora da sincronização. */
export const DEVICE_LOCAL_KEYS = [
  /^forge-boot-day/,
  /^forge-pomodoro/,
  /^forge-sound-/,
  /^forge\.books\.zoom$/,
  /^forge-sync-/,
];

export function isSyncedClientKey(key) {
  return key.startsWith("forge") && !DEVICE_LOCAL_KEYS.some((pattern) => pattern.test(key));
}

function stable(value) {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .filter((key) => value[key] !== undefined)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${stable(value[key])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value ?? null);
}

const same = (a, b) => (a === undefined || b === undefined ? a === b : stable(a) === stable(b));

function clean(record, omit = []) {
  const copy = {};
  for (const key of Object.keys(record).sort()) {
    if (!omit.includes(key) && record[key] !== undefined) copy[key] = record[key];
  }
  return copy;
}

function sortRecords(name, records) {
  const { key } = COLLECTIONS[name];
  return [...records].sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
}

function filteredClientState(values = {}) {
  const result = {};
  for (const key of Object.keys(values).sort()) {
    if (isSyncedClientKey(key) && typeof values[key] === "string") result[key] = values[key];
  }
  return result;
}

/** Monta o estado sincronizável a partir de exportData() e do localStorage guardado no servidor. */
export function buildState(exported, clientState = {}) {
  const data = {};
  for (const [name, spec] of Object.entries(COLLECTIONS)) {
    const rows = Array.isArray(exported[name]) ? exported[name] : [];
    data[name] = sortRecords(name, rows.map((row) => clean(row, spec.omit)));
  }
  return {
    format: STATE_FORMAT,
    version: STATE_VERSION,
    currentUnit: exported.currentUnit ?? null,
    data,
    clientState: filteredClientState(clientState),
  };
}

export function emptyState() {
  return buildState({ currentUnit: null });
}

/** Lê o arquivo de estado; null quando não existe. Formato desconhecido é erro, para nunca sobrescrever dados. */
export function parseState(text) {
  if (text === null || text === undefined || text.trim() === "") return null;
  const parsed = JSON.parse(text);
  if (parsed?.format !== STATE_FORMAT) throw new Error("progress/forge-state.json não é um estado do Forge.");
  if (parsed.version > STATE_VERSION) {
    throw new Error("O estado sincronizado veio de uma versão mais nova do Forge. Atualize o repositório.");
  }
  return buildState({ currentUnit: parsed.currentUnit, ...parsed.data }, parsed.clientState);
}

/** Uma linha por registro: diffs legíveis e mesclas que não brigam por vírgula. */
export function serializeState(state) {
  const lines = [
    "{",
    `  "format": ${JSON.stringify(state.format)},`,
    `  "version": ${state.version},`,
    `  "currentUnit": ${JSON.stringify(state.currentUnit)},`,
    '  "data": {',
  ];
  const names = Object.keys(COLLECTIONS);
  names.forEach((name, index) => {
    const rows = state.data[name] ?? [];
    const comma = index < names.length - 1 ? "," : "";
    if (rows.length === 0) {
      lines.push(`    ${JSON.stringify(name)}: []${comma}`);
      return;
    }
    lines.push(`    ${JSON.stringify(name)}: [`);
    rows.forEach((row, rowIndex) => {
      lines.push(`      ${JSON.stringify(row)}${rowIndex < rows.length - 1 ? "," : ""}`);
    });
    lines.push(`    ]${comma}`);
  });
  lines.push("  },");
  const keys = Object.keys(state.clientState);
  if (keys.length === 0) {
    lines.push('  "clientState": {}');
  } else {
    lines.push('  "clientState": {');
    keys.forEach((key, index) => {
      const comma = index < keys.length - 1 ? "," : "";
      lines.push(`    ${JSON.stringify(key)}: ${JSON.stringify(state.clientState[key])}${comma}`);
    });
    lines.push("  }");
  }
  lines.push("}", "");
  return lines.join("\n");
}

export function sameState(a, b) {
  return same(a ?? null, b ?? null);
}

/**
 * Mescla em três vias, valor a valor. Quem mudou em relação à base vence; se os
 * dois lados mudaram, vence a data mais recente (ou o lado local, sem data).
 * Uma edição sempre vence uma remoção, para não perder trabalho.
 */
function pick(base, ours, theirs, time) {
  if (same(ours, theirs)) return ours;
  if (same(ours, base)) return theirs;
  if (same(theirs, base)) return ours;
  if (ours === undefined) return theirs;
  if (theirs === undefined) return ours;
  return time && time(theirs) > time(ours) ? theirs : ours;
}

function mergeMaps(base, ours, theirs, time) {
  const result = new Map();
  for (const key of new Set([...ours.keys(), ...theirs.keys(), ...base.keys()])) {
    const value = pick(base.get(key), ours.get(key), theirs.get(key), time);
    if (value !== undefined) result.set(key, value);
  }
  return result;
}

const byKey = (records, key) => new Map(records.map((record) => [key(record), record]));
const entries = (object) => new Map(Object.entries(object ?? {}));

/** base pode ser null (primeira sincronização): aí nada é removido, só unido. */
export function mergeStates(base, ours, theirs) {
  if (!theirs) return ours;
  if (!ours) return theirs;
  const root = base ?? emptyState();
  const data = {};
  for (const [name, spec] of Object.entries(COLLECTIONS)) {
    const merged = mergeMaps(
      byKey(root.data[name] ?? [], spec.key),
      byKey(ours.data[name] ?? [], spec.key),
      byKey(theirs.data[name] ?? [], spec.key),
      spec.time,
    );
    data[name] = sortRecords(name, [...merged.values()]);
  }
  return {
    format: STATE_FORMAT,
    version: STATE_VERSION,
    currentUnit: pick(root.currentUnit ?? undefined, ours.currentUnit ?? undefined, theirs.currentUnit ?? undefined) ?? null,
    data,
    clientState: mergeClientState(root.clientState, ours.clientState, theirs.clientState),
  };
}

export function mergeClientState(base, ours, theirs) {
  const merged = mergeMaps(entries(base), entries(filteredClientState(ours)), entries(filteredClientState(theirs)));
  return filteredClientState(Object.fromEntries(merged));
}

/**
 * Converte o estado no formato de importData(). O texto citado dos grifos vem
 * do banco local quando o grifo já existe aqui; senão fica vazio e a tela do
 * livro o reconstrói a partir das posições.
 */
export function toImportData(state, localHighlights = []) {
  const { key } = COLLECTIONS.bookHighlights;
  const quotes = new Map(localHighlights.map((row) => [key(row), row.quote]));
  return {
    currentUnit: state.currentUnit ?? undefined,
    ...state.data,
    sessions: state.data.sessions.map((row) => ({ ...row, id: null })),
    reviews: state.data.reviews.map((row) => ({ ...row, id: null })),
    bookHighlights: state.data.bookHighlights.map((row) => ({ ...row, quote: quotes.get(key(row)) ?? "" })),
  };
}
