export type Reserva = { lugar: string; nome: string; email: string };
export type Erro = { linha: number; motivo: string };

export function conferir(texto: string, ocupados: Set<string>): { validas: Reserva[]; erros: Erro[] } {
  throw new Error("Escreva esta parte");
}
