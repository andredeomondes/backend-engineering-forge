// Baixa os exemplos públicos (entrada e saída) dos problemas de DSA cujo juiz
// permite leitura direta da página: CSES, AtCoder e Kattis. Gera
// tools/forge-core/algorithm-samples.json, usado pelo runner local.
// Uso: node scripts/fetch-algorithm-samples.mjs [--force]
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { algorithmPractices } from "../tools/forge-core/algorithms.js";

const target = fileURLToPath(new URL("../tools/forge-core/algorithm-samples.json", import.meta.url));
const force = process.argv.includes("--force");
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decode(html) {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (whole, code) => {
      if (code[0] === "#") {
        const value = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1));
        return Number.isFinite(value) ? String.fromCodePoint(value) : whole;
      }
      return entities[code.toLowerCase()] ?? whole;
    })
    .replace(/\r\n/g, "\n")
    .replace(/^\n+/, "")
    .trimEnd();
}

const anyAnswer = /(print|output) any (one )?of them|any (valid|correct) (answer|solution)|if there are (several|multiple) (solutions|answers)|any of them will be accepted|qualquer uma/i;

function cses(html) {
  const cases = [];
  const pattern = /<p>\s*Input:?\s*<\/p>\s*<pre>([\s\S]*?)<\/pre>\s*<p>\s*Output:?\s*<\/p>\s*<pre>([\s\S]*?)<\/pre>/gi;
  for (const match of html.matchAll(pattern)) cases.push([decode(match[1]), decode(match[2])]);
  return cases;
}

function atcoder(html) {
  // A página traz o enunciado em japonês e em inglês; use só a parte em inglês.
  const start = html.indexOf('<span class="lang-en">');
  const part = start >= 0 ? html.slice(start) : html;
  const inputs = new Map();
  const outputs = new Map();
  for (const match of part.matchAll(/<h3>\s*Sample (Input|Output) (\d+)\s*<\/h3>\s*<pre[^>]*>([\s\S]*?)<\/pre>/gi)) {
    (match[1].toLowerCase() === "input" ? inputs : outputs).set(match[2], decode(match[3]));
  }
  return [...inputs].filter(([key]) => outputs.has(key)).map(([key, input]) => [input, outputs.get(key)]);
}

function kattis(html) {
  const cases = [];
  for (const table of html.matchAll(/<table class="sample"[\s\S]*?<\/table>/gi)) {
    const pres = [...table[0].matchAll(/<pre>([\s\S]*?)<\/pre>/gi)].map((match) => decode(match[1]));
    if (pres.length >= 2) cases.push([pres[0], pres[1]]);
  }
  return cases;
}

const parsers = { "cses.fi": cses, "atcoder.jp": atcoder, "open.kattis.com": kattis };

function sourceUrl(practice) {
  try {
    const url = new URL(practice.url);
    if (!parsers[url.host]) return null;
    if (url.host === "cses.fi" && !/\/task\/\d+/.test(url.pathname)) return null;
    if (url.host === "atcoder.jp" && !/\/tasks\//.test(url.pathname)) return null;
    if (url.host === "open.kattis.com" && !/\/problems\//.test(url.pathname)) return null;
    return url;
  } catch {
    return null;
  }
}

const existing = await readFile(target, "utf8")
  .then((text) => JSON.parse(text).samples ?? {})
  .catch(() => ({}));

const samples = { ...existing };
const failures = [];
let fetched = 0;
for (const practice of algorithmPractices) {
  const url = sourceUrl(practice);
  if (!url || (!force && samples[practice.id]?.cases?.length)) continue;
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "ForgeOS-local-study/1.0 (sample fetcher)", "accept-language": "en" },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    const cases = parsers[url.host](html);
    if (!cases.length) throw new Error("nenhum exemplo encontrado");
    const text = decode(html.replace(/<pre[\s\S]*?<\/pre>/gi, ""));
    samples[practice.id] = {
      source: url.href,
      cases,
      ...(anyAnswer.test(text) && { anyAnswer: true }),
    };
    fetched += 1;
    process.stdout.write(`ok   ${practice.id} (${cases.length})\n`);
  } catch (error) {
    failures.push(`${practice.id}: ${error.message}`);
    process.stdout.write(`erro ${practice.id}: ${error.message}\n`);
  }
  await delay(700);
}

const sorted = Object.fromEntries(Object.entries(samples).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(target, `${JSON.stringify({ generatedAt: new Date().toISOString().slice(0, 10), samples: sorted }, null, 1)}\n`);
console.log(`\n${fetched} problemas atualizados, ${Object.keys(sorted).length} no total, ${failures.length} falhas.`);
if (failures.length) console.log(failures.join("\n"));
