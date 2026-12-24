export type Count = { total: number; expiresInSeconds: number };
export type Decision = { allowed: boolean; remaining: number; retryAfterSeconds: number };

export interface CounterStore {
  /** Soma 1 na chave e, se for a primeira, define o prazo. Tudo em uma operação só. */
  hit(key: string, windowSeconds: number): Promise<Count>;
}

type Options = { store: CounterStore; limit: number; windowSeconds: number; onStoreError: "allow" | "deny" };

/** A regra, sem saber que existe um Redis. */
export class RateLimiter {
  private readonly options: Options;
  constructor(options: Options) {
    this.options = options;
  }

  async check(userId: string): Promise<Decision> {
    throw new Error("Escreva esta parte");
  }
}

/** Para testar a regra com um relógio falso. */
export class MemoryCounterStore implements CounterStore {
  private readonly now: () => number;
  constructor(now: () => number) {
    this.now = now;
  }
  // Guarde total e vencimento por chave.

  async hit(key: string, windowSeconds: number): Promise<Count> {
    throw new Error("Escreva esta parte");
  }
}
