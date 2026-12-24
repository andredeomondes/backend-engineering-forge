type Entrada = { pergunta: string; papel: string; versaoGuias: string; prompt: string; modelo: string };
type Modelo<C, S> = (caso: C) => Promise<{ saida: S; usd: number }>;

export function chaveDeCache(entrada: Entrada): string {
throw new Error("Escreva esta parte");
}

export async function rotear<C extends { dificil?: boolean }, S>({ caso, barato, caro, valido }: { caso: C; barato: Modelo<C, S>; caro: Modelo<C, S>; valido(saida: S): boolean }): Promise<{ saida: S; modelo: "barato" | "caro"; usd: number }> {
throw new Error("Escreva esta parte");
}

export function valeRotear({ usdBarato, usdCaro, fracaoQueSobe }: { usdBarato: number; usdCaro: number; fracaoQueSobe: number }): { medio: number; economia: number } {
throw new Error("Escreva esta parte");
}
