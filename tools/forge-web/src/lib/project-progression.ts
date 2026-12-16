// Projetos na ordem em que aparecem na trilha: cada um aplica o nível que acabou.
// `size` define a ordem na página Projetos.
export const projectProgression = [
  { id: "order-workbench", from: 1, size: 1, scope: "LV1 · depois do js-06", result: "Regras puras em JavaScript: validar pedidos, somar em centavos e resumir por status." },
  { id: "ticketatlas", from: 1, size: 2, scope: "LV1 a LV4 · começa no ts-09", result: "Projeto principal: API, banco, autenticação, interface e IA, um marco por nível." },
  { id: "postgres-marketplace-lab", from: 1, size: 3, scope: "LV2 · depois do sql-08", result: "Banco sem ORM: migrations, transação contra venda a mais, índices e restore." },
  { id: "nest-integration", from: 1, size: 4, scope: "LV2 · fecha o nível", result: "Webhooks, jobs com retry e DLQ, Redis e NestJS com Fastify." },
  { id: "booking-saas", from: 1, size: 5, scope: "LV3 · fecha o nível", result: "Primeiro full stack do zero: NestJS, Next.js e reserva sem sobreposição." },
  { id: "production-capstone", from: 1, size: 6, scope: "LV5 · TicketAtlas em produção", result: "SLO, pipeline, canário, rollback, restore e postmortem." },
  { id: "app-treino", from: 1, size: 7, scope: "LV5 · Estação 3", result: "Agente ponta a ponta: MCP, memória, AI Gateway e multi-tenant." },
  { id: "event-driven-orders", from: 1, size: 8, scope: "LV6 · mensageria avançada", result: "Outbox, consumidores idempotentes, DLQ e replay." },
  { id: "realtime-logistics", from: 1, size: 9, scope: "LV6 · caos e SRE", result: "Tempo real com Redis GEO e WebSocket, reconexão e teste de carga." },
] as const;
