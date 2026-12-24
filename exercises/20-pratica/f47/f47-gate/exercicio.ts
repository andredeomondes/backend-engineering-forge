type Resumo = { ticketId: number; status: "pending" | "failed" | "done"; pedidoEm: number; tentativas: number };
type Entrada = {
  resumos: { pendentes(): Promise<Resumo[]> };
  fila: { adicionar(dados: { ticketId: number }, opcoes: { jobId: string }): Promise<void> };
  agora: number;
  limite: number;
};

export async function recuperar({ resumos, fila, agora, limite }: Entrada): Promise<{ enfileirados: number[]; falhas: number[] }> {
throw new Error("Escreva esta parte");
}
