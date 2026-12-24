import { AsyncLocalStorage } from "node:async_hooks";

type Atributos = Record<string, unknown>;
export type Span = { traceId: string; id: string; parentId: string | null; nome: string; inicio: number; fim: number; status: "ok" | "erro"; atributos: Atributos };
type Opcoes = { agora(): number; novoId(): string; exportar(span: Span): void };

export function criarRastreador({ agora, novoId, exportar }: Opcoes) {
// Guarde o span atual aqui.
  return {
    async rodar<T>(nome: string, atributos: Atributos, fn: (span: { anotar(mais: Atributos): void }) => Promise<T> | T): Promise<T> {
throw new Error("Escreva esta parte");
    },
  };
}
