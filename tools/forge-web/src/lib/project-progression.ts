export const projectProgression = [
  { id: "order-workbench", from: 1, size: 1, scope: "CLI pequeno", result: "Validar pedidos em JSON e gerar um resumo por status." },
  { id: "ticketatlas", from: 15, size: 2, scope: "API pequena → aplicação web", result: "Começar com um chamado, uma regra de integridade e uma listagem." },
  { id: "java-management-cli", from: 84, size: 1, scope: "CLI pequeno em Java", result: "Modelar estoque e demonstrar uma regra de entrada ou saída." },
  { id: "ledgerflow", from: 95, size: 3, scope: "Serviço transacional", result: "Proteger saldo e demonstrar consistência com um teste." },
  { id: "event-driven-orders", from: 377, size: 4, scope: "Sistema distribuído", result: "Entregar uma mensagem repetida sem duplicar seu efeito." },
  { id: "production-capstone", from: 468, size: 5, scope: "Operação em produção", result: "Medir um fluxo crítico, simular falha e demonstrar recuperação." },
] as const;
