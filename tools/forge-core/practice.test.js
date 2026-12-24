import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import { useTempDatabase } from "./test-helpers.js";

useTempDatabase();
const theory = await import("./theory.js");
const practice = await import("./practice.js");
const { inlineImages } = await import("./inline-images.js");
const { loadTrailContent } = await import("./trail-content.js");
const { listProjects, listUnits } = await import("./curriculum.js");
const { WORKSPACE_ROOT } = await import("./paths.js");

const trail = loadTrailContent();
const stages = trail.levels.filter((level) => /^lv[1-4]$/.test(level.id));
const stageNodes = stages.flatMap((level) => level.phases.map((phase) => trail.nodes.find((node) => node.phase === phase)));
const items = stageNodes.flatMap((node) => node.items.map((item) => ({ node, item })));
const topics = items.filter(({ item }) => !item.project);
const read = (...parts) => readFileSync(path.join(WORKSPACE_ROOT, ...parts), "utf8");

test("todo tópico das quatro blocos tem teoria com diagrama", () => {
  const missing = topics.filter(({ node, item }) => {
    const file = path.join(theory.LESSONS_DIR, node.id, `${item.id}.md`);
    return !existsSync(file) || !/```(?:mermaid|animacao)|!\[/.test(readFileSync(file, "utf8"));
  });
  assert.deepEqual(missing.map(({ item }) => item.id), []);
});

test("todo tópico das quatro blocos tem exercício com enunciado, 3 dicas e testes", () => {
  assert.ok(topics.length > 100);
  const problems = topics.flatMap(({ node, item }) => {
    try {
      const page = practice.getPractice(node.id, item.id);
      const tests = page.support.some((file) => /^teste\.(?:js|ts|tsx|py)$/.test(file.name));
      const linked = read("docs", "lessons", node.id, `${item.id}.md`).includes(`npm run teste -- ${item.id}`);
      return page.statement.length > 80 && page.hints.length === 3 && tests && linked ? [] : [item.id];
    } catch (error) {
      return [`${item.id}: ${error.message}`];
    }
  });
  assert.deepEqual(problems, []);
});

test("não há exercício sem tópico na trilha", () => {
  const known = new Set(topics.map(({ node, item }) => `${node.id}/${item.id}`));
  const orphans = readdirSync(practice.PRACTICE_ROOT)
    .filter((name) => /^f\d{2}$/.test(name))
    .flatMap((name) => readdirSync(path.join(practice.PRACTICE_ROOT, name)).map((id) => `${name}/${id}`))
    .filter((id) => !known.has(id));
  assert.deepEqual(orphans, []);
});

test("todo projeto das etapas e todo projeto grande tem testes prontos", () => {
  const folders = readdirSync(path.join(WORKSPACE_ROOT, "projects"));
  const large = trail.nodes.find((node) => node.id === "f52").items;
  const without = [...items.map(({ item }) => item).filter((item) => item.project), ...large].filter((item) => {
    const folder = folders.find((name) => name.replace(/^\d+-/, "").replace(/-cli$/, "") === item.project.replace(/-cli$/, ""));
    return !folder || !readdirSync(path.join(WORKSPACE_ROOT, "projects", folder), { recursive: true })
      .some((name) => !name.includes("node_modules") && /(?:\.test\.[jt]s|[\\/]test_\w+\.py)$/.test(name));
  });
  assert.deepEqual(without.map((item) => item.id), []);
});

test("as unidades de JavaScript, TypeScript e SQL têm teoria e testes", () => {
  const without = listUnits().filter((unit) => ["javascript", "typescript", "sql"].includes(unit.track))
    .filter((unit) => !unit.exercises.length || unit.markdown.length < 1500 || !existsSync(unit.testPath));
  assert.deepEqual(without.map((unit) => unit.id), []);
});

test("o projeto final cita todas as fases das quatro blocos", () => {
  const guide = read("projects", "24-plateia", "README.md");
  assert.deepEqual(stageNodes.map((node) => node.id).filter((id) => !guide.includes(`| \`${id}\` `)), []);
});

test("itens de desenho abrem com um quadro válido, sem gravar nada", () => {
  for (const id of ["f53-desenhos", "f47-desenhos", "f50-desenhos", "f51-desenhos", "f53-reserva-lugar"]) {
    const page = theory.getTheory(id);
    assert.ok(JSON.parse(page.board).elements.length > 20, id);
    assert.equal(page.note.mindmap, "");
  }
});

test("salvar exige a revisão atual e recusa conteúdo inválido", () => {
  const { file } = theory.readItemPractice("f00-http");
  assert.throws(() => theory.saveItemPractice("f00-http", { content: "x", revision: "antiga" }), /mudou no disco/);
  assert.throws(() => theory.saveItemPractice("f00-http", { content: 1, revision: file.revision }), /128 KB/);
  assert.deepEqual(theory.saveItemPractice("f00-http", { content: file.content, revision: file.revision }), file);
  assert.throws(() => theory.readItemPractice("../f00-http"), /inválido/);
  assert.throws(() => practice.getPractice("..", "f00-http"), /não tem exercício/);
});

test("o resumo do pytest conta só o rodapé", () => {
  assert.deepEqual(practice.summarizePytest(1, "test_1 passed\n2 failed, 3 passed in 0.10s"), { success: false, passed: 3, failed: 2, total: 5 });
  assert.deepEqual(practice.summarizePytest(0, "6 passed in 0.02s\n"), { success: true, passed: 6, failed: 0, total: 6 });
  assert.equal(practice.summarizePytest(2, "1 error in 0.05s").failed, 1);
  assert.equal(practice.summarizePytest(0, "no tests ran in 0.01s").success, false);
});

test("imagens de docs/telas viram data URI, e nada fora dela é lido", () => {
  const here = path.join(WORKSPACE_ROOT, "docs", "lessons", "f28");
  assert.match(inlineImages("![a](../../telas/ticketatlas-lista.png)", here), /^!\[a\]\(data:image\/png;base64,/);
  for (const link of ["![a](../../../package.json)", "![a](../../telas/../../src-tauri/icons/icon.png)", "![a](https://x.dev/a.png)", "![a](../../telas/nao-existe.png)"])
    assert.equal(inlineImages(link, here), link);
  const broken = [...items.map(({ item }) => theory.getTheory(item.id).markdown), ...listProjects().map((project) => project.markdown)]
    .flatMap((markdown) => markdown?.match(/!\[[^\]]*\]\((?!data:|https?:)[^)]*\)/g) ?? []);
  assert.deepEqual(broken, []);
});

test("toda animação citada nas aulas existe, e nenhum passo aponta para um nó inexistente", async () => {
  const { scenes, sceneAt, sceneProblems } = await import("../forge-web/src/lib/lesson-scenes.ts");
  const used = new Set(items.flatMap(({ item }) => [...(theory.getTheory(item.id).markdown ?? "").matchAll(/```animacao\n([\w-]+)\n```/g)].map((match) => match[1])));
  assert.deepEqual([...used].sort(), Object.keys(scenes).sort());
  for (const [id, scene] of Object.entries(scenes)) {
    assert.deepEqual(sceneProblems(scene), [], id);
    assert.ok(scene.steps.length >= 5 && scene.steps.every((step, index) => sceneAt(scene, index).text === step.text), id);
    assert.ok(scene.nodes.every((node) => node.x - (node.w ?? 120) / 2 >= 0 && node.x + (node.w ?? 120) / 2 <= 720 && node.y <= 310), id);
  }
});
