import assert from "node:assert/strict";
import { NotFoundException, type Type } from "@nestjs/common";
import { Test } from "@nestjs/testing";

export const TICKETS = "TICKETS"; // { find(id): Promise<Ticket | null>, save(ticket): Promise<void> }
export const NOTIFIER = "NOTIFIER"; // { closed(ticket): Promise<void> }

/** Lança erro se o service não cumprir as três regras. */
export async function verificar(Service: Type<{ close(id: number): Promise<void> }>): Promise<void> {
throw new Error("Escreva esta parte");
}
