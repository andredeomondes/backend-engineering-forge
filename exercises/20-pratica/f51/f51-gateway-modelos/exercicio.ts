export type Modelo = { nome: string; custoMaximo: number; chamar(texto: string): Promise<{ texto: string; custo: number }> };
export type Registro = { empresa: string; capacidade: string; modelo: string; custo: number; tentativas: number };
type Opcoes = { rotas: Record<string, Modelo[]>; orcamento: number; registrar(registro: Registro): void };

export class ErroGateway extends Error {
  codigo: "capacidade" | "indisponivel" | "orcamento";
  constructor(codigo: ErroGateway["codigo"]) {
    super(codigo);
    this.codigo = codigo;
  }
}

export function criarGateway({ rotas, orcamento, registrar }: Opcoes) {
throw new Error("Escreva esta parte");
}
