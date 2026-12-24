export type Token = { iss: string; sub: string; aud: string | string[]; azp?: string; exp: number; iat: number; nonce?: string; amr?: string[] };
export type Papel = "staff" | "support" | "organizer" | "admin";
export type Registro = { at: string; actorId: string; action: string; targetId: string; traceId: string };

export function conferirToken(token: Token, esperado: { iss: string; clientId: string; nonce: string }, agora: number): "emissor" | "destino" | "validade" | "nonce" | null {
  throw new Error("Escreva esta parte");
}

export function chaveDaPessoa(token: Pick<Token, "iss" | "sub">): string {
  throw new Error("Escreva esta parte");
}

export function papelDe(grupos: string[], mapa: Record<string, Papel>): Papel | null {
  throw new Error("Escreva esta parte");
}

export function podeAdmin(token: Pick<Token, "amr">, papel: Papel | null): boolean {
  throw new Error("Escreva esta parte");
}

export function registrar(evento: Partial<Registro> & Record<string, unknown>): Readonly<Registro> {
  throw new Error("Escreva esta parte");
}
