export type Proposta = { id: string; status: "pending" | "executed" | "rejected"; proposedBy: number; expiresAt: number; argsHash: string; args: { cents: number }; refundId: string | null };
export type Pedido = { proposalId: string; argsHash: string; args: { cents: number }; user: { userId: number; role: string } };
export type Deps = { agora: number; buscar(id: string): Promise<Proposta>; executar(args: { cents: number }): Promise<string>; salvar(proposta: Proposta): Promise<void> };
export type Aprovar = (pedido: Pedido, deps: Deps) => Promise<string>;

/** Aprova uma proposta de estorno e executa. Devolve o id do estorno. */
export const aprovar: Aprovar = async (pedido, deps) => {
  const proposta = await deps.buscar(pedido.proposalId);
  if (pedido.user.role !== "manager") throw new Error("Só gestores aprovam estornos.");
  if (pedido.argsHash !== proposta.argsHash) throw new Error("A proposta mudou desde que você a abriu.");
  if (proposta.status === "rejected") throw new Error("A proposta foi recusada.");
  if (deps.agora > proposta.expiresAt) throw new Error("A proposta venceu.");

  const refundId = await deps.executar(pedido.args);
  await deps.salvar({ ...proposta, status: "executed", refundId });
  return refundId;
};
