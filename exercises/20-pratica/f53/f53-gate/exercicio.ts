import Fastify, { type FastifyInstance } from "fastify";

type Status = "open" | "in_progress" | "closed";
type Ticket = { id: number; title: string; status: Status };

export function criarApp(tickets: Ticket[]): FastifyInstance {
  const app = Fastify();
// 45 minutos, sem IA.
  return app;
}
