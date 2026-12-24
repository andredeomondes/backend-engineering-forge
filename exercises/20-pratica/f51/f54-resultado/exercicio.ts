export type Medida = { nome: string; unidade: string; antes: number[]; depois: number[]; melhor: "menor" | "maior" };
export type Linha = { nome: string; antes: number | null; depois: number | null; veredito: string; frase: string };

export function resumir(medidas: Medida[]): Linha[] {
  throw new Error("Escreva esta parte");
}
