import { useCallback, useEffect, useState, type FormEvent } from "react";

type Ticket = { id: number; title: string };
export type Api = { list(): Promise<Ticket[]>; create(title: string): Promise<Ticket> };

export function TicketsScreen({ api }: { api: Api }) {
return null;
}
