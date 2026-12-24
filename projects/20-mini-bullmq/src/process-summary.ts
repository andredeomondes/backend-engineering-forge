import type { SummaryProvider } from "./fake-provider.ts";

export type SummaryRequest = { ticketId: number; text: string; status: "pending" | "done" | "failed"; summary: string | null; attempts: number };
export interface SummaryStore {
  find(ticketId: number): Promise<SummaryRequest | null>;
  save(request: SummaryRequest): Promise<void>;
}

/** A regra do worker, sem fila. Pode ser chamada mais de uma vez para o mesmo chamado. */
export async function processSummary(ticketId: number, { store, provider }: { store: SummaryStore; provider: SummaryProvider }): Promise<"done" | "skipped"> {
  throw new Error("Escreva esta parte");
}

/** Chamada quando a fila desiste. Não pode apagar um resumo que já saiu. */
export async function markFailed(ticketId: number, store: SummaryStore): Promise<void> {
  throw new Error("Escreva esta parte");
}
