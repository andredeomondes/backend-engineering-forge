import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import { useTempDatabase } from "./test-helpers.js";

// Os imports que leem o caminho do banco vêm depois daqui: paths.js fixa o caminho ao carregar.
const tempDatabase = useTempDatabase();
const { DATABASE_PATH, WORKSPACE_ROOT } = await import("./paths.js");
if (DATABASE_PATH !== tempDatabase) throw new Error("Este teste só pode rodar num banco temporário.");
const services = await import("./services.js");
const db = await import("./database.js");
const { listProjects, listUnits } = await import("./curriculum.js");
const { loadTrailContent } = await import("./trail-content.js");
const { projectGroups, projectProgression } = await import("../forge-web/src/lib/project-progression.ts");

const MIN = 60_000;
const T0 = Date.parse("2026-12-21T12:00:00Z");
const done = (...ids) => new Map(ids.map((id) => [id, { status: "completed" }]));
const sessions = () => db.listAllStudySessions();

test("nenhum ID da trilha anterior ao ADR 0011 sumiu", () => {
  const before = JSON.parse(readFileSync(new URL("./fixtures/trail-ids-antes-adr-0011.json", import.meta.url), "utf8"));
  const now = new Set(loadTrailContent().nodes.flatMap((node) => [node.id, ...node.items.map((item) => item.id)]));
  assert.deepEqual(before.filter((id) => !now.has(id)), []);
});

test("a próxima unidade pula as opcionais: depois da js-13 vem a js-18", () => {
  const units = listUnits();
  const order = services.essentialUnits(units);
  const essentials = ["js-01", "js-02", "js-03", "js-04", "js-05", "js-06", "js-07", "js-08", "js-09", "js-12"];
  assert.equal(services.resolveCurrentUnit(units, done(...essentials, "js-13"), "js-13", order).id, "js-18");
  assert.equal(services.resolveCurrentUnit(units, done("js-23", ...essentials, "js-13", "js-18", "js-19", "js-20", "js-21", "js-22"), "js-23", order).id, "ts-01");
  assert.ok(!order.some((unit) => ["js-14", "ts-05", "ts-06", "ts-07"].includes(unit.id) || unit.id.startsWith("java-")));
  // Uma opcional escolhida de propósito continua sendo a atual enquanto não for concluída.
  assert.equal(services.resolveCurrentUnit(units, done("js-13"), "js-14", order).id, "js-14");
});

test("cronômetro: sem atividade por mais de 15 min, conta só até o último sinal", () => {
  db.updateStudyTimer("start", "js-01", T0);
  db.updateStudyTimer("beat", null, T0 + 10 * MIN);
  assert.equal(db.readStudyTimer(T0 + 25 * MIN).startedAt, T0);
  const idle = db.readStudyTimer(T0 + 47 * 60 * MIN);
  assert.equal(idle.startedAt, null);
  assert.equal(idle.elapsedMs, 10 * MIN);
  const before = sessions().length;
  db.updateStudyTimer("finish", null, T0 + 47 * 60 * MIN);
  assert.equal(sessions().length, before + 1);
  assert.equal(sessions().reduce((sum, row) => sum + row.minutes, 0), 10);
});

test("cronômetro: se o app cair, ao reabrir ele fica pausado no último sinal", () => {
  db.updateStudyTimer("start", "js-01", T0);
  db.updateStudyTimer("beat", null, T0 + 3 * MIN);
  const timer = db.pauseStudyTimerOnStartup(T0 + 5 * MIN);
  assert.equal(timer.startedAt, null);
  assert.equal(timer.elapsedMs, 3 * MIN);
  // Retomar soma ao que já existia.
  db.updateStudyTimer("start", "js-01", T0 + 60 * MIN);
  assert.equal(db.updateStudyTimer("pause", null, T0 + 62 * MIN).elapsedMs, 5 * MIN);
  db.updateStudyTimer("finish", null, T0 + 62 * MIN);
});

