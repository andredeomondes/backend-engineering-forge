import assert from "node:assert/strict";
import test from "node:test";

import { useTempDatabase } from "./test-helpers.js";

useTempDatabase();
const theory = await import("./theory.js");
const db = await import("./database.js");
const services = await import("./services.js");

test("item sem página de teoria devolve markdown nulo e nota vazia", () => {
  const page = theory.getTheory("f00-painel-web-local");
  assert.equal(page.markdown, null);
  assert.equal(page.readingMinutes, 0);
  assert.deepEqual(page.note, { summary: "", mindmap: "", updatedAt: null });
});

test("item inexistente ou com id inválido é recusado", () => {
  assert.throws(() => theory.getTheory("nao-existe"), /não encontrado/);
  assert.throws(() => theory.getTheory("../etc/passwd"), /inválido/);
  assert.throws(() => theory.saveTheoryNote("nao-existe", { summary: "x" }), /não encontrado/);
});

test("resumo e mapa mental são salvos separadamente e sobrevivem ao backup", () => {
  theory.saveTheoryNote("f00-http", { summary: "Pedido e resposta." });
  theory.saveTheoryNote("f00-http", { mindmap: '{"elements":[]}' });
  const saved = theory.getTheory("f00-http").note;
  assert.equal(saved.summary, "Pedido e resposta.");
  assert.equal(saved.mindmap, '{"elements":[]}');
  const backup = services.exportData();
  assert.equal(backup.studyNotes.length, 1);
  db.restoreData({ ...backup, studyNotes: [{ itemId: "f00-http", summary: "Outro", mindmap: "", updatedAt: null }] });
  assert.equal(theory.getTheory("f00-http").note.summary, "Outro");
});

test("mapa mental precisa ser JSON e resumo precisa caber no limite", () => {
  assert.throws(() => theory.saveTheoryNote("f00-http", { mindmap: "{quebrado" }));
  assert.throws(() => theory.saveTheoryNote("f00-http", { summary: "x".repeat(20_001) }), /grande demais/);
});

test("tempo de leitura ignora blocos de código", () => {
  const text = "palavra ".repeat(400) + "\n```js\n" + "codigo ".repeat(900) + "\n```\n";
  assert.equal(theory.readingMinutes(text), 2);
});

test("cada página de docs/lessons corresponde a um item da trilha e tem a estrutura mínima", async () => {
  const { readdirSync } = await import("node:fs");
  const path = await import("node:path");
  const files = readdirSync(theory.LESSONS_DIR, { recursive: true }).filter((name) => String(name).endsWith(".md"));
  assert.ok(files.length >= 6);
  for (const file of files) {
    const [nodeId, name] = String(file).split(path.sep);
    const itemId = name.replace(/\.md$/, "");
    const page = theory.getTheory(itemId);
    assert.equal(page.nodeId, nodeId, `${file} está na pasta do nó errado`);
    assert.match(page.markdown, /^# .+/, `${file} sem título`);
    assert.match(page.markdown, /\n## Teste-se\n/, `${file} sem seção Teste-se`);
    assert.match(page.markdown, /\n## Para registrar no seu resumo\n/, `${file} sem seção de resumo`);
    assert.ok(page.readingMinutes >= 1 && page.readingMinutes <= 15, `${file}: ${page.readingMinutes} min`);
  }
});

test("unidades de código também guardam resumo e mapa", async () => {
  const { listUnits } = await import("./curriculum.js");
  const unit = listUnits()[0];
  theory.saveTheoryNote(unit.id, { summary: "meu resumo" });
  const page = theory.getTheory(unit.id);
  assert.equal(page.markdown, null);
  assert.equal(page.note.summary, "meu resumo");
});
