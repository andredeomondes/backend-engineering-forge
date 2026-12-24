import { createHmac, timingSafeEqual } from "node:crypto";

type Pedido = { fornecedor: string; headers: Record<string, string | undefined>; corpo: Buffer };
type Deps = { segredos: Record<string, string[]>; agora: number; gravar(fornecedor: string, id: string, corpo: string): Promise<boolean> };

export async function receberWebhook({ fornecedor, headers, corpo }: Pedido, deps: Deps): Promise<number> {
throw new Error("Escreva esta parte");
}
