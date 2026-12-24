import { useEffect, useState } from "react";

type Ticket = { id: number; title: string };
export type Api = { list(signal?: AbortSignal): Promise<Ticket[]> };

export function criarApi(fetchFn: typeof fetch): Api {
throw new Error("Escreva esta parte");
}

export function TicketsPage({ api }: { api: Api }) {
return null;
}
