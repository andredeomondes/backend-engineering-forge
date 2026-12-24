import assert from "node:assert/strict";
import test from "node:test";

import { loadTrailContent, validateTrailContent } from "./trail-content.js";

const clone = () => structuredClone(loadTrailContent());
const node = (c, id) => c.nodes.find((n) => n.id === id);

test("trilha cobre fases 0–55, Java arquivado na Fase 2 e DSA paralela na 12", () => {
  const c = loadTrailContent();
  const phases = c.nodes.map((n) => n.phase).sort((a, b) => a - b);
  assert.deepEqual(
    phases,
    Array.from({ length: 56 }, (_, i) => i),
  );
  assert.equal(node(c, "f02").units, true);
  assert.match(node(c, "f02").title, /Java/);
  assert.deepEqual(
    c.nodes.filter((n) => n.kind === "dsa").map((n) => n.id),
    ["f12"],
  );
});

test("níveis seguem os quatro blocos do ADR 0012: aprende e aplica no projeto", () => {
  const { levels, nodes } = loadTrailContent();
  const phases = nodes.filter((node) => node.kind === "phase").map((node) => node.phase);
  assert.deepEqual(levels.map((level) => level.id), ["lv1", "lv2", "lv3", "lv4", "lv5", "lv6", "lv7", "lv8"]);
  const all = levels.flatMap((level) => level.phases);
  assert.deepEqual([...all].sort((a, b) => a - b), phases);
  const order = levels.filter((level) => !level.parallel && !level.hidden).flatMap((level) => level.phases);
  const at = (phase) => order.indexOf(phase);
  // Bloco 1: JS → TS (ts-09) → Express → SQL → Python → descoberta.
  assert.deepEqual(order.slice(0, 3), [1, 0, 6]);
  assert.ok(at(6) < at(45) && at(45) < at(3) && at(3) < at(34) && at(34) < at(54));
  assert.ok(node(loadTrailContent(), "f45").items.some((item) => item.project === "mini-express"));
  assert.ok(!node(loadTrailContent(), "f09").items.some((item) => /nest/i.test(item.label)));
  // Bloco 2: Nest → API → Redis e BullMQ → HTML → React → Plateia v1.
  assert.ok(at(54) < at(44) && at(44) < at(26) && at(26) < at(46) && at(46) < at(28) && at(28) < at(43) && at(43) < at(53));
  // Bloco 3: LLM → RabbitMQ → embeddings → RAG → avaliação → agentes → Plateia v2.
  assert.ok(at(53) < at(8) && at(8) < at(7) && at(7) < at(40) && at(40) < at(35) && at(35) < at(49) && at(49) < at(41) && at(41) < at(50));
  // Bloco 4: pagamento → operação → memória e canais.
  assert.ok(at(50) < at(48) && at(48) < at(51) && at(51) < at(55));
  const plateia = loadTrailContent().nodes.filter((entry) => entry.items.some((item) => item.project === "plateia")).map((entry) => at(entry.phase));
  assert.ok(plateia.length >= 5 && plateia.every((index) => index >= 0));
  assert.equal(node(loadTrailContent(), "f06").firstUnit, "ts-01");
  assert.deepEqual(levels.filter((level) => level.compact).map((level) => level.id), ["lv5", "lv6", "lv8"]);
  assert.deepEqual(levels.filter((level) => level.parallel).map((level) => level.id), ["lv5", "lv6", "lv7"]);
  assert.deepEqual(levels.find((level) => level.id === "lv7").phases, [37, 29, 38, 39]);
  assert.deepEqual(levels.filter((level) => level.hidden).map((level) => level.id), ["lv8"]);
});

test("React fica na fase própria, fora de TypeScript e da API", () => {
  const c = loadTrailContent();
  assert.ok(!node(c, "f06").items.some((item) => /componentes|hooks/i.test(item.label)));
  assert.ok(node(c, "f43").items.some((item) => item.id === "f06-componentes-props"));
  assert.ok(node(c, "f43").items.some((item) => item.id === "f26-react-dados"));
});

test("fases com unidades são declaradas no conteúdo", () => {
  const withUnits = loadTrailContent()
    .nodes.filter((n) => n.units)
    .map((n) => n.phase);
  assert.deepEqual(withUnits, [1, 2, 3, 6, 9, 12]);
});

