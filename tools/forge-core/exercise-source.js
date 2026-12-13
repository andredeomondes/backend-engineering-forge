import { createHash, randomUUID } from "node:crypto";
import { readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { getUnit } from "./curriculum.js";
import { exerciseSnippet, getExerciseRanges, replaceExerciseSnippet } from "./exercise-range.js";
import { WORKSPACE_ROOT } from "./paths.js";

function revisionOf(content) {
  return createHash("sha256").update(content).digest("hex");
}

function readSource(unitId, exerciseId) {
  const unit = getUnit(unitId);
  if (!unit?.missionTestable) throw new Error("Esta unidade não tem editor de código.");
  const catalog = unit.exercises.map((exercise) => exercise.id);
  if (!catalog.includes(exerciseId)) throw new Error("Exercício desconhecido.");

  const root = realpathSync(path.join(WORKSPACE_ROOT, "exercises"));
  const file = realpathSync(unit.exercisePath);
  const relative = path.relative(root, file);
  if (relative.startsWith("..") || path.isAbsolute(relative) ||
      !/^(?:exercises\.(?:js|ts)|Unit\d+Exercises\.java)$/.test(path.basename(file))) {
    throw new Error("Arquivo de prática inválido.");
  }

  const original = readFileSync(file, "utf8");
  const range = getExerciseRanges(original, unit.track).get(exerciseId);
  if (!range) throw new Error("Este exercício não tem um trecho editável identificado no arquivo.");
  const { content } = exerciseSnippet(original, range);
  return {
    unit,
    catalog,
    file,
    original,
    view: {
      filename: `${exerciseId}${path.extname(file)}`,
      content,
      revision: revisionOf(content),
      // Language tools analyze the whole script, but only the mission is editable.
      ...(unit.track !== "java" && {
        context: {
          before: original.slice(0, range.from).replace(/\r\n/g, "\n"),
          after: original.slice(range.to).replace(/\r\n/g, "\n"),
        },
      }),
    },
  };
}

export function getExerciseSource(unitId, exerciseId) {
  return readSource(unitId, exerciseId).view;
}

export function saveExerciseSource(unitId, exerciseId, edit) {
  if (typeof edit?.content !== "string" || Buffer.byteLength(edit.content) > 128 * 1024) {
    throw new Error("Use um arquivo de exercício de até 128 KB.");
  }
  const source = readSource(unitId, exerciseId);
  if (source.view.revision !== edit.revision) {
    throw new Error("O arquivo mudou no disco. Copie seu rascunho e use Recarregar arquivo antes de salvar novamente.");
  }
  const normalized = edit.content.replace(/\r\n/g, "\n");
  if (normalized === source.view.content) return source.view;

  const content = replaceExerciseSnippet(source.original, source.unit.track, exerciseId, source.catalog, normalized);
  const temporary = path.join(path.dirname(source.file), `.forge-${randomUUID()}.tmp`);
  try {
    writeFileSync(temporary, content, { flag: "wx" });
    renameSync(temporary, source.file);
  } finally {
    rmSync(temporary, { force: true });
  }
  return readSource(unitId, exerciseId).view;
}
