export type Ticket = { id: number; createdAt: number };

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function paginar(tickets: Ticket[], { limit = 20, cursor }: { limit?: number; cursor?: string } = {}): { items: Ticket[]; nextCursor: string | null } {
throw new Error("Escreva esta parte");
}
