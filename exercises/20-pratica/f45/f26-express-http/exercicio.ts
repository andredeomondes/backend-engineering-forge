import { randomUUID } from "node:crypto";
import type { ErrorRequestHandler, RequestHandler } from "express";

/** Dá um identificador a cada requisição, para achar o log depois. */
export const comRequestId: RequestHandler = (req, res, next) => {
throw new Error("Escreva esta parte");
};

/** Transforma qualquer erro numa resposta com o mesmo formato. */
export const tratarErro: ErrorRequestHandler = (error, _req, res, next) => {
throw new Error("Escreva esta parte");
};
