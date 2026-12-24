import { useState } from "react";

export type Ticket = { id: number; title: string; status: "open" | "in_progress" | "closed" };
const nomes = { open: "Aberto", in_progress: "Em atendimento", closed: "Fechado" };

export function TicketItem({ ticket }: { ticket: Ticket }) {
return null;
}

export function TicketList({ tickets }: { tickets: Ticket[] }) {
return null;
}
