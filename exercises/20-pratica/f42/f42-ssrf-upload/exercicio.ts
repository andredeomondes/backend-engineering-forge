export function ipPublico(ip: string): boolean {
  throw new Error("Escreva esta parte");
}

export async function urlPermitida(texto: string, hosts: string[], resolver: (host: string) => Promise<string[]>): Promise<string | null> {
  throw new Error("Escreva esta parte");
}

export function guardarImagem(bytes: Uint8Array, maximo: number): { tipo: "image/png" | "image/jpeg"; chave: string } | null {
  throw new Error("Escreva esta parte");
}

export function celula(texto: string): string {
  throw new Error("Escreva esta parte");
}
