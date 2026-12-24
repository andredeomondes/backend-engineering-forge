export type Repo = {
  jaVisto(updateId: number): Promise<boolean>;
  usarCodigo(hash: string): Promise<{ userId: number; expira: Date } | null>;
  ligar(chatId: number, userId: number): Promise<void>;
  desligar(chatId: number): Promise<void>;
  pessoa(chatId: number): Promise<number | null>;
};
type Opcoes = { segredo: string; repo: Repo; fila: { add(nome: string, dados: unknown, opcoes: { jobId: string }): Promise<unknown> }; relogio: () => Date };

export function criarWebhook({ segredo, repo, fila, relogio }: Opcoes) {
  throw new Error("Escreva esta parte");
}
