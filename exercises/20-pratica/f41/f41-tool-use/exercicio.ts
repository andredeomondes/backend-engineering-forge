import { z } from "zod";

type Usuario = { userId: number; role: string };
type Tool = { schema: z.ZodType; escrita: boolean; run(args: any, usuario: Usuario): Promise<unknown> };
type Saida = { ok: boolean; content: string; proposta?: { name: string; args: unknown } };

export class LimiteDeChamadas extends Error {}

export function criarExecutor(tools: Record<string, Tool>, limites: { chamadas: number; caracteres: number }) {
// Estado desta conversa.
  return {
    async executar({ name, args }: { name: string; args: unknown }, usuario: Usuario): Promise<Saida> {
throw new Error("Escreva esta parte");
    },
  };
}
