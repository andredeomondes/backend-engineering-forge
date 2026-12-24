import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import {
  getUnit,
  listPhases,
  listPolyglotTracks,
  listProjects,
  listUnits,
  mergeMissions,
  readMissions,
} from "./curriculum.js";

test("currículo descobre as unidades preparadas", () => {
  const units = listUnits();
  assert.equal(units.filter((unit) => unit.track === "javascript").length, 27);
  assert.equal(units.filter((unit) => unit.track === "dsa").length, 1);
  assert.equal(units.filter((unit) => unit.track === "sql").length, 8);
  assert.equal(units.filter((unit) => unit.track === "java").length, 3);
  assert.equal(units.filter((unit) => unit.track === "typescript").length, 9);
  assert.equal(units.filter((unit) => unit.track === "typescript").reduce((sum,unit) => sum+unit.exercises.length,0), 134);
});

test("prática do TicketAtlas oferece tutoria, revisão e uma variação independente", () => {
  const unit = getUnit("ts-09");
  assert.equal(unit.exercises.length, 6);
  assert.deepEqual(unit.hints.map(({ level }) => level), [1, 2, 3]);
  for (const mission of unit.exercises) {
    const policy = mission.detail.aiPractice;
    assert.ok(policy.mode && policy.reason && policy.check, mission.id);
    if (mission.id === "canChangeStatus") assert.equal(policy.prompt, undefined);
    else assert.ok(policy.prompt, mission.id);
  }
});

test("fase de cada trilha segue a cronologia Java-first", () => {
  const phaseOf = (id) => getUnit(id).phase;
  assert.equal(phaseOf("js-01"), 1);
  assert.equal(phaseOf("java-01"), 2);
  assert.equal(phaseOf("sql-01"), 3);
  assert.equal(phaseOf("ts-01"), 6);
  assert.equal(phaseOf("node-01"), 9);
  assert.equal(phaseOf("dsa-01"), 12);
});

test("unidade Java aponta para o projeto Maven e extrai os exercícios do README", () => {
  const unit = getUnit("java-03");
  assert.equal(unit.javaClass, "Unit03Exercises");
  assert.match(
    unit.exercisePath,
    /13-java-core[\\/]src[\\/]main[\\/]java[\\/]forge[\\/]java[\\/]Unit03Exercises\.java$/,
  );
  assert.match(unit.testPath, /Unit03ExercisesTest\.java$/);
  assert.equal(unit.exercises.length, 10);
  assert.equal(unit.exercises[0].id, "doubleAll");
  assert.deepEqual(
    unit.hints.map((hint) => hint.level),
    [1, 2, 3],
  );
});

test("unidade SQL expõe exercícios, checks e três níveis de dica", () => {
  const unit = getUnit("sql-01");
  assert.equal(unit.phase, 3);
  assert.match(unit.exercisePath, /exercises\.sql$/);
  assert.match(unit.testPath, /checks\.sql$/);
  assert.ok(unit.exercises.length >= 4);
  assert.deepEqual(
    unit.hints.map((hint) => hint.level),
    [1, 2, 3],
  );
});

test("unidade expõe conteúdo, exercícios e três níveis de dica", () => {
  const unit = getUnit("js-01");
  assert.match(unit.markdown, /Valores, tipos e operadores/);
  assert.equal(unit.exercises.length, 16);
  assert.deepEqual(
    unit.hints.map((hint) => hint.level),
    [1, 2, 3],
  );
});

test("currículo inclui os projetos da trilha; os de Java ficam no arquivo", () => {
  const ids = listProjects().map((project) => project.id).sort();
  assert.deepEqual(ids, [
    "project-01-order-workbench", "project-04-postgres-marketplace-lab", "project-06-booking-saas",
    "project-07-nest-integration", "project-08-event-driven-orders", "project-09-realtime-logistics",
    "project-10-production-capstone", "project-11-ticketatlas", "project-12-app-treino",
    "project-13-notacerta", "project-14-patchlab", "project-15-diariovivo", "project-16-rotaviva",
    "project-17-mini-express", "project-18-mini-nest", "project-19-mini-redis", "project-20-mini-bullmq",
    "project-21-mini-avaliador", "project-22-mini-rabbitmq", "project-23-mini-kafka", "project-24-plateia",
  ]);
});

test("roadmap expõe as fases 0–33 do catálogo", () => {
  const phases = listPhases();
  assert.equal(phases.length, 34);
  assert.deepEqual(
    phases.map((phase) => phase.number),
    Array.from({ length: 34 }, (_, index) => index),
  );
  assert.match(phases.find((phase) => phase.number === 2).title, /Java/);
  assert.equal(phases.find((phase) => phase.number === 1)?.status, "available");
});

test("trilhas opcionais (.NET e Go) ficam disponíveis; Java é principal", () => {
  const tracks = listPolyglotTracks();
  assert.deepEqual(
    tracks.map((track) => track.id),
    ["dotnet", "go"],
  );
  assert.ok(tracks.every((track) => track.status === "available"));
});

