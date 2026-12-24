import "reflect-metadata";
import { ValidationPipe, type INestApplication } from "@nestjs/common";
import { FastifyAdapter } from "@nestjs/platform-fastify";
import { ErrorFilter } from "./common/error.filter.ts";

/** Limite de corpo de 10 kb, igual ao do Express. */
export const adapter = () => new FastifyAdapter({ bodyLimit: 10 * 1024 });

/** A mesma configuração para main.ts e para os testes. */
export function configure<T extends INestApplication>(app: T): T {
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new ErrorFilter());
  return app;
}
