import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

type Usuario = { userId: number; role: "requester" | "agent" };
const HORA = 60 * 60 * 1000;

export function hashSenha(senha: string): string {
throw new Error("Escreva esta parte");
}

export function conferirSenha(senha: string, guardado: string): boolean {
throw new Error("Escreva esta parte");
}

export function criarToken(usuario: Usuario, segredo: string, agora = Date.now()): string {
throw new Error("Escreva esta parte");
}

export function lerToken(token: string, segredo: string, agora = Date.now()): Usuario | null {
throw new Error("Escreva esta parte");
}

/** Código HTTP para quem tenta ler um chamado. */
export function podeLer(usuario: Usuario | null, chamado: { requesterId: number }): 200 | 401 | 404 {
throw new Error("Escreva esta parte");
}
