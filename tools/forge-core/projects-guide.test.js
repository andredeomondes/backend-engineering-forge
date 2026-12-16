import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import { WORKSPACE_ROOT } from "./paths.js";
import { markdownFiles, umlProblems } from "./format-uml.js";
import { readmeWithEr, sqlUnits } from "./sql-er.js";

const projectsDir = path.join(WORKSPACE_ROOT, "projects");
const projects = readdirSync(projectsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => ({ name: entry.name, text: readFileSync(path.join(projectsDir, entry.name, "README.md"), "utf8") }));

// Todo projeto mostra o desenho e o caminho: UML de classes, casos de uso,
// estrutura de pastas e passo a passo com o comando para começar.
test("todo projeto tem diagrama UML de classes, casos de uso, pastas e passo a passo", () => {
  const missing = projects.flatMap(({ name, text }) => [
    !/```mermaid\s*\nclassDiagram/.test(text) && `${name}: sem diagrama de classes`,
    !/```mermaid\s*\n(flowchart|graph)/.test(text) && `${name}: sem fluxo ou casos de uso`,
    !/## Passo a passo/.test(text) && `${name}: sem "## Passo a passo"`,
    !/estrutura de pastas/i.test(text) && `${name}: sem estrutura de pastas`,
    !/```(sh|bash)\n/.test(text) && `${name}: sem comandos de terminal`,
  ].filter(Boolean));
  assert.deepEqual(missing, []);
});

// Padrão POO: +nome: tipo, métodos(), multiplicidade explícita e cor por papel.
test("todo diagrama de classes segue o padrão POO do ForgeOS", () => {
  const problems = markdownFiles().flatMap((file) =>
    umlProblems(readFileSync(file, "utf8")).map((problem) => `${path.relative(WORKSPACE_ROOT, file)}: ${problem}`));
  assert.deepEqual(problems, [], "Rode node tools/forge-core/format-uml.js");
});

// ";" separa comandos no mermaid: dentro de texto de sequência quebra o desenho.
test("diagramas de sequência não usam ponto e vírgula no texto", () => {
  const problems = [];
  for (const file of markdownFiles()) {
    const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    for (const [, body] of text.matchAll(/```mermaid\n(sequenceDiagram[\s\S]*?)```/g)) {
      for (const line of body.split("\n")) if (line.includes(";")) problems.push(`${path.relative(WORKSPACE_ROOT, file)}: ${line.trim()}`);
    }
  }
  assert.deepEqual(problems, []);
});

// Toda lição com "Teste-se" traz o gabarito (recolhido na tela), com uma resposta por pergunta.
test("toda lição com Teste-se tem gabarito completo", () => {
  const problems = [];
  for (const file of markdownFiles().filter((entry) => entry.includes(`${path.sep}lessons${path.sep}`))) {
    const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    if (!text.includes("## Teste-se")) continue;
    const count = (section) => (text.split(section)[1]?.split("\n## ")[0] ?? "").split("\n").filter((line) => /^\d+\./.test(line.trim())).length;
    if (count("## Teste-se") !== count("## Gabarito")) problems.push(path.relative(WORKSPACE_ROOT, file));
  }
  assert.deepEqual(problems, []);
});

// Banco de dados sempre com diagrama ER.
test("tudo que tem banco de dados tem diagrama ER", () => {
  const missing = [];
  for (const { name, text } of projects) {
    if (/PostgreSQL|Postgres\b|Cloud SQL/.test(text) && !/erDiagram/.test(text)) missing.push(`projects/${name}`);
  }
  for (const file of markdownFiles()) {
    const text = readFileSync(file, "utf8");
    if (/CREATE TABLE/i.test(text) && !/erDiagram/.test(text)) missing.push(path.relative(WORKSPACE_ROOT, file));
  }
  for (const directory of sqlUnits()) {
    const { text, next } = readmeWithEr(directory);
    if (!/erDiagram/.test(next)) missing.push(`${path.basename(directory)}: sem tabelas para o ER`);
    else if (next !== text) missing.push(`${path.basename(directory)}: ER desatualizado (npm run docs:er)`);
  }
  assert.deepEqual(missing, []);
});

// Projeto da trilha = aparece como item de alguma fase, na ordem de estudo.
test("todo projeto da trilha está numa fase, e os de Java ficam no arquivo", () => {
  const trail = JSON.parse(readFileSync(path.join(WORKSPACE_ROOT, "docs/curriculum/trilha.json"), "utf8"));
  const linked = new Set(trail.nodes.flatMap((node) => node.items.map((item) => item.project).filter(Boolean)));
  const slug = (id) => id.replace(/^project-\d+-/, "");
  for (const { name, text } of projects) {
    const id = text.match(/^id: (.+)$/m)[1].trim();
    const onTrail = /^trail: true$/m.test(text);
    if (!onTrail) {
      assert.match(text, /Arquivo \(opcional\)/, `${name} fora da trilha precisa dizer que é arquivo`);
      continue;
    }
    if (["ticketatlas", "app-treino"].includes(slug(id))) continue; // fases próprias (f26 e f36)
    assert.ok(linked.has(slug(id)), `${name} não aparece em nenhuma fase`);
    assert.match(text, /\*\*Na trilha:\*\*/, `${name} sem a linha "Na trilha"`);
  }
});
