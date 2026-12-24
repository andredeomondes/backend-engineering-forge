export type Pedido = { mediaType: string; data: string };
export type Recibo = { data: string | null; totalCents: number | null; itens: Array<{ nome: string; cents: number }> };
export type Leitura = { status: "ok"; recibo: Recibo } | { status: "revisar"; motivos: string[] } | { status: "falhou" };

export function tipoReal(bytes: Uint8Array): string | null {
throw new Error("Escreva esta parte");
}

export function montarPedido(bytes: Uint8Array, maxBytes = 5 * 1024 * 1024): Pedido {
throw new Error("Escreva esta parte");
}

export async function lerRecibo(bytes: Uint8Array, modelo: (pedido: Pedido) => Promise<string>): Promise<Leitura> {
throw new Error("Escreva esta parte");
}
