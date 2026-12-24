type Status = "open" | "in_progress" | "closed";
type Mudanca = {
  de: Status;
  para: Status;
  papel: "requester" | "agent";
  closedAt?: number;
  agora: number;
  motivo?: string;
};

/** Texto da recusa, ou null se a mudança é permitida. */
export function motivoDaRecusa(m: Mudanca): string | null {
 const permitido = { open: ["in_progress"], in_progress: ["closed"], closed: [] as Status[] };
 return permitido[m.de].includes(m.para) ? null : "transição inválida";
}
