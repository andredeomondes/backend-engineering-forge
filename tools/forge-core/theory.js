// Páginas de teoria dos itens da trilha (docs/lessons/<nó>/<item>.md) + resumo e mapa mental salvos.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { getStudyNote, saveStudyNote, STUDY_NOTE_ID } from "./database.js";
import { inlineImages } from "./inline-images.js";
import { WORKSPACE_ROOT } from "./paths.js";
import { getPractice, practiceDirectory, savePractice, testPractice } from "./practice.js";
import { getUnit } from "./curriculum.js";
import { loadTrailContent } from "./trail-content.js";

export const LESSONS_DIR = path.join(WORKSPACE_ROOT, "docs", "lessons");
const BOARDS_DIR = path.join(WORKSPACE_ROOT, "docs", "quadros");
const WORDS_PER_MINUTE = 200;

function findItem(itemId) {
  if (!STUDY_NOTE_ID.test(itemId)) throw new Error("Item inválido.");
  for (const node of loadTrailContent().nodes) {
    const item = node.items.find((entry) => entry.id === itemId);
    if (item) return { node, item };
  }
  const unit = getUnit(itemId);
  if (unit) return { node: { id: unit.track }, item: { id: unit.id, label: unit.title } };
  throw new Error("Item da trilha não encontrado.");
}

export function readingMinutes(markdown) {
  const text = markdown.replace(/```[\s\S]*?```/g, " ").replace(/[`#>*_[\]()|-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function getTheory(itemId) {
  const { node, item } = findItem(itemId);
  const file = path.join(LESSONS_DIR, node.id, `${item.id}.md`);
  const markdown = existsSync(file) ? readFileSync(file, "utf8") : null;
  const board = path.join(BOARDS_DIR, `${item.id}.excalidraw`);
  return {
    itemId: item.id,
    nodeId: node.id,
    label: item.label,
    markdown: markdown && inlineImages(markdown, path.dirname(file)),
    readingMinutes: markdown ? readingMinutes(markdown) : 0,
    note: getStudyNote(item.id),
    practice: Boolean(practiceDirectory(node.id, item.id)),
    board: existsSync(board) ? readFileSync(board, "utf8") : null,
  };
}

export function saveTheoryNote(itemId, body) {
  findItem(itemId);
  return saveStudyNote(itemId, { summary: body?.summary, mindmap: body?.mindmap });
}

function inPractice(action) {
  return (itemId, ...rest) => {
    const { node, item } = findItem(itemId);
    return action(node.id, item.id, ...rest);
  };
}
export const readItemPractice = inPractice(getPractice);
export const saveItemPractice = inPractice(savePractice);
export const testItemPractice = inPractice(testPractice);
