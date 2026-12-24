import { createServer } from "node:http";
import { Redis } from "ioredis";
import { RateLimiter } from "./rate-limiter.ts";
import { RedisCounterStore } from "./redis-store.ts";

const redis = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379", { maxRetriesPerRequest: 1 });
redis.on("error", () => {}); // a decisão sobre a queda é do RateLimiter
const limiter = new RateLimiter({ store: new RedisCounterStore(redis), limit: 5, windowSeconds: 10, onStoreError: "allow" });

/** Rota de exemplo: GET / com o header x-user-id. Suba duas vezes, com PORT=3001 e PORT=3002. */
createServer(async (request, response) => {
  const { allowed, remaining, retryAfterSeconds } = await limiter.check(String(request.headers["x-user-id"] ?? "anônimo"));
  response.statusCode = allowed ? 200 : 429;
  response.setHeader("content-type", "application/json");
  if (!allowed) response.setHeader("retry-after", retryAfterSeconds);
  response.end(JSON.stringify(allowed ? { ok: true, remaining } : { error: "Muitos pedidos. Tente de novo em instantes." }));
}).listen(Number(process.env.PORT ?? 3001));
