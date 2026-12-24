import type { PGlite } from "@electric-sql/pglite";

export type Status = "open" | "in_progress" | "closed";
export type Ticket = { id: number; title: string; status: Status; requesterId: number };

export class TicketRepository {
  private readonly db: PGlite;
  constructor(db: PGlite) {
    this.db = db;
  }

  async create(input: { title: string; requesterId: number }): Promise<Ticket> {
throw new Error("Escreva esta parte");
  }

  async list(filter: { status?: Status } = {}): Promise<Ticket[]> {
throw new Error("Escreva esta parte");
  }

  async changeStatus(id: number, from: Status, to: Status): Promise<boolean> {
throw new Error("Escreva esta parte");
  }
}
