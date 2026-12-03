import { createHash, randomUUID } from "node:crypto";
import { readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { getUnit } from "./curriculum.js";
import { WORKSPACE_ROOT } from "./paths.js";

function readSource(unitId) {
  const unit = getUnit(unitId);
  if (!unit?.missionTestable) throw new Error("Esta unidade não tem editor de código.");

  const root = realpathSync(path.join(WORKSPACE_ROOT, "exercises"));
  const file = realpathSync(unit.exercisePath);
  const relative = path.relative(root, file);
  if (relative.startsWith("..") || path.isAbsolute(relative) ||
      !/^(?:exercises\.(?:js|ts)|Unit\d+Exercises\.java)$/.test(path.basename(file))) {
    throw new Error("Arquivo de prática inválido.");
  }

  const bytes = readFileSync(file);
  const original = bytes.toString("utf8");
  return {
    unit,
    file,
    original,
    view: {
      filename: path.basename(file),
      content: original.replace(/\r\n/g, "\n"),
      revision: createHash("sha256").update(bytes).digest("hex"),
    },
  };
}

export function getExerciseSource(unitId) {
  return readSource(unitId).view;
}

export function saveExerciseSource(unitId, edit, exerciseId) {
  if (typeof edit?.content !== "string" || Buffer.byteLength(edit.content) > 128 * 1024) {
    throw new Error("Use um arquivo de exercício de até 128 KB.");
  }
  const source = readSource(unitId);
  if (exerciseId !== undefined && !source.unit.exercises.some((exercise) => exercise.id === exerciseId)) {
    throw new Error("Exercício desconhecido.");
  }
  if (source.view.revision !== edit.revision) {
    throw new Error("O arquivo mudou no disco. Copie seu rascunho e use Recarregar arquivo antes de salvar novamente.");
  }
  const normalized = edit.content.replace(/\r\n/g, "\n");
  if (normalized === source.view.content) return source.view;

  const content = source.original.includes("\r\n") ? normalized.replace(/\n/g, "\r\n") : normalized;
  const temporary = path.join(path.dirname(source.file), `.forge-${randomUUID()}.tmp`);
  try {
    writeFileSync(temporary, content, { flag: "wx" });
    renameSync(temporary, source.file);
  } finally {
    rmSync(temporary, { force: true });
  }
  return {
    ...source.view,
    content: normalized,
    revision: createHash("sha256").update(content).digest("hex"),
  };
}
