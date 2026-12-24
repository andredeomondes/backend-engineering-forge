import { z } from "zod";

type Mensagem = { role: "user" | "assistant"; content: string };
type Modelo = (mensagens: Mensagem[]) => Promise<string>;

export class RespostaInvalida extends Error {}

export const resumoSchema =
z.any();

export async function gerarResumo(modelo: Modelo, chamado: string): Promise<{ summary: string; priority: string }> {
throw new Error("Escreva esta parte");
}
