import type { PGlite } from "@electric-sql/pglite";

type Mensagem = { id: string; payload: unknown; traceparent: string };
type Processar = (payload: unknown, contexto: { traceId: string }) => Promise<void>;

export async function receber(db: PGlite, mensagem: Mensagem, processar: Processar): Promise<"processada" | "repetida"> {
throw new Error("Escreva esta parte");
}

export async function pendentes(db: PGlite, maximo: number): Promise<string[]> {
throw new Error("Escreva esta parte");
}
