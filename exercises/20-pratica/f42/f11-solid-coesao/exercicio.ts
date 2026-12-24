export type Destinatario = { email?: string; telefone?: string };
export type Canal = {
  aceita(destinatario: Destinatario): boolean;
  enviar(destinatario: Destinatario, texto: string): Promise<void>;
};

export function criarAvisador(canais: Record<string, Canal>) {
  return {
    async avisar(destinatario: Destinatario, texto: string): Promise<{ enviados: string[]; falhas: string[] }> {
throw new Error("Escreva esta parte");
    },
  };
}
