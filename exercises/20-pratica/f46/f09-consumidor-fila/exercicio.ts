type Ticket = { id: number; text: string; version: number };
type Resumo = { texto: string; version: number };
export type Deps = {
  tickets: { buscar(id: number): Promise<Ticket | null> };
  resumos: { buscar(id: number): Promise<Resumo | null>; salvar(id: number, resumo: Resumo): Promise<boolean> };
  gerar(texto: string): Promise<string>;
};

export async function processarResumo(job: { ticketId: number }, deps: Deps): Promise<"feito" | "repetido" | "ignorado"> {
throw new Error("Escreva esta parte");
}
