export type Reserva = { id: number; status: "held" | "sold" | "released"; ate: Date };
export type Repo = { buscar(id: number): Promise<Reserva | null>; soltar(id: number, ate: Date): Promise<boolean>; vencidas(agora: Date): Promise<Reserva[]> };
export type Fila = { add(nome: string, dados: { reservaId: number }, opcoes: { jobId: string; delay: number; removeOnComplete: boolean }): Promise<unknown> };

export function criarExpiracao({ fila, repo, relogio }: { fila: Fila; repo: Repo; relogio: () => Date }) {
  throw new Error("Escreva esta parte");
}
