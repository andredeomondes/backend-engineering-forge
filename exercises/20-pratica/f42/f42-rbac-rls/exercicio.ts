type Sessao = { userId: number; tenantId: number; papel: string } | null;
type Tx = { query<T = any>(sql: string, params?: unknown[]): Promise<{ rows: T[] }> };
type Db = Tx & { transaction<T>(acao: (tx: Tx) => Promise<T>): Promise<T> };

export function permitido(papel: string, permissao: string): boolean {
throw new Error("Escreva esta parte");
}

export const migracao = `
-- escreva aqui: ligar o RLS, forçar para o dono e criar a política
`;

export async function naEmpresa<T>(db: Db, sessao: NonNullable<Sessao>, acao: (tx: Tx) => Promise<T>): Promise<T> {
throw new Error("Escreva esta parte");
}

export async function mudarTitulo(db: Db, sessao: Sessao, id: number, titulo: string): Promise<200 | 401 | 403 | 404> {
throw new Error("Escreva esta parte");
}
