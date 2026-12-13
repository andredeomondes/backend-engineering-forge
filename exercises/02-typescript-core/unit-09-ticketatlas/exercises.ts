export type Status = "open" | "in_progress" | "closed";

export type TicketDraft = { title: string };
export type Ticket = TicketDraft & { id: number; status: Status };
export type SummaryProvider = (ticket: Ticket) => Promise<unknown>;

export function parseTicketInput(_input: unknown): TicketDraft | null {
  throw new Error("Implemente a validação da entrada.");
}

export function listTickets(tickets: readonly Ticket[], status?: Status): readonly Ticket[] {
  if (status === undefined) return tickets;
  return tickets.filter((ticket) => ticket.status !== status);
}

export function assertOpenTickets(_list: typeof listTickets): void {
  throw new Error("Escreva o teste de regressão.");
}

// Proposta para revisão. A resposta do provedor é um dado externo.
export async function summarizeTicket(ticket: Ticket, generate: SummaryProvider): Promise<string> {
  const result = await generate(ticket) as { summary: string };
  return result.summary;
}

export function canChangeStatus(_from: Status, _to: Status): boolean {
  throw new Error("Implemente a regra de transição.");
}

export async function handleTicketRequest(_request: Request, _tickets: Ticket[]): Promise<Response> {
  throw new Error("Implemente o primeiro fluxo HTTP do TicketAtlas.");
}
