// Padrão POO dos diagramas de classes do ForgeOS (como os exemplos Hotel, Bank/ATM):
//   atributo  → +nome: tipo          método → +acao(args) Retorno
//   multiplicidade explícita: "1", "0..1", "0..*", "1..*"
//   cor por papel: entidade (verde), serviço/infra (azul), abstrata/interface (cinza),
//                  enumeração/tipo/valor (amarelo)
// Uso: node tools/forge-core/format-uml.js            (formata os arquivos)
//      node tools/forge-core/format-uml.js --check    (só lista o que está fora do padrão)
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { WORKSPACE_ROOT } from "./paths.js";

export const UML_COLORS = {
  entity: "fill:#bbf7d0,stroke:#15803d,color:#052e16",
  service: "fill:#bfdbfe,stroke:#1d4ed8,color:#172554",
  abstract: "fill:#e5e7eb,stroke:#4b5563,color:#111827",
  value: "fill:#fef9c3,stroke:#a16207,color:#422006",
};

const SERVICE = /(Service|Controller|Repository|Gateway|Projection|Worker|Provider|Module|Cli|Client|Handler|Router|Relay|Consumer|Fake\w*|_ts|Module)$/;
const isRelation = (line) => /(<\|--|\*--|o--|-->|\.\.>|<\|\.\.|--|\.\.)/.test(line) && !/^\s*[+\-#~]/.test(line);

function roleOf(name, stereotype) {
  if (/abstract|interface/i.test(stereotype)) return "abstract";
  if (/enumeration|type|record|value|function/i.test(stereotype)) return "value";
  if (/service|controller|module|http|node:http|injectable|restcontroller|jparepository|closure/i.test(stereotype) || SERVICE.test(name)) return "service";
  return "entity";
}

/** Formata um bloco classDiagram (texto sem as cercas). */
export function formatClassDiagram(body) {
  const lines = body.replace(/\r\n/g, "\n").split("\n").filter((line) => !/^\s*style \w+ fill:/.test(line));
  const classes = new Map(); // nome -> estereótipo
  let open = null;
  const out = lines.map((line) => {
    const start = line.match(/^\s*class\s+([\w]+)(?:~[^~]+~)?\s*(\{)?\s*$/);
    if (start) {
      if (!classes.has(start[1])) classes.set(start[1], "");
      open = start[2] ? start[1] : null;
      return line;
    }
    if (open && /^\s*\}\s*$/.test(line)) { open = null; return line; }
    if (open) {
      const stereotype = line.match(/^\s*<<(.+)>>\s*$/);
      if (stereotype) { classes.set(open, stereotype[1]); return line; }
      if (line.includes("(")) return line; // método: +acao(args) Retorno
      const attribute = line.match(/^(\s*)([+\-#~]?)(\S+)\s+([A-Za-z_$][\w$]*)\s*$/);
      if (attribute && !line.includes(":")) {
        const [, indent, visibility, type, name] = attribute;
        return `${indent}${visibility || "+"}${name}: ${type}`;
      }
      return line;
    }
    if (isRelation(line)) {
      // Multiplicidade explícita: "*" vira "0..*".
      for (const name of line.match(/\b[A-Z_a-z]\w*\b/g) ?? []) if (/^[A-Z]/.test(name) && !classes.has(name)) classes.set(name, "");
      return line.replace(/"\*"/g, '"0..*"');
    }
    return line;
  });
  while (out.length && !out.at(-1).trim()) out.pop();
  const indent = (out.find((line) => /^\s+class /.test(line)) ?? "  ").match(/^\s*/)[0];
  const known = [...classes].filter(([name]) => new RegExp(`class\\s+${name}\\b`).test(out.join("\n")));
  return [...out, ...known.map(([name, stereotype]) => `${indent}style ${name} ${UML_COLORS[roleOf(name, stereotype)]}`)].join("\n") + "\n";
}

export function formatMarkdown(text) {
  return text.replace(/```mermaid\n(classDiagram[\s\S]*?)```/g, (_, body) => "```mermaid\n" + formatClassDiagram(body) + "```");
}

/** Problemas de padrão num arquivo Markdown (para o teste). */
export function umlProblems(text) {
  const problems = [];
  for (const [, body] of text.replace(/\r\n/g, "\n").matchAll(/```mermaid\n(classDiagram[\s\S]*?)```/g)) {
    if (!/\bstyle \w+ fill:/.test(body)) problems.push("diagrama sem cores por papel");
    for (const line of body.split("\n")) {
      if (/^\s+[+\-#~]?\S+\s+[A-Za-z_$][\w$]*\s*$/.test(line) && !line.includes(":") && !line.includes("(") && !/^\s*(class|style|direction)\b/.test(line) && !/<<|-->|--|\.\./.test(line)) {
        problems.push(`atributo fora do padrão "nome: tipo": ${line.trim()}`);
      }
      if (/"\*"/.test(line)) problems.push(`multiplicidade sem mínimo ("*" → "0..*"): ${line.trim()}`);
    }
  }
  return problems;
}

export function markdownFiles() {
  const roots = ["projects", "docs/lessons", "exercises"].map((dir) => path.join(WORKSPACE_ROOT, dir));
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      if (entry === "node_modules" || entry.startsWith(".")) continue;
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (entry.endsWith(".md")) files.push(full);
    }
  };
  roots.forEach(walk);
  return files;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  let changed = 0;
  for (const file of markdownFiles()) {
    const text = readFileSync(file, "utf8");
    if (!text.includes("classDiagram")) continue;
    if (check) {
      const problems = umlProblems(text);
      if (problems.length) console.log(path.relative(WORKSPACE_ROOT, file), problems.length, "problema(s)");
      continue;
    }
    const formatted = formatMarkdown(text.replace(/\r\n/g, "\n"));
    if (formatted !== text) { writeFileSync(file, formatted); changed += 1; console.log("formatado:", path.relative(WORKSPACE_ROOT, file)); }
  }
  if (!check) console.log(`${changed} arquivo(s) formatado(s).`);
}
