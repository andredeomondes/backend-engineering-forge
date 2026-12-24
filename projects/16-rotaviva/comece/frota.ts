export type FleetEvent = { id: string; vehicle: string; type: "position" | "delivered"; at: number; stop?: string; lat?: number; lng?: number };
export type Vehicle = { position: { lat: number; lng: number; at: number } | null; delivered: string[] };
export type Stop = { id: string; load: number; from: number; to: number };
export type Leg = { stop: string; arrive: number };

/**
 * Estado final da frota. Eventos chegam repetidos e fora de ordem: qualquer ordem de chegada
 * precisa dar o mesmo resultado. Vale a posição com o maior `at`; no empate, o maior `id`.
 */
export function fleetState(events: FleetEvent[]): Record<string, Vehicle> {
  throw new Error("Escreva esta parte");
}

/**
 * Confere um plano sem confiar em quem o fez. Devolve as violações:
 * "capacidade", "fora_do_horario:ID", "faltou:ID", "repetido:ID", "desconhecido:ID".
 */
export function planViolations(route: Leg[], stops: Stop[], capacity: number): string[] {
  throw new Error("Escreva esta parte");
}
