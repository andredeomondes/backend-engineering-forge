import { AsyncLocalStorage } from "node:async_hooks";

type Campos = Record<string, unknown>;
type Nivel = "debug" | "info" | "warn" | "error";

export function comContexto<T>(campos: Campos, fn: () => T): T {
throw new Error("Escreva esta parte");
}

export function criarLogger({ escrever, agora, nivel }: { escrever(linha: string): void; agora(): Date; nivel: Nivel }) {
  const registrar = (level: Nivel, msg: string, campos: Campos = {}): void => {
throw new Error("Escreva esta parte");
  };
  return {
    debug: (msg: string, campos?: Campos) => registrar("debug", msg, campos),
    info: (msg: string, campos?: Campos) => registrar("info", msg, campos),
    warn: (msg: string, campos?: Campos) => registrar("warn", msg, campos),
    error: (msg: string, campos?: Campos) => registrar("error", msg, campos),
  };
}
