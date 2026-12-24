type Redis = { get(key: string): Promise<string | null>; set(key: string, value: string, mode: "EX", seconds: number): Promise<unknown>; del(key: string): Promise<unknown> };

export function criarCache<T>({ redis, carregar, ttl }: { redis: Redis; carregar: () => Promise<T>; ttl: number }) {
  const chave = "tickets:summary:v1";
// Suas funções auxiliares aqui.
  return {
    async obter(): Promise<T> {
throw new Error("Escreva esta parte");
    },
    async invalidar(): Promise<void> {
throw new Error("Escreva esta parte");
    },
  };
}