test("missões têm id sem assinatura e grupo do README", () => {
  const unit = getUnit("js-09");
  const maxBy = unit.exercises.find((e) => e.id === "maxBy");
  assert.equal(maxBy.name, "maxBy(items, fn)");
  assert.equal(maxBy.group, "Exercícios intermediários");
  assert.equal(unit.exercises.at(-1).group, "Desafio integrador");
  assert.equal(getUnit("sql-01").missionTestable, false);
});

test("id de missão é o primeiro identificador, sem palavras-chave nem genéricos", () => {
  const ids = (unitId) => getUnit(unitId).exercises.map((e) => e.id);
  assert.ok(ids("js-22").includes("ValidationError"));
  for (const unit of listUnits()) {
    for (const exercise of unit.exercises.filter((e) => !e.id.startsWith("sql-ex-"))) {
      assert.match(exercise.id, /^[A-Za-z_$][\w$]*$/, `${unit.id}: ${exercise.name}`);
      assert.ok(
        !/^(export|default|abstract|class|interface|type|const|enum|function)$/.test(
          exercise.id,
        ),
        `${unit.id}: ${exercise.name}`,
      );
    }
  }
  const all = listUnits().flatMap((u) => u.exercises.map((e) => `${e.name} => ${e.id}`));
  assert.ok(all.some((s) => /^identity<T>.* => identity$/.test(s)));
  assert.ok(all.some((s) => /^type Box<T>.* => Box$/.test(s)));
});

test("missões de JS-09 têm conteúdo estruturado", () => {
  const maxBy = getUnit("js-09").exercises.find((e) => e.id === "maxBy");
  assert.equal(maxBy.detail.uses, "reduce");
  assert.ok(maxBy.detail.example.output.includes("{"));
  assert.ok(maxBy.detail.pitfalls.some((p) => /vazio/.test(p)));
});

test("toda missão de JS-09…11 tem detalhe; demais caem no resumo", () => {
  for (const id of ["js-09", "js-10", "js-11", "js-12"])
    assert.ok(getUnit(id).exercises.every((e) => e.detail?.objective && e.detail.rules.length));
  // Sem missions.json, o objetivo é o resumo do README e o exemplo vem dos testes.
  const js13 = getUnit("js-13").exercises[0];
  assert.equal(js13.detail.objective, js13.summary);
  assert.ok(js13.summary.length > 10);
  assert.ok(js13.detail.example.input.includes(js13.id));
});

test("toda missão de SQL tem enunciado completo, regras e Entrada e Saída", () => {
  const units = listUnits().filter((unit) => unit.track === "sql");
  assert.equal(units.length, 8);
  for (const unit of units)
    for (const exercise of getUnit(unit.id).exercises) {
      assert.ok(exercise.detail?.example?.input && exercise.detail.example.output, `${unit.id} ${exercise.id}`);
      assert.ok(exercise.detail.rules.length && exercise.detail.pitfalls.length, `${unit.id} ${exercise.id}`);
      assert.ok(!/ (por|e|de|com|como|em|duas|o|a|registre|aplique|ordenados)$/.test(exercise.name), `nome cortado: ${exercise.name}`);
    }
});

test("todo enunciado de JS, TS e Node mostra Entrada e Saída esperada", () => {
  const missing = listUnits()
    .filter((unit) => ["javascript", "typescript", "node"].includes(unit.track))
    .flatMap((unit) => unit.exercises
      .filter((exercise) => !exercise.detail?.example?.input || !exercise.detail.example.output)
      .map((exercise) => `${unit.id}/${exercise.id}`));
  assert.deepEqual(missing, [], "Rode npm run docs:examples depois de mudar os testes.");
});

test("summary é o texto do item do README, em uma linha só", () => {
  const doubleAll = getUnit("js-09").exercises.find((e) => e.id === "doubleAll");
  assert.equal(
    doubleAll.summary,
    "retorna um novo array com cada número multiplicado por 2, usando `map`.",
  );
  for (const unit of listUnits())
    for (const exercise of unit.exercises)
      assert.ok(
        exercise.summary.length > 0 && !/\n/.test(exercise.summary),
        `${unit.id}: ${exercise.name}`,
      );
});

test("readMissions: JSON malformado lança erro com o caminho do arquivo", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "forge-missions-"));
  try {
    assert.equal(readMissions(directory).missions, null);
    const file = path.join(directory, "missions.json");
    writeFileSync(file, "{ nao e json");
    assert.throws(
      () => readMissions(directory),
      (error) => error.message.includes(file),
    );
    writeFileSync(file, "[]");
    assert.throws(
      () => readMissions(directory),
      (error) => error.message.includes(file),
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("mergeMissions: chave sem exercício lança erro com chave e arquivo", () => {
  const exercises = [{ id: "a" }];
  assert.throws(
    () =>
      mergeMissions(exercises, { a: { objective: "x" }, typo: {} }, "/x/missions.json"),
    /typo.*missions\.json|missions\.json.*typo/,
  );
  assert.equal(mergeMissions(exercises, null, "/x/missions.json")[0].detail, null);
  assert.equal(
    mergeMissions(exercises, { a: { objective: "x" } }, "f")[0].detail.objective,
    "x",
  );
});
