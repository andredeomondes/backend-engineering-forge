import { readFileSync, statSync } from "node:fs";

import { TRAIL_PATH } from "./paths.js";

const LEVEL_ID = /^lv\d+$/;
const NODE_KINDS = ["phase", "dsa"];
const MIN_ITEMS = 5;
const MAX_ITEMS = 10;

// Releitura quando trilha.json muda: editar a trilha não exige reiniciar o app.
let cached = null;
let cachedStamp = -1;

function fail(message) {
  throw new Error(`trilha.json inválido: ${message}`);
}

function requireString(value, where) {
  if (typeof value !== "string" || value.trim() === "")
    fail(`${where} deve ser texto não vazio`);
}

export function validateTrailContent(raw) {
  if (!raw || !Array.isArray(raw.levels) || !Array.isArray(raw.nodes)) {
    fail("esperado { levels: [], nodes: [] }");
  }
  const compactPhases = new Set(
    raw.levels.filter((level) => level?.compact === true).flatMap((level) => level.phases ?? []),
  );

  const nodeIds = new Set();
  const itemIds = new Set();
  const phases = new Set();

  for (const node of raw.nodes) {
    requireString(node?.id, "nó sem id");
    if (nodeIds.has(node.id)) fail(`id de nó duplicado: ${node.id}`);
    nodeIds.add(node.id);

    if (!NODE_KINDS.includes(node.kind)) fail(`${node.id}: kind inválido`);
    requireString(node.title, `${node.id}.title`);
    requireString(node.shortTitle, `${node.id}.shortTitle`);
    requireString(node.who, `${node.id}.who`);
    requireString(node.becomes, `${node.id}.becomes`);
    if (!Array.isArray(node.items)) fail(`${node.id}.items deve ser lista`);

    if (!Number.isInteger(node.phase) || node.phase < 0) {
      fail(`${node.id}: phase deve ser inteiro ≥ 0`);
    }
    if (phases.has(node.phase)) fail(`fase duplicada: ${node.phase}`);
    phases.add(node.phase);

    if (node.units !== undefined && typeof node.units !== "boolean") {
      fail(`${node.id}.units deve ser booleano`);
    }
    if (node.firstUnit !== undefined) {
      if (!node.units) fail(`${node.id}: firstUnit exige units: true`);
      requireString(node.firstUnit, `${node.id}.firstUnit`);
    }
    if (node.optionalUnits !== undefined) {
      if (!node.units) fail(`${node.id}: optionalUnits exige units: true`);
      if (!Array.isArray(node.optionalUnits))
        fail(`${node.id}.optionalUnits deve ser lista`);
    }

    // Fases com unidades podem ter tópicos extras (0–10); fases de nível compacto
    // (horizonte e opcionais) ficam enxutas, 2–10; as demais, 5–10 tópicos.
    const min = node.units || node.phase === 0 ? 0 : compactPhases.has(node.phase) ? 2 : MIN_ITEMS;
    if (node.items.length < min || node.items.length > MAX_ITEMS) {
      fail(`${node.id}: precisa de ${min}–${MAX_ITEMS} itens (tem ${node.items.length})`);
    }

    for (const item of node.items) {
      requireString(item?.id, `${node.id}: item sem id`);
      requireString(item.label, `${item.id}.label`);
      if (item.optional !== undefined && typeof item.optional !== "boolean")
        fail(`${item.id}.optional deve ser booleano`);
      if (item.project !== undefined) requireString(item.project, `${item.id}.project`);
      if (itemIds.has(item.id)) fail(`id de item duplicado: ${item.id}`);
      itemIds.add(item.id);
    }
  }

  const maxPhase = Math.max(...phases);
  for (let phase = 0; phase <= maxPhase; phase += 1) {
    if (!phases.has(phase)) fail(`fase ${phase} ausente`);
  }

  const seenLevels = new Set();
  for (const level of raw.levels) {
    if (!LEVEL_ID.test(level?.id ?? "")) fail(`nível desconhecido: ${level?.id}`);
    if (seenLevels.has(level.id)) fail(`nível duplicado: ${level.id}`);
    seenLevels.add(level.id);
    requireString(level.name, `${level.id}.name`);
    if (level.compact !== undefined && typeof level.compact !== "boolean")
      fail(`${level.id}.compact deve ser booleano`);
    if (level.hidden !== undefined && typeof level.hidden !== "boolean")
      fail(`${level.id}.hidden deve ser booleano`);
    if (level.parallel !== undefined && typeof level.parallel !== "boolean")
      fail(`${level.id}.parallel deve ser booleano`);
    if (!Array.isArray(level.phases)) fail(`${level.id}.phases deve ser lista`);
    for (const phase of level.phases) {
      if (!phases.has(phase)) fail(`${level.id} referencia fase desconhecida: ${phase}`);
    }
  }

  return raw;
}

export function loadTrailContent() {
  const stamp = statSync(TRAIL_PATH).mtimeMs;
  if (!cached || stamp !== cachedStamp) {
    cached = validateTrailContent(JSON.parse(readFileSync(TRAIL_PATH, "utf8")));
    cachedStamp = stamp;
  }
  return cached;
}
