import { useState } from "react";

type Status = "open" | "in_progress" | "closed";
export type Filter = Status | "all";
export type Ticket = { id: number; title: string; status: Status };

export function StatusTabs(props: { value: Filter; onChange: (value: Filter) => void; counts: Record<Filter, number> }) {
return null;
}

export function Board({ tickets }: { tickets: Ticket[] }) {
return null;
}
