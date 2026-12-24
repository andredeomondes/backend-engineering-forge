import type { SummaryRequest, SummaryStore } from "../src/process-summary.ts";

export class MemoryStore implements SummaryStore {
  private readonly requests = new Map<number, SummaryRequest>();
  constructor(ids: number[]) {
    for (const ticketId of ids) this.requests.set(ticketId, { ticketId, text: "Sem rede", status: "pending", summary: null, attempts: 0 });
  }
  async find(ticketId: number) {
    return structuredClone(this.requests.get(ticketId) ?? null);
  }
  async save(request: SummaryRequest) {
    this.requests.set(request.ticketId, structuredClone(request));
  }
}
