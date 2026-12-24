export type AgentEvent = { eventId: string; ticketId: string; type: "model.called" | "proposal.created" | "proposal.decided"; costMicros: number; approved: boolean | null; occurredAt: string };
export type DailyMetric = { day: string; costMicros: number; proposals: number; approvals: number };
export type State = { seen: Set<string>; days: Map<string, DailyMetric> };

export const emptyState = (): State => ({ seen: new Set(), days: new Map() });

/**
 * Aplica um evento e devolve se ele contou. Repetido devolve false e não muda nada.
 * O dia é o de occurredAt, em UTC. Custo em micros de dólar: número inteiro.
 */
export function applyEvent(state: State, event: AgentEvent): boolean {
  throw new Error("Escreva esta parte");
}

/** Relatório em ordem de dia, com a taxa de aprovação (null sem propostas). */
export function report(state: State): Array<DailyMetric & { approvalRate: number | null }> {
  throw new Error("Escreva esta parte");
}
