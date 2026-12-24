type Tipo = "instrucao" | "usuario" | "assistente" | "tool_pedido" | "tool_resultado" | "resumo";
export type Mensagem = { id: string; tipo: Tipo; texto: string; fixo?: boolean; toolId?: string };
type Opcoes = { orcamento: number; tokens(texto: string): number; resumir(deFora: Mensagem[]): string };

export function montarContexto(mensagens: Mensagem[], { orcamento, tokens, resumir }: Opcoes): Mensagem[] {
throw new Error("Escreva esta parte");
}
