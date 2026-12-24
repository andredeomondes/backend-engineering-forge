// PostgreSQL de verdade, embutido (PGlite): não precisa de Docker. Cada chamada cria um banco vazio.
import { PGlite } from "@electric-sql/pglite";

export async function novoBanco({ vetor = false } = {}) {
  if (!vetor) return PGlite.create();
  const { vector } = await import("@electric-sql/pglite-pgvector");
  const db = await PGlite.create({ extensions: { vector } });
  await db.exec("CREATE EXTENSION vector");
  return db;
}
