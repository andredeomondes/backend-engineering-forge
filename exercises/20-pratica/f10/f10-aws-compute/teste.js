import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";

import { simular } from "./exercicio.js";

const tarefa = JSON.parse(readFileSync(path.join(import.meta.dirname, "tarefa.json"), "utf8"));
const api = tarefa.containerDefinitions?.find((c) => c.name === "api") ?? {};

test("roda em Fargate, com dois papéis separados", () => {
  assert.deepEqual([tarefa.requiresCompatibilities, tarefa.networkMode], [["FARGATE"], "awsvpc"]);
  assert.match(String(tarefa.cpu), /^\d+$/); assert.match(String(tarefa.memory), /^\d+$/);
  for (const papel of [tarefa.executionRoleArn, tarefa.taskRoleArn]) assert.match(papel ?? "", /^arn:aws:iam::\d{12}:role\//);
  assert.notEqual(tarefa.executionRoleArn, tarefa.taskRoleArn);
});
test("imagem pelo commit e segredo por referência", () => {
  assert.match(api.image ?? "", /:[0-9a-f]{7,40}$/);
  assert.match(api.secrets?.find((s) => s.name === "DATABASE_URL")?.valueFrom ?? "", /^arn:aws:secretsmanager:/);
  assert.ok(!api.environment?.some((v) => /url|senha|password|secret|token/i.test(v.name)), "segredo não vai em environment");
});
test("porta, saúde e tempo para encerrar", () => {
  assert.equal(api.portMappings?.[0]?.containerPort, 3000);
  assert.match(JSON.stringify(api.healthCheck?.command ?? ""), /\/health/);
  assert.ok(api.stopTimeout >= 30);
});
test("troca, volta ou espera", () => {
  const d = (texto) => simular([...texto].map((x) => x === "1"), { seguidos: 3, falhas: 3 });
  assert.deepEqual(["0111", "110110", "1010", "01010", "", "111000"].map(d), ["trocou", "esperando", "esperando", "voltou", "esperando", "trocou"]);
});
