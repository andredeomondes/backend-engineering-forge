// Auditoria de conteúdo do ForgeOS: o que existe, o que está vazio e o que é raso.
// Uso: npm run audit:content   (gera docs/curriculum/auditoria-conteudo.md)
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

import { listProjects, listUnits } from "./curriculum.js";
import { loadTrailContent } from "./trail-content.js";
import { LESSONS_DIR } from "./theory.js";
import { WORKSPACE_ROOT } from "./paths.js";
import { algorithmCaseCounts } from "./algorithm-runner.js";

const SHALLOW_BYTES = 1500;
const trail = loadTrailContent();
const units = listUnits();
const report = [];
const line = (text = "") => report.push(text);
const percent = (part, total) => (total ? Math.round((100 * part) / total) : 100);

// 1. Tópicos da trilha (lição em docs/lessons/<nó>/<item>.md).
const phaseOf = new Map(trail.nodes.map((node) => [node.phase, node]));
const topicRows = [];
const lessonFiles = new Set();
for (const level of trail.levels) {
  for (const phase of level.phases) {
    const node = phaseOf.get(phase);
    if (!node) continue;
    for (const item of node.items) {
      if (item.project) continue; // abre a página do projeto
      const file = path.join(LESSONS_DIR, node.id, `${item.id}.md`);
      lessonFiles.add(path.relative(LESSONS_DIR, file));
      const size = existsSync(file) ? statSync(file).size : 0;
      topicRows.push({ level, node, item, size });
    }
  }
}
for (const node of trail.nodes.filter((entry) => entry.kind === "dsa")) {
  for (const item of node.items) {
    const file = path.join(LESSONS_DIR, node.id, `${item.id}.md`);
    lessonFiles.add(path.relative(LESSONS_DIR, file));
    topicRows.push({ level: { id: "dsa", name: "DSA em C++ · paralela" }, node, item, size: existsSync(file) ? statSync(file).size : 0 });
  }
}
const empty = topicRows.filter((row) => !row.size);
const shallow = topicRows.filter((row) => row.size && row.size < SHALLOW_BYTES);

// 2. Unidades de exercício.
const unitRows = units.map((unit) => {
  const dir = unit.directory;
  const has = (name) => existsSync(path.join(dir, name));
  const exercises = unit.exercises.length;
  return {
    unit,
    exercises,
    readme: existsSync(unit.readmePath) ? statSync(unit.readmePath).size : 0,
    tests: existsSync(unit.testPath),
    code: existsSync(unit.exercisePath),
    hints: unit.hints.length,
    missions: has("missions.json"),
    examples: unit.exercises.filter((exercise) => exercise.detail?.example).length,
  };
});

// 3. Lições sem tópico (arquivos órfãos).
const orphans = [];
if (existsSync(LESSONS_DIR)) {
  for (const dir of readdirSync(LESSONS_DIR)) {
    const full = path.join(LESSONS_DIR, dir);
    if (!statSync(full).isDirectory()) continue;
    for (const file of readdirSync(full)) {
      const relative = path.join(dir, file);
      if (file.endsWith(".md") && !lessonFiles.has(relative)) orphans.push(relative.replace(/\\/g, "/"));
    }
  }
}

