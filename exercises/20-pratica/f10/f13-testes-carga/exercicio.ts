export type Resposta = { status: number; ms: number; seatId?: number };
export type Degrau = { ritmo: number; p95: number; taxaDeErro: number };

export function percentil(tempos: number[], p: number): number {
  throw new Error("Escreva esta parte");
}

export function avaliar(respostas: Resposta[]): { p95: number; taxaDeErro: number; vendidos: number; vendaDupla: number[] } {
  throw new Error("Escreva esta parte");
}

export function limite(degraus: Degrau[], meta: { p95: number; taxaDeErro: number }): number {
  throw new Error("Escreva esta parte");
}
