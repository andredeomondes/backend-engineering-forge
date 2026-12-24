type Falha = { erro: { codigo?: string; permanente?: boolean }; tentativa: number; agora: number; primeiraFalhaEm: number };
type Regras = { maximo: number; prazoMs: number; esperasMs: number[] };
type Decisao = { acao: "descartar" } | { acao: "dlq"; motivo: "permanente" | "tentativas" | "prazo" } | { acao: "esperar"; fila: string; tentativa: number };
type Morta = { id: string; motivo: string; falhouEm: number; tentativa: number };

export function decidir({ erro, tentativa, agora, primeiraFalhaEm }: Falha, regras: Regras): Decisao {
throw new Error("Escreva esta parte");
}

export function reprocessar(mensagens: Morta[], { corrigidos, lote }: { corrigidos: string[]; lote: number }): Morta[] {
throw new Error("Escreva esta parte");
}
