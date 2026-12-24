export type Relation = { type: "altera" | "revoga" | "prorroga"; from: string; to: string; on: string; until?: string; text?: string };
export type Act = { id: string; validFrom: string; validTo?: string; text: string };
export type Answer = { status: "vigente"; text: string; since: string; by: string } | { status: "nao_publicado" | "revogado" | "vencido"; by?: string };

/**
 * O que vale em uma data (AAAA-MM-DD, inclusive)?
 * - "altera" troca o texto a partir de `on`; `by` diz qual ato deu o texto atual;
 * - "revoga" encerra a partir de `on`; se o ato que revogou for revogado, o antigo NÃO volta sozinho;
 * - "prorroga" muda o fim para `until`, mas não ressuscita o que já venceu antes de `on`.
 */
export function validOn(act: Act, relations: Relation[], date: string): Answer {
  throw new Error("Escreva esta parte");
}

/** Lê "Altera o Decreto nº 12, de 2024" e parecidos. Devolve null se não houver relação clara. */
export function readRelation(sentence: string): { type: Relation["type"]; target: string } | null {
  throw new Error("Escreva esta parte");
}
