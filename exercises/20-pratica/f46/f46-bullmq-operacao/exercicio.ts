type Job = { id: string; tentativa: number; dados: unknown };
type Destino = "tentar" | "definitivo";
type Opcoes = {
  pegar(): Promise<Job | null>;
  processar(job: Job): Promise<void>;
  falhou(job: Job, erro: Error, destino: Destino): Promise<void>;
  maxTentativas: number;
};

export function criarWorker({ pegar, processar, falhou, maxTentativas }: Opcoes) {
// Estado do worker aqui.
  return {
    iniciar(): Promise<void> {
throw new Error("Escreva esta parte");
    },
    async encerrar(): Promise<void> {
throw new Error("Escreva esta parte");
    },
  };
}
