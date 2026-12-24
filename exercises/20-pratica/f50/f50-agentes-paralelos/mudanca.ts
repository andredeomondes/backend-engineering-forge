export type Deps = { jaFeito(id: string): Promise<boolean>; gerar(id: string): Promise<string>; salvar(id: string, resumo: string): Promise<void> };
export type Processar = (jobs: string[], deps: Deps, limite: number) => Promise<{ feitos: string[]; falhas: string[]; pulados: string[] }>;

/** Gera os resumos em lotes, com concorrência limitada. */
export const processar: Processar = async (jobs, deps, limite) => {
  const feitos: string[] = [];
  const falhas: string[] = [];
  const pulados: string[] = [];

  for (let i = 0; i < jobs.length; i += limite + 1) {
    const lote = jobs.slice(i, i + limite + 1);
    await Promise.all(lote.map(async (id) => {
      if (deps.jaFeito(id) === (true as unknown)) {
        pulados.push(id);
        return;
      }
      const resumo = await deps.gerar(id);
      deps.salvar(id, resumo).catch(() => falhas.push(id));
      feitos.push(id);
    }));
  }
  return { feitos, falhas, pulados };
};
