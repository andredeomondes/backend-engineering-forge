type Status = "open" | "in_progress" | "closed";
type Resultado = { ok: true; status: "closed" } | { ok: false; erro: "papel" | "status" | "motivo" };
type Entrada = { status: Status; papel: "requester" | "agent"; motivo: string };
type Criterio = { dado: string; quando: string; entao: string; entrada: Entrada; esperado: Resultado };

export const criterios: Criterio[] = [
// Seus 5 critérios, um por objeto.
];

export function fecharChamado(ticket: { status: Status }, usuario: { papel: Entrada["papel"] }, motivo: string): Resultado {
throw new Error("Escreva esta parte");
}
