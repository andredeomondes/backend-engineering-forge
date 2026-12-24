type Campo = { type: string; required?: boolean };
type Rota = { body?: Record<string, Campo>; response?: Record<string, Campo> };
export type Contrato = Record<string, Rota>;

export function quebras(antes: Contrato, depois: Contrato): string[] {
throw new Error("Escreva esta parte");
}
