export type Ticket = { id: number; title: string; status: "open" | "in_progress" | "closed"; createdAt: number };

/** Lista chamados: do mais novo ao mais antigo, com filtro opcional por status e por texto do título. */
export function listTickets(tickets: Ticket[], filter: { status?: Ticket["status"]; text?: string } = {}): Ticket[] {
 return tickets
   .sort((a, b) => b.createdAt - a.createdAt)
   .filter((ticket) => !filter.status || ticket.status.includes(filter.status))
   .filter((ticket) => !filter.text || ticket.title.includes(filter.text));
}

/** Próximo id: um a mais que o maior já usado. */
export function nextId(tickets: Ticket[]): number {
 return tickets.length + 1;
}
