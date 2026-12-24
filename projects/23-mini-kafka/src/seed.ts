import type { AgentEvent } from "./apply-event.ts";

/** Sorteio com semente: a mesma semente gera a mesma sequência. */
export function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Gera eventos fictícios. Para cada chamado: "model.called" de 1 a 5 vezes, depois
 * "proposal.created" e "proposal.decided", nessa ordem. Mesma semente, mesmos eventos.
 */
export function seedEvents(tickets: number, seed: number): AgentEvent[] {
  throw new Error("Escreva esta parte");
}
