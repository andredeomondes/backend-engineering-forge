// Merge driver do Git para progress/forge-state.json (veja .gitattributes).
// Uso pelo Git: node sync-merge-driver.js %O %A %B  →  grava a mescla em %A.
import { readFileSync, writeFileSync } from "node:fs";

import { mergeStates, parseState, serializeState } from "./sync-state.js";

const [basePath, oursPath, theirsPath] = process.argv.slice(2);
const read = (file) => {
  try {
    return parseState(readFileSync(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
};

try {
  const merged = mergeStates(read(basePath), read(oursPath), read(theirsPath));
  writeFileSync(oursPath, serializeState(merged));
} catch (error) {
  console.error(`forge-state: não foi possível mesclar automaticamente. ${error.message}`);
  process.exit(1);
}
