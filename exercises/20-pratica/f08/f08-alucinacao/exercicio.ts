export type Trecho = { id: string; text: string };
export type Resposta = { text: string; citations: Array<{ id: string; quote: string }>; abstained: boolean };
type Motivo = "sem_fonte" | "fonte_inexistente" | "citacao_falsa" | "numero_sem_fonte" | null;

export function conferir(resposta: Resposta, trechos: Trecho[]): { ok: boolean; motivo: Motivo } {
throw new Error("Escreva esta parte");
}
