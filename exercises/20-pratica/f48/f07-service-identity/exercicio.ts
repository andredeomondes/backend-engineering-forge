import { sign, verify, type KeyObject } from "node:crypto";

type Corpo = { iss: string; aud: string; scope: string[]; iat: number; exp: number };

export class AcessoNegado extends Error {
  readonly motivo: "token" | "expirado" | "destino" | "escopo";
  constructor(motivo: AcessoNegado["motivo"]) {
    super(`Acesso negado: ${motivo}`);
    this.motivo = motivo;
  }
}

export function emitir({ iss, aud, scope }: Pick<Corpo, "iss" | "aud" | "scope">, chavePrivada: KeyObject, agora: number): string {
throw new Error("Escreva esta parte");
}

export function verificar(token: string, { aud, scope, chaves, agora }: { aud: string; scope: string; chaves: Record<string, KeyObject>; agora: number }): Corpo {
throw new Error("Escreva esta parte");
}
