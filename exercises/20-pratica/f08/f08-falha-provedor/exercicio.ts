type Opcoes = { tentativas: number; prazoMs: number; baseMs: number; esperar: (ms: number) => Promise<void> };
type ErroHttp = Error & { status?: number; retryAfterMs?: number };

export async function comResiliencia<T>(tarefa: (signal: AbortSignal) => Promise<T>, opcoes: Opcoes): Promise<T> {
throw new Error("Escreva esta parte");
}
