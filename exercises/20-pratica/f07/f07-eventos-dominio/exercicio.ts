import { z } from "zod";

export type Tipo = "ticket.created" | "ticket.assigned";
export type Evento = { eventId: string; type: Tipo; version: number; occurredAt: string; data: Record<string, number> };
export type Leitura = { kind: "ok"; event: Evento } | { kind: "ignore" } | { kind: "invalid"; reason: string };

export function criarEvento(type: Tipo, dados: Record<string, unknown>, { id: eventId, agora }: { id: string; agora: Date }): Evento {
throw new Error("Escreva esta parte");
}

export function lerEvento(texto: string): Leitura {
throw new Error("Escreva esta parte");
}
