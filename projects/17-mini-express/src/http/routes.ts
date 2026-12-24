import { Router } from "express";

/** Rotas de chamados. Aqui só se traduz HTTP: a regra mora em domain/. */
export function ticketRoutes(): Router {
  const router = Router();
  // Uma rota por vez: GET lista, POST, GET por id e PATCH.
  return router;
}
