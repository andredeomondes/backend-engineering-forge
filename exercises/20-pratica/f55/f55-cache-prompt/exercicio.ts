export type Bloco = { parte: "ferramenta" | "regras" | "historico" | "pergunta"; texto: string; cache: boolean };
export type Entrada = { ferramentas: Array<{ nome: string; descricao: string }>; regras: string; historico: string[]; pergunta: string };
export type Uso = { input_tokens: number; cache_creation_input_tokens: number; cache_read_input_tokens: number };
export type Preco = { entrada: number; escrita: number; leitura: number };

export function montar(entrada: Entrada): Bloco[] {
  throw new Error("Escreva esta parte");
}

export function ondeQuebrou(antes: Bloco[], depois: Bloco[]): { posicao: number; parte: Bloco["parte"] } | null {
  throw new Error("Escreva esta parte");
}

export function resumir(usos: Uso[], preco: Preco): { acerto: number; usd: number; semCache: number; ganho: number } {
  throw new Error("Escreva esta parte");
}
