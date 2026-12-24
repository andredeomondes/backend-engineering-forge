type Chamado = { id: number; title: string; updatedAt: number };
export type Portas = {
  chamados: { abertos(): Promise<Chamado[]> };
  relogio: { agora(): number };
  avisos: { escalar(id: number, horasParado: number): Promise<void> };
};
const HORA = 60 * 60 * 1000;

export function criarEscalador({ chamados, relogio, avisos }: Portas): () => Promise<number[]> {
throw new Error("Escreva esta parte");
}

export function chamadosEmMemoria(lista: Chamado[]): Portas["chamados"] {
throw new Error("Escreva esta parte");
}
