export type Field = { name: string; value: string; confidence: number };
export type Sample = { confidence: number; correct: boolean };

/** Dígitos verificadores do CNPJ (só números, com ou sem pontuação). */
export function validCnpj(input: string): boolean {
  throw new Error("Escreva esta parte");
}

/**
 * Menor confiança que mantém o erro dos aprovados em até `maxError`. Aprovados são os que têm
 * confiança >= corte. Sem corte possível, devolve null: tudo vai para revisão.
 */
export function chooseCut(samples: Sample[], maxError: number): number | null {
  throw new Error("Escreva esta parte");
}

/** "post" só se todas as regras passam E todo campo está acima do corte. Regra vale mais que confiança. */
export function decide(fields: Field[], items: number[], cut: number | null): { decision: "post" | "review"; reasons: string[] } {
  throw new Error("Escreva esta parte");
}
