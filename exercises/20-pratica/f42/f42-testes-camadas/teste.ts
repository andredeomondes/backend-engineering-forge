import assert from "node:assert/strict";
import test from "node:test";
import { novoBanco } from "../../_apoio/banco.js";

import { contrato } from "./exercicio.ts";

const memoria = (defeito = "") => async () => {
  const itens: any[] = [];
  return {
    async create({ title }: { title: string }) {
      const item = { id: defeito === "id" ? 1 : itens.length + 1, title, status: "open" };
      itens.push(item);
      return defeito === "referencia" ? item : { ...item };
    },
    async list(status?: string) {
      const achados = itens.filter((x) => defeito === "filtro" || !status || x.status === status);
      const copia = defeito === "referencia" ? achados : achados.map((x) => ({ ...x }));
      return defeito === "ordem" ? copia : copia.reverse();
    },
  };
};
const postgres = async () => {
  const db = await novoBanco();
  await db.exec("CREATE TABLE tickets (id serial PRIMARY KEY, title text NOT NULL, status text NOT NULL DEFAULT 'open')");
  return {
    create: async ({ title }: { title: string }) => (await db.query<any>("INSERT INTO tickets (title) VALUES ($1) RETURNING *", [title])).rows[0],
    list: async (status?: string) => (await db.query<any>("SELECT * FROM tickets WHERE $1::text IS NULL OR status = $1 ORDER BY id DESC", [status ?? null])).rows,
  };
};

test("as versões certas passam: memória e PostgreSQL", async () => {
  await contrato(memoria());
  await contrato(postgres);
});
for (const defeito of ["id", "ordem", "filtro", "referencia"])
  test(`o contrato percebe o defeito de ${defeito}`, async () => {
    await contrato(memoria());
    await assert.rejects(async () => contrato(memoria(defeito)), "o defeito passou");
  });
