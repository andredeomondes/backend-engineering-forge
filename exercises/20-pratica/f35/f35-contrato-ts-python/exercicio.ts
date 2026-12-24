import { z } from "zod";

type Opcoes = { url: string; token: string; prazoMs: number; fetchFn: typeof fetch };
export type Answer = { status: string; text: string; sources: string[] };
export type Resultado = { kind: "ok"; answer: Answer } | { kind: "unavailable" } | { kind: "bug"; detail: string };

export function criarClienteIa({ url, token, prazoMs, fetchFn }: Opcoes) {
  return {
    async answer(pergunta: { question: string; role: string }, requestId: string): Promise<Resultado> {
throw new Error("Escreva esta parte");
    },
  };
}
