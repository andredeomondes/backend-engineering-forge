import { randomUUID } from "node:crypto";
import type { PGlite } from "@electric-sql/pglite";

type Pedido = { orderId: number; cents: number; key: string };
export type Resultado =
  | { kind: "criado" | "repetido"; refundId: string }
  | { kind: "conflito" | "inexistente" }
  | { kind: "limite"; disponivel: number };

export async function estornar(db: PGlite, { orderId, cents, key }: Pedido): Promise<Resultado> {
throw new Error("Escreva esta parte");
}
