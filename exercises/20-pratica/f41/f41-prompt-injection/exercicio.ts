type Origem = "sistema" | "guia" | "chamado" | "web";
type Acao = { tipo: string; efeito: string; recurso: { donoId: number }; destino?: string };
type Usuario = { userId: number; role: "requester" | "agent" };

export function criarPolitica({ dominios }: { dominios: string[] }) {
// Estado da conversa.
  return {
    leu(origem: Origem): void {
throw new Error("Escreva esta parte");
    },
    decidir({ efeito, recurso, destino }: Acao, usuario: Usuario): "permitir" | "confirmar" | "negar" {
throw new Error("Escreva esta parte");
    },
    limparTexto(markdown: string): string {
throw new Error("Escreva esta parte");
    },
  };
}
