export type Status = "open" | "in_progress" | "closed";
export type Ticket = { id: number; title: string; status: Status };

/** A interface some em tempo de execução. Por isso o container usa este token. */
export const TICKET_REPOSITORY = Symbol("TICKET_REPOSITORY");

export interface TicketRepository {
  create(title: string): Promise<Ticket>;
  list(status?: Status): Promise<Ticket[]>;
  find(id: number): Promise<Ticket | null>;
  save(ticket: Ticket): Promise<void>;
}

export class InMemoryTicketRepository implements TicketRepository {
  // Guarde os chamados e devolva cópias.
}
