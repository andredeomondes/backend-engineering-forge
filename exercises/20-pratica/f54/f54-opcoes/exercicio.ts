export type Opcao = { nome: string; resolve: string[]; semanas: number; custoMes: number; piora: string };
export type Limites = { dor: string; semanas: number; custoMes: number };

export function comparar(opcoes: Opcao[], limites: Limites): { mostrar: string[]; descartadas: Array<{ nome: string; motivo: string }>; recomendada: string | null; aviso: string | null } {
  throw new Error("Escreva esta parte");
}
