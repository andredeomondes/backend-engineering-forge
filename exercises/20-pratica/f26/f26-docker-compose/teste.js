import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const ler = (file) => readFileSync(path.join(import.meta.dirname, file), "utf8");
const linhas = ler("Dockerfile").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
const compose = parse(ler("compose.yaml")) ?? {};

test("Dockerfile: estágios com versão fixa", () => {
  const from = linhas.filter((l) => /^FROM /i.test(l));
  assert.ok(from.length >= 2, "use pelo menos dois estágios");
  const nomes = from.map((l) => / AS (\S+)/i.exec(l)?.[1]).filter(Boolean);
  for (const l of from) {
    const imagem = l.split(/\s+/)[1];
    if (!nomes.includes(imagem)) assert.match(imagem, /:(?!latest)[\w.-]+/, `${imagem} precisa de versão`);
  }
});

test("Dockerfile: dependências em cache antes do código", () => {
  const pos = (re) => linhas.findIndex((l) => re.test(l));
  const pacote = pos(/^COPY .*package/i), ci = pos(/^RUN .*npm ci/i), codigo = pos(/^COPY \. /i);
  assert.ok(pacote >= 0 && ci > pacote && codigo > ci, "ordem esperada: copiar package*.json, npm ci, copiar o resto");
});

test("Dockerfile: final sem root e com CMD em lista", () => {
  const final = linhas.slice(linhas.findLastIndex((l) => /^FROM /i.test(l)));
  const user = final.filter((l) => /^USER /i.test(l)).at(-1);
  assert.ok(user && !/root|\s0$/.test(user), "falta um USER sem privilégio");
  assert.ok(final.some((l) => /^CMD \[.*\]$/i.test(l)), "use CMD [\"node\", ...]");
});

test("compose: api espera o banco saudável e nada de senha no arquivo", () => {
  const { api, db } = compose.services ?? {};
  assert.ok(api && db, "faltam os serviços api e db");
  assert.equal(api.depends_on?.db?.condition, "service_healthy");
  assert.ok(db.healthcheck?.test, "db sem healthcheck");
  const volume = String(db.volumes?.[0] ?? "").split(":")[0];
  assert.ok(Object.hasOwn(compose.volumes ?? {}, volume), "use um volume nomeado");
  assert.match(JSON.stringify(db.environment ?? ""), /POSTGRES_PASSWORD[=":]+\$\{\w+/, "a senha deve vir de ${VARIAVEL}");
});
