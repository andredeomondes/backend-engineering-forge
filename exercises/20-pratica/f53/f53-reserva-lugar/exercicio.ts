type Db = { transaction<T>(fn: (tx: any) => Promise<T>): Promise<T> };
export type Pedido = { eventId: number; buyerId: number; seatIds: number[]; agora: Date; minutos: number };
export type Resposta = { kind: "reservado"; ate: Date } | { kind: "ocupado"; seatIds: number[] } | { kind: "inexistente" };

export async function reservar(db: Db, pedido: Pedido): Promise<Resposta> {
  throw new Error("Escreva esta parte");
}
