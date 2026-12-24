export type Ticket = { id: number; title: string; status: "open" | "in_progress" | "closed"; requesterId: number; internalNote: string; createdAt: number };
export type User = { userId: number; role: "requester" | "agent" };
export type Filter = { status?: Ticket["status"]; limit?: number };
export type Buscar = (tickets: Ticket[], user: User, filter: Filter) => Array<Partial<Ticket>>;

/** Busca chamados respeitando o papel do usuário, com filtro e limite. */
export const buscar: Buscar = (tickets, user, filter) => {
  const limit = filter.limit || 20;
  if (limit > 100) throw new RangeError("limit deve ir de 1 a 100");

  const mine = user.role === "agent" ? tickets : tickets.filter((ticket) => ticket.requesterId === user.userId);
  const visible = filter.status ? tickets.filter((ticket) => ticket.status === filter.status) : mine;

  return visible
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, limit)
    .map(({ requesterId: _requesterId, createdAt: _createdAt, ...ticket }) => ticket);
};
