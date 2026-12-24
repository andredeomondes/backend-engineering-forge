export type Meta = { nome: string; hoje: number; desejado: number; comoMedir: string };
export type Escopo = { dores: string[]; entra: Array<{ item: string; dor: string }>; fora: string[]; meta: Meta | null };

export function revisarEscopo(escopo: Escopo): string[] {
  throw new Error("Escreva esta parte");
}