test("unidades opcionais da Fase 1 existem e não incluem as essenciais", () => {
  const optional = node(loadTrailContent(), "f01").optionalUnits;
  assert.equal(optional.length, 10);
  for (const id of ["js-09", "js-12", "js-13", "js-18", "js-23"]) {
    assert.ok(!optional.includes(id), `${id} é essencial`);
  }
});

test("ids de itens são únicos", () => {
  const ids = loadTrailContent().nodes.flatMap((n) => n.items.map((i) => i.id));
  assert.equal(new Set(ids).size, ids.length);
});

test("ids de itens são slugs curtos de palavras inteiras", () => {
  for (const n of loadTrailContent().nodes)
    for (const i of n.items) {
      assert.match(i.id, /^f\d{2}-[a-z0-9]+(-[a-z0-9]+){0,4}$/, i.id);
      assert.ok(i.id.length <= 32, `${i.id} tem mais de 32 caracteres`);
    }
});

test("fases sem unidades têm de 5 a 10 itens; em nível compacto, de 2 a 10", () => {
  const c = loadTrailContent();
  const compact = new Set(c.levels.filter((l) => l.compact).flatMap((l) => l.phases));
  for (const n of c.nodes.filter((n) => n.kind === "phase" && !n.units && n.phase !== 0)) {
    const min = compact.has(n.phase) ? 2 : 5;
    assert.ok(n.items.length >= min && n.items.length <= 10, `fase ${n.phase}`);
  }
});

test("fase de nível compacto aceita 2 itens e recusa 1", () => {
  const two = clone();
  node(two, "f05").items = node(two, "f05").items.slice(0, 2);
  assert.doesNotThrow(() => validateTrailContent(two));
  const one = clone();
  node(one, "f05").items = node(one, "f05").items.slice(0, 1);
  assert.throws(() => validateTrailContent(one), /f05: precisa de 2–10 itens \(tem 1\)/);
});

test("todo nó tem quem você é e o que vira", () => {
  assert.ok(
    loadTrailContent().nodes.every((n) => n.who.length > 20 && n.becomes.length > 10),
  );
});

test("conteúdo real passa na validação", () => {
  assert.doesNotThrow(() => validateTrailContent(clone()));
});

test("validação recusa id de nó duplicado", () => {
  const c = clone();
  node(c, "f06").id = "f05";
  assert.throws(() => validateTrailContent(c), /id de nó duplicado: f05/);
});

test("validação recusa id de item duplicado entre nós", () => {
  const c = clone();
  node(c, "f26").items[0].id = node(c, "f05").items[0].id;
  assert.throws(() => validateTrailContent(c), /id de item duplicado/);
});

test("validação recusa fase ausente", () => {
  const c = clone();
  c.nodes = c.nodes.filter((n) => n.id !== "f20");
  c.levels = c.levels.map((l) => ({ ...l, phases: l.phases.filter((p) => p !== 20) }));
  assert.throws(() => validateTrailContent(c), /fase 20 ausente/);
});

test("validação recusa quantidade de itens fora de 5–10", () => {
  const few = clone();
  node(few, "f42").items = node(few, "f42").items.slice(0, 4);
  assert.throws(() => validateTrailContent(few), /f42: precisa de 5–10 itens \(tem 4\)/);

  const many = clone();
  const f11 = node(many, "f26");
  f11.items = Array.from({ length: 11 }, (_, i) => ({
    id: `f26-extra-${i}`,
    label: `Extra ${i}`,
  }));
  assert.throws(
    () => validateTrailContent(many),
    /f26: precisa de 5–10 itens \(tem 11\)/,
  );
});

test("validação recusa optionalUnits sem units", () => {
  const c = clone();
  node(c, "f05").optionalUnits = ["js-10"];
  assert.throws(() => validateTrailContent(c), /f05: optionalUnits exige units: true/);
});

test("validação recusa nível que referencia fase desconhecida", () => {
  const c = clone();
  c.levels[0].phases.push(99);
  assert.throws(() => validateTrailContent(c), /lv1 referencia fase desconhecida: 99/);
});

test("validação aceita qualquer id lvN e recusa outros formatos", () => {
  const c = clone();
  c.levels.push({ id: "lv9", name: "Extra", phases: [] });
  assert.doesNotThrow(() => validateTrailContent(c));
  c.levels.push({ id: "nivel-x", name: "X", phases: [] });
  assert.throws(() => validateTrailContent(c), /nível desconhecido: nivel-x/);
});

test("compact só aceita booleano", () => {
  const c = clone();
  c.levels[0].compact = "sim";
  assert.throws(() => validateTrailContent(c), /compact deve ser booleano/);
});
