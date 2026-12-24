import express, { type Express } from "express";
import { errorHandler } from "./http/errors.ts";
import { ticketRoutes } from "./http/routes.ts";

/** Monta o app sem abrir porta. A ordem dos middlewares importa. */
export function createApp(): Express {
  const app = express();
  // Ligue, na ordem: JSON com limite de 10 kb, rotas em /tickets, 404 e errorHandler.
  return app;
}
