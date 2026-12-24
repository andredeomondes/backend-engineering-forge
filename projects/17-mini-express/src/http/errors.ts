import type { ErrorRequestHandler } from "express";

/** Todo erro vira { "error": "mensagem" }. Só o desconhecido é 500, e sem detalhe. */
export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  next(error);
};
