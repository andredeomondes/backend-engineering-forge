type Bloco = { type: string; text?: string; id?: string; name?: string; input?: any };
type Mensagem = { role: "user" | "assistant"; content: any };
type Cliente = { criar(pedido: { messages: Mensagem[]; tools: string[] }): Promise<{ stop_reason: string; content: Bloco[] }> };
type Tools = Record<string, (input: any) => unknown>;

export async function conversar(cliente: Cliente, pergunta: string, tools: Tools, maxPassos = 5): Promise<string> {
throw new Error("Escreva esta parte");
}
