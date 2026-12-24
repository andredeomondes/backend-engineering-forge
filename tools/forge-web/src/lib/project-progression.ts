// Projetos por grupo, na ordem de estudo das etapas (ADR 0011).
export type ProjectGroup = "mini" | "principal" | "grande" | "opcional";

export const projectGroups: Array<{ id: ProjectGroup; title: string }> = [
  { id: "mini", title: "Miniprojetos" },
  { id: "principal", title: "Projeto principal" },
  { id: "grande", title: "Depois da Etapa 4 · faça um" },
  { id: "opcional", title: "Opcionais e pausados" },
];

type ProjectStage = { id: string; group: ProjectGroup; scope: string; hours: number; result: string; done: string };

export const projectProgression: ProjectStage[] = [
  { id: "order-workbench", group: "mini", scope: "Etapa 1 · JavaScript puro", hours: 8, result: "Regras puras: validar pedidos, somar em centavos e resumir.", done: "a suíte passa e você explica as regras." },
  { id: "mini-express", group: "mini", scope: "Etapa 1 · depois do ts-09", hours: 5, result: "Novidade: rota, middleware e erro.", done: "o contrato do ts-09 passa em Express." },
  { id: "mini-nest", group: "mini", scope: "Etapa 1", hours: 5, result: "Novidade: módulos e injeção de dependência.", done: "o mesmo contrato passa com repositório falso injetado." },
  { id: "mini-redis", group: "mini", scope: "Etapa 2", hours: 4, result: "Novidade: contador atômico com expiração.", done: "de 20 pedidos simultâneos com limite 5, passam 5." },
  { id: "mini-bullmq", group: "mini", scope: "Etapa 2", hours: 6, result: "Novidade: trabalho fora da requisição.", done: "duas falhas do provedor ainda geram um único resumo." },
  { id: "mini-avaliador", group: "mini", scope: "Etapa 3", hours: 4, result: "Novidade: Python com pytest.", done: "uma resposta ruim plantada é reprovada." },
  { id: "mini-rabbitmq", group: "mini", scope: "Etapa 3", hours: 8, result: "Novidade: mensagem entre TypeScript e Python.", done: "derrubar o consumidor não perde nem duplica." },
  { id: "mini-kafka", group: "mini", scope: "Etapa 4", hours: 6, result: "Novidade: reler eventos antigos.", done: "um grupo novo relê tudo e chega ao mesmo total." },
  { id: "ticketatlas", group: "principal", scope: "Etapas 1 a 4", hours: 160, result: "Central de chamados com IA, fontes, agente e estornos.", done: "cada etapa termina publicada, testada e defendida sem IA." },
  { id: "notacerta", group: "grande", scope: "Fiscal · recomendado", hours: 65, result: "Lê notas em PDF ou foto e sabe quando não confiar na IA.", done: "campos aprovados sozinhos erram no máximo 1%." },
  { id: "patchlab", group: "grande", scope: "Ferramenta para devs", hours: 65, result: "Agente que corrige testes quebrados em ambiente isolado.", done: "30 bugs medidos em sucesso, custo e passos." },
  { id: "diariovivo", group: "grande", scope: "Jurídico e público", hours: 75, result: "Busca que sabe qual regra vale em cada data.", done: "85% de acerto em perguntas sobre vigência." },
  { id: "rotaviva", group: "grande", scope: "Logística", hours: 80, result: "Replaneja entregas com eventos fora de ordem.", done: "nenhum plano viola capacidade ou horário." },
  { id: "postgres-marketplace-lab", group: "opcional", scope: "Apoio à Etapa 1", hours: 24, result: "Banco sem ORM, venda a mais, índices e restore.", done: "os testes de concorrência passam." },
  { id: "nest-integration", group: "opcional", scope: "Ideias usadas nos miniprojetos 2 a 4", hours: 100, result: "Webhooks, jobs com retry e NestJS com Fastify.", done: "webhook repetido gera um só efeito." },
  { id: "event-driven-orders", group: "opcional", scope: "Base do miniprojeto 7", hours: 85, result: "Outbox, consumidores idempotentes e replay.", done: "o replay mantém um único efeito." },
  { id: "production-capstone", group: "opcional", scope: "Ideias usadas no TicketAtlas", hours: 160, result: "SLO, canário, rollback e restore em AWS.", done: "o restore é cronometrado." },
  { id: "booking-saas", group: "opcional", scope: "Pausado", hours: 105, result: "Agendamentos com NestJS e Next.js.", done: "não existe reserva sobreposta." },
  { id: "realtime-logistics", group: "opcional", scope: "Pausado · veja o RotaViva", hours: 95, result: "Tempo real com Redis GEO e WebSocket.", done: "a reconexão não perde posições." },
  { id: "app-treino", group: "opcional", scope: "Pausado", hours: 120, result: "Agente pessoal com MCP e memória.", done: "o agente lembra e esquece quando pedido." },
];
