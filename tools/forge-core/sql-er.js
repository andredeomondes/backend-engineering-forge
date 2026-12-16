// Gera o diagrama ER (mermaid erDiagram) a partir dos CREATE TABLE de cada unidade SQL
// e mantém o bloco no README entre <!-- er:start --> e <!-- er:end -->.
// Uso: node tools/forge-core/sql-er.js          (atualiza os READMEs)
//      node tools/forge-core/sql-er.js --check  (falha se algum estiver desatualizado)
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { WORKSPACE_ROOT } from "./paths.js";

const SQL_DIR = path.join(WORKSPACE_ROOT, "exercises", "04-sql-postgresql");
const START = "<!-- er:start -->";
const END = "<!-- er:end -->";

function splitTopLevel(body) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const char of body) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === "," && depth === 0) { parts.push(current.trim()); current = ""; continue; }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

const bare = (name) => name.replace(/"/g, "").split(".").at(-1).toLowerCase();

/** Lê as tabelas de um script SQL: colunas, PK, FK, UNIQUE e CHECK. */
export function parseTables(sql) {
  const tables = new Map();
  const clean = sql.replace(/--.*$/gm, "");
  for (const match of clean.matchAll(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([\w."]+)\s*\(([\s\S]*?)\)\s*;/gi)) {
    const name = bare(match[1]);
    const table = tables.get(name) ?? { name, columns: new Map(), fks: [] };
    for (const part of splitTopLevel(match[2])) {
      const pk = part.match(/^PRIMARY\s+KEY\s*\(([^)]+)\)/i);
      if (pk) { for (const column of pk[1].split(",")) table.columns.get(bare(column.trim()))?.keys.add("PK"); continue; }
      const fk = part.match(/^(?:CONSTRAINT\s+\w+\s+)?FOREIGN\s+KEY\s*\(([^)]+)\)\s*REFERENCES\s+([\w."]+)/i);
      if (fk) {
        for (const column of fk[1].split(",")) table.columns.get(bare(column.trim()))?.keys.add("FK");
        table.fks.push({ column: bare(fk[1].split(",")[0].trim()), target: bare(fk[2]) });
        continue;
      }
      const unique = part.match(/^UNIQUE\s*\(([^)]+)\)/i);
      if (unique) { for (const column of unique[1].split(",")) table.columns.get(bare(column.trim()))?.keys.add("UK"); continue; }
      if (/^(CONSTRAINT|CHECK|EXCLUDE)\b/i.test(part)) continue;
      const column = part.match(/^("?[\w]+"?)\s+([\w]+(?:\s*\([^)]*\))?(?:\s+(?:with(?:out)?\s+time\s+zone|varying|precision))?)/i);
      if (!column) continue;
      const columnName = bare(column[1]);
      const keys = new Set();
      if (/PRIMARY\s+KEY/i.test(part)) keys.add("PK");
      if (/\bUNIQUE\b/i.test(part)) keys.add("UK");
      const reference = part.match(/REFERENCES\s+([\w."]+)/i);
      if (reference) { keys.add("FK"); table.fks.push({ column: columnName, target: bare(reference[1]) }); }
      const check = part.match(/CHECK\s*\((.*)\)/i)?.[1];
      const notes = [/NOT\s+NULL/i.test(part) && !keys.has("PK") ? "obrigatório" : "", check ? check.replace(/["']/g, "").replace(/\s+/g, " ").slice(0, 60) : ""]
        .filter(Boolean).join(" · ");
      table.columns.set(columnName, { name: columnName, type: column[2].toLowerCase().replace(/\s*\(.*$/, "").replace(/\s+/g, "_"), keys, notes });
    }
    tables.set(name, table);
  }
  return tables;
}

export function erDiagram(tables) {
  const lines = ["erDiagram"];
  for (const table of tables.values()) {
    for (const fk of table.fks) {
      if (!tables.has(fk.target)) continue;
      const column = table.columns.get(fk.column);
      const optional = column && !/obrigatório/.test(column.notes) && !column.keys.has("PK");
      // Pai: exatamente 1 (FK obrigatória) ou 0..1 (FK opcional). Filhos: 0..* por pai.
      lines.push(`  ${fk.target.toUpperCase()} ${optional ? "|o" : "||"}--o{ ${table.name.toUpperCase()} : "${fk.column}"`);
    }
  }
  for (const table of tables.values()) {
    lines.push(`  ${table.name.toUpperCase()} {`);
    for (const column of table.columns.values()) {
      const keys = [...column.keys].sort((a, b) => ["PK", "FK", "UK"].indexOf(a) - ["PK", "FK", "UK"].indexOf(b)).join(",");
      lines.push(`    ${column.type} ${column.name}${keys ? ` ${keys}` : ""}${column.notes ? ` "${column.notes}"` : ""}`);
    }
    lines.push("  }");
  }
  return lines.join("\n");
}

function block(diagram) {
  return [
    START,
    "## Modelo de dados (ER)",
    "",
    "Gerado a partir dos `CREATE TABLE` desta unidade (`npm run docs:er`). PK = chave primária,",
    "FK = chave estrangeira, UK = único; o texto ao lado mostra `NOT NULL` e `CHECK`.",
    "",
    "```mermaid",
    diagram,
    "```",
    END,
  ].join("\n");
}

export function sqlUnits() {
  if (!existsSync(SQL_DIR)) return [];
  return readdirSync(SQL_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("unit-"))
    .map((entry) => path.join(SQL_DIR, entry.name));
}

/** README com o bloco ER atualizado (ou o mesmo texto se não houver tabelas). */
export function readmeWithEr(directory) {
  const readme = path.join(directory, "README.md");
  const text = readFileSync(readme, "utf8").replace(/\r\n/g, "\n");
  const sql = ["exercises.sql", "session-a.sql"].map((file) => path.join(directory, file))
    .filter(existsSync).map((file) => readFileSync(file, "utf8")).join("\n");
  const tables = parseTables(sql);
  if (!tables.size) return { readme, text, next: text };
  const fresh = block(erDiagram(tables));
  const next = text.includes(START)
    ? text.replace(new RegExp(`${START}[\\s\\S]*?${END}`), fresh)
    : text.replace(/\n(## (?:Exercícios|Missões|Tarefas|Como praticar)[^\n]*\n)/, `\n${fresh}\n\n$1`).includes(START)
      ? text.replace(/\n(## (?:Exercícios|Missões|Tarefas|Como praticar)[^\n]*\n)/, `\n${fresh}\n\n$1`)
      : `${text.trimEnd()}\n\n${fresh}\n`;
  return { readme, text, next };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const directory of sqlUnits()) {
    const { readme, text, next } = readmeWithEr(directory);
    if (next === text) continue;
    stale += 1;
    if (check) console.log("desatualizado:", path.relative(WORKSPACE_ROOT, readme));
    else { writeFileSync(readme, next); console.log("ER atualizado:", path.relative(WORKSPACE_ROOT, readme)); }
  }
  if (check && stale) process.exitCode = 1;
}
