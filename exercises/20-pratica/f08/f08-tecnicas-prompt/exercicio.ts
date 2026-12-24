type Exemplo = { entrada: string; saida: string };
type Caso = { id: string; entrada: string; esperado: string; critico?: boolean };
type Modelo = (entrada: string) => Promise<string>;

export function montarPrompt({ regras, exemplos, entrada }: { regras: string; exemplos: Exemplo[]; entrada: string }): string {
throw new Error("Escreva esta parte");
}

export async function comparar({ casos, a, b }: { casos: Caso[]; a: Modelo; b: Modelo }) {
throw new Error("Escreva esta parte");
}