test("cronômetro: sessão acima de 3 h só é salva com confirmação", () => {
  db.updateStudyTimer("start", "js-01", T0);
  const end = T0 + 200 * MIN;
  for (let at = T0; at < end; at += 10 * MIN) db.updateStudyTimer("beat", null, at);
  const before = sessions().length;
  assert.throws(() => db.updateStudyTimer("finish", null, end), /confirme a duração/);
  assert.equal(sessions().length, before);
  assert.ok(db.readStudyTimer(end).startedAt !== null, "a contagem não pode se perder na recusa");
  db.updateStudyTimer("finish", null, end, { confirmed: true });
  assert.equal(sessions().length, before + 1);
});

test("semana de estudo vai de segunda a domingo", () => {
  const before = db.weekStudyMinutes("2026-03-04");
  const add = (date, minutes) => db.createStudySession({ date, minutes, summary: "teste", unitId: "js-01" });
  add("2026-03-01", 11); // domingo anterior
  add("2026-03-02", 20); // segunda
  add("2026-03-08", 30); // domingo
  add("2026-03-09", 13); // segunda seguinte
  assert.equal(before, 0);
  assert.equal(db.weekStudyMinutes("2026-03-04"), 50);
  assert.equal(db.weekStudyMinutes("2026-03-08"), 50);
});

test("no máximo 3 revisões por dia, uma por unidade, com os pré-requisitos primeiro", () => {
  const units = listUnits();
  const insert = db.getDatabase().prepare(
    "INSERT INTO reviews (unit_id, cycle_days, scheduled_for) VALUES (?, ?, ?)");
  const current = units.find((unit) => unit.prerequisites?.length);
  const needed = current.prerequisites[0];
  const others = units.map((unit) => unit.id).filter((id) => !current.prerequisites.includes(id)).slice(0, 4);
  others.forEach((id, index) => insert.run(id, 2, `2026-01-0${index + 1}`));
  insert.run(others[0], 7, "2026-01-05");
  insert.run(needed, 2, "2026-02-01");

  const today = services.todayReviews(units, current.id);
  assert.equal(today.length, 3);
  assert.equal(today[0].unitId, needed);
  assert.equal(new Set(today.map((review) => review.unitId)).size, 3);

  services.finishReview(today[0].id, 4);
  assert.equal(services.todayReviews(units, current.id).length, 2, "concluir uma não puxa outra no mesmo dia");
  assert.equal(services.getReviews().filter((review) => review.due).length, 5, "as demais continuam guardadas");
});

test("conclusão mostra se veio dos testes ou de marcação", () => {
  services.markAllMissions("js-01");
  const unit = services.getDashboard().units.find((entry) => entry.id === "js-01");
  assert.equal(unit.status, "completed");
  assert.equal(unit.evidence, "manual");
  assert.equal(services.getDashboard().units.find((entry) => entry.id === "js-02").evidence, null);
});

test("nível de agente começa em L0, muda só por escolha e recusa valor inválido", () => {
  assert.equal(services.getAgentLevel().id, "L0");
  assert.equal(services.setAgentLevel("L1").id, "L1");
  assert.throws(() => services.setAgentLevel("L9"), /inválido/);
  assert.equal(services.getAgentLevel().id, "L1");
});

test("a aba Projetos mostra cada projeto uma vez, em um dos quatro grupos", () => {
  const slugs = listProjects().map((project) => project.id.replace(/^project-\d+-/, "")).sort();
  assert.deepEqual(projectProgression.map((project) => project.id).sort(), slugs);
  assert.deepEqual(projectGroups.map((group) => group.id), ["mini", "principal", "grande", "opcional"]);
  for (const group of projectGroups) assert.ok(projectProgression.some((project) => project.group === group.id));
});

test("marcos antigos do TicketAtlas e do App de treino mantêm o ID salvo no navegador", () => {
  const source = readFileSync(path.join(WORKSPACE_ROOT, "tools/forge-web/src/components/ProjectsView.tsx"), "utf8");
  for (const id of ["primeiro-fluxo", "express", "postgres", "browser", "react", "nest", "operation", "rag",
    "regras", "mcp", "agente", "roteador", "gateway", "producao"]) {
    assert.match(source, new RegExp(`\\{ id: "${id}", title:`), id);
  }
});
