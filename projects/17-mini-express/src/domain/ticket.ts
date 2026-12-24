export type Status = "open" | "in_progress" | "closed";
export type Ticket = { id: number; title: string; status: Status };

/** Traga do ts-09: devolve o título limpo ou null. */
export function parseTitle(input: unknown): string | null {
  throw new Error("Escreva esta parte");
}

/** Traga do ts-09: open → in_progress → closed, e mais nada. */
export function canChangeStatus(from: Status, to: Status): boolean {
  throw new Error("Escreva esta parte");
}
