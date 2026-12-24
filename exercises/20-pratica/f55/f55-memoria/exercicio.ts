type Consulta = { query(sql: string, params?: unknown[]): Promise<{ rows: any[]; affectedRows?: number }> };
type Db = Consulta & { transaction<T>(fn: (tx: Consulta) => Promise<T>): Promise<T> };

export const CHAVES: Record<string, { tipo: "comum" | "sensivel"; valores: string[] }> = {
  lugar: { tipo: "comum", valores: ["corredor", "meio", "frente", "fundo"] },
  acompanhantes: { tipo: "comum", valores: ["sozinho", "casal", "grupo"] },
  acessibilidade: { tipo: "sensivel", valores: ["cadeira de rodas", "baixa visão", "libras"] },
};

export function criarMemoria(db: Db, relogio: () => Date) {
  throw new Error("Escreva esta parte");
}
