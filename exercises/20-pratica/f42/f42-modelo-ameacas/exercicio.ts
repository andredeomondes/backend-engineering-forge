export type Tipo = "falsificacao" | "vazamento" | "repudio" | "abuso" | "injecao";
export type Fluxo = {
  de: "fora" | "app" | "dados";
  para: "fora" | "app" | "dados";
  identificado: boolean;
  confereDono: boolean;
  registra: boolean;
  limita: boolean;
  muda: boolean;
  dados: string[];
  textoParaIA: boolean;
};
export type Ameaca = { fluxo: string; tipo: Tipo; chance: number; dano: number; teste?: string };

export function ameacasDe(fluxo: Fluxo): Tipo[] {
  throw new Error("Escreva esta parte");
}

export function pendentes(ameacas: Ameaca[]): Array<{ fluxo: string; tipo: Tipo; risco: number }> {
  throw new Error("Escreva esta parte");
}

export function semRegra(rotas: string[], papeis: string[], matriz: Record<string, Record<string, number>>): string[] {
  throw new Error("Escreva esta parte");
}
