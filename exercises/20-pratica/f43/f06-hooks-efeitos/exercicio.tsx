import { useEffect, useState } from "react";

type State = { state: "loading" } | { state: "ready"; tickets: string[] } | { state: "error" };
type Buscar = (status: string, signal: AbortSignal) => Promise<string[]>;

export function useTickets(status: string, buscar: Buscar): State {
throw new Error("Escreva esta parte");
}
