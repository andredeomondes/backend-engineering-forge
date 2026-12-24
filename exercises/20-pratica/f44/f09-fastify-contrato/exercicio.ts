import Fastify, { type FastifyInstance } from "fastify";

export function criarApp(): FastifyInstance {
  const app = Fastify();
// Rotas, schemas e tratamento de erro.
  return app;
}
