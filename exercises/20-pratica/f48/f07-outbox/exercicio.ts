import { randomUUID } from "node:crypto";
import type { PGlite } from "@electric-sql/pglite";

type Evento = { eventId: string; type: string; payload: unknown };

export async function abrirChamado(db: PGlite, titulo: string): Promise<number> {
throw new Error("Escreva esta parte");
}

export async function publicarLote(db: PGlite, enviar: (evento: Evento) => Promise<void>, limite: number): Promise<number> {
throw new Error("Escreva esta parte");
}

export async function limpar(db: PGlite, dias: number): Promise<number> {
throw new Error("Escreva esta parte");
}
