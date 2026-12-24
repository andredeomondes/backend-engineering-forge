import type { Redis } from "ioredis";
import type { Count, CounterStore } from "./rate-limiter.ts";

/** Some e defina o prazo num script Lua: ou acontece tudo, ou nada. */
export class RedisCounterStore implements CounterStore {
  private readonly redis: Redis;
  constructor(redis: Redis) {
    this.redis = redis;
  }

  async hit(key: string, windowSeconds: number): Promise<Count> {
    throw new Error("Escreva esta parte");
  }
}
