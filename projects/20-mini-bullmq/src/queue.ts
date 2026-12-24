import { Queue, Worker, type ConnectionOptions } from "bullmq";
import { markFailed, processSummary, type SummaryStore } from "./process-summary.ts";
import type { SummaryProvider } from "./fake-provider.ts";

type Settings = { name: string; connection: ConnectionOptions; attempts: number; backoffMs: number };

/** Lado da API: põe na fila só o id do chamado. */
export function createSummaryQueue({ name, connection, attempts, backoffMs }: Settings) {
  const queue = new Queue<{ ticketId: number }>(name, { connection });
  return {
    /** O mesmo pedido, duas vezes, não pode gerar dois trabalhos ativos. */
    async enqueue(ticketId: number): Promise<void> {
      throw new Error("Escreva esta parte");
    },
    /** O operador manda tentar de novo um trabalho que esgotou as tentativas. */
    async retry(ticketId: number): Promise<void> {
      throw new Error("Escreva esta parte");
    },
    close: () => queue.close(),
  };
}

/** Lado do worker: chama a regra e registra quando a fila desiste. */
export function createSummaryWorker({ name, connection }: Settings, deps: { store: SummaryStore; provider: SummaryProvider }) {
  throw new Error("Escreva esta parte");
}
