import assert from "node:assert/strict";

export type Ticket = { id: number; title: string; status: string };
export type TicketRepository = { create(input: { title: string }): Promise<Ticket>; list(status?: string): Promise<Ticket[]> };

/** Lança erro se o repositório descumprir alguma das quatro regras. */
export async function contrato(criar: () => Promise<TicketRepository>): Promise<void> {
throw new Error("Escreva esta parte");
}
