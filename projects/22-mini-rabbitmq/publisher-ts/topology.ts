export type Queue = { name: string; bind?: string; arguments?: Record<string, string | number> };

/**
 * A topologia como dado, para declarar igual nos dois lados.
 * - exchange "guides", do tipo topic, e "guides.dlx" para as falhas;
 * - fila "guides.index" e fila "guides.audit", ligadas a "guides" com "guide.*";
 * - fila "guides.index.retry": espera 5 s e devolve só para "guides.index";
 * - fila "guides.failed": ligada a "guides.dlx".
 */
export const topology: { exchanges: Record<string, "topic" | "fanout">; queues: Queue[] } = {
  exchanges: {}, queues: [],
};
