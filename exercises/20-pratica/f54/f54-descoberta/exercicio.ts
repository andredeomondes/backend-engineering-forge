export type Relato = { quem: string; dor: string; vezesPorMes: number; minutos: number; evidencia: "viu" | "contou" | "achismo" };
export type Linha = { dor: string; pessoas: number; horasPorMes: number; confianca: "alta" | "baixa" };

export function priorizar(relatos: Relato[]): { ranking: Linha[]; hipoteses: string[] } {
  throw new Error("Escreva esta parte");
}