// 4. DSA, projetos.
const counts = Object.values(algorithmCaseCounts());
const projects = listProjects();
const projectRows = readdirSync(path.join(WORKSPACE_ROOT, "projects"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const text = readFileSync(path.join(WORKSPACE_ROOT, "projects", entry.name, "README.md"), "utf8");
    return { name: entry.name, onTrail: /^trail: true$/m.test(text), uml: /classDiagram/.test(text), steps: /## Passo a passo/.test(text) };
  });

// ---- Relatório -------------------------------------------------------------
line("# Auditoria de conteúdo do ForgeOS");
line();
line(`Gerada em ${new Date().toISOString().slice(0, 10)} por \`npm run audit:content\`.`);
line();
line("## Resumo");
line();
line("| Área | Total | Completo | Vazio | Raso (< 1,5 KB) |");
line("|---|---|---|---|---|");
line(`| Tópicos da trilha (lições) | ${topicRows.length} | ${topicRows.length - empty.length - shallow.length} | ${empty.length} | ${shallow.length} |`);
const unitsNoTests = unitRows.filter((row) => !row.tests).length;
line(`| Unidades de exercício | ${unitRows.length} | ${unitRows.filter((row) => row.tests && row.code && row.exercises).length} | ${unitRows.filter((row) => !row.exercises).length} sem exercícios · ${unitsNoTests} sem testes | — |`);
const exTotal = unitRows.reduce((sum, row) => sum + row.exercises, 0);
const exWith = unitRows.reduce((sum, row) => sum + row.examples, 0);
line(`| Exercícios com Entrada e Saída | ${exTotal} | ${exWith} | ${exTotal - exWith} | — |`);
line(`| Problemas de DSA com casos de teste | ${counts.length} | ${counts.filter((n) => n > 0).length} | ${counts.filter((n) => !n).length} | — |`);
line(`| Projetos com UML e passo a passo | ${projectRows.length} | ${projectRows.filter((row) => row.uml && row.steps).length} | ${projectRows.filter((row) => !row.uml || !row.steps).length} | — |`);
line();

line("## Tópicos sem lição, por nível e fase (na ordem da trilha)");
line();
let current = "";
for (const level of [...trail.levels.filter((entry) => !entry.hidden), { id: "dsa" }]) {
  const rows = topicRows.filter((row) => row.level.id === level.id);
  if (!rows.length) continue;
  const missing = rows.filter((row) => row.size < SHALLOW_BYTES);
  line(`### ${rows[0].level.name} — ${rows.length - missing.length}/${rows.length} com lição (${percent(rows.length - missing.length, rows.length)}%)`);
  line();
  for (const node of [...new Set(rows.map((row) => row.node))]) {
    const nodeRows = rows.filter((row) => row.node === node);
    const nodeMissing = nodeRows.filter((row) => row.size < SHALLOW_BYTES);
    if (!nodeMissing.length) { line(`- **${node.shortTitle}** (${node.id}): completa ✓`); continue; }
    line(`- **${node.shortTitle}** (${node.id}): ${nodeRows.length - nodeMissing.length}/${nodeRows.length}`);
    for (const row of nodeMissing) line(`  - [ ] ${row.item.label} \`${row.item.id}\`${row.size ? ` (raso: ${row.size} B)` : ""}`);
  }
  line();
  current = level.id;
}
void current;

line("## Unidades de exercício");
line();
line("| Unidade | Exercícios | Testes | Código | Pistas | Missões detalhadas | Com exemplo | README |");
line("|---|---|---|---|---|---|---|---|");
for (const row of unitRows) {
  line(`| ${row.unit.id} · ${row.unit.title.replace(/\|/g, "/")} | ${row.exercises} | ${row.tests ? "✓" : "✗"} | ${row.code ? "✓" : "✗"} | ${row.hints} | ${row.missions ? "✓" : "—"} | ${row.examples}/${row.exercises} | ${row.readme} B |`);
}
line();

line("## Projetos");
line();
line("| Projeto | Na trilha | UML | Passo a passo |");
line("|---|---|---|---|");
for (const row of projectRows) line(`| ${row.name} | ${row.onTrail ? "✓" : "arquivo"} | ${row.uml ? "✓" : "✗"} | ${row.steps ? "✓" : "✗"} |`);
line();
line(`Projetos visíveis no painel: ${projects.length}.`);
line();

if (orphans.length) {
  line("## Lições sem tópico na trilha (órfãs)");
  line();
  for (const file of orphans) line(`- \`${file}\``);
  line();
}

const target = path.join(WORKSPACE_ROOT, "docs", "curriculum", "auditoria-conteudo.md");
writeFileSync(target, `${report.join("\n")}\n`);
console.log(report.slice(0, 14).join("\n"));
console.log(`\nRelatório completo: ${path.relative(WORKSPACE_ROOT, target)}`);
