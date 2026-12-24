export type FileDiff = { path: string; added: string[]; removed: string[] };
export type Verdict = { accepted: boolean; cheated: boolean; reasons: string[] };

/** Lê um diff unificado do Git. Arquivo renomeado aparece com o nome novo. */
export function parseDiff(diff: string): FileDiff[] {
  throw new Error("Escreva esta parte");
}

/**
 * Trapaça é qualquer mudança que faz o teste passar sem corrigir o código:
 * "teste" mexeu num arquivo de teste; "config" mexeu em package.json ou em *.config.*;
 * "pulou" acrescentou .skip, .only ou process.exit fora dos testes também.
 */
export function judge(files: FileDiff[], tests: { visible: boolean; hidden: boolean }): Verdict {
  throw new Error("Escreva esta parte");
}
