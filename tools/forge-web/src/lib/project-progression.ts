// Projetos por grupo, na ordem de estudo dos blocos (ADR 0012).
export type ProjectGroup = "mini" | "principal" | "grande" | "opcional";

export const projectGroups: Array<{ id: ProjectGroup; title: string }> = [
  { id: "mini", title: "Miniprojetos" },
  { id: "principal", title: "Projeto final" },
  { id: "grande", title: "Outros projetos grandes · opcionais" },
  { id: "opcional", title: "Treino, opcionais e pausados" },
];

type ProjectStage = { id: string; group: ProjectGroup; scope: string; hours: number; result: string; done: string };

export const projectProgression: ProjectStage[] = [
  { id: "order-workbench", group: "mini", scope: "Bloco 1 · JavaScript puro", hours: 8, result: "Regras puras: validar pedidos, somar em centavos e resumir.", done: "a suíte passa e você explica as regras." },
  { id: "mini-express", group: "mini", scope: "Bloco 1 · depois do ts-09", hours: 5, result: "Novidade: rota, middleware e erro.", done: "o contrato do ts-09 passa em Express." },
  { id: "mini-avaliador", group: "mini", scope: "Bloco 1", hours: 4, result: "Novidade: Python com pytest.", done: "uma resposta ruim plantada é reprovada." },
  { id: "mini-nest", group: "mini", scope: "Bloco 2", hours: 5, result: "Novidade: módulos e injeção de dependência.", done: "o mesmo contrato passa com repositório falso injetado." },
  { id: "mini-redis", group: "mini", scope: "Bloco 2", hours: 4, result: "Novidade: contador atômico com expiração.", done: "de 20 pedidos simultâneos com limite 5, passam 5." },
  { id: "mini-bullmq", group: "mini", scope: "Bloco 2", hours: 6, result: "Novidade: trabalho fora da requisição.", done: "duas falhas do provedor ainda geram um único resumo." },
  { id: "mini-rabbitmq", group: "mini", scope: "Bloco 3", hours: 8, result: "Novidade: mensagem entre TypeScript e Python.", done: "derrubar o consumidor não perde nem duplica." },
  { id: "mini-kafka", group: "mini", scope: "Opcional", hours: 6, result: "Novidade: reler eventos antigos.", done: "um grupo novo relê tudo e chega ao mesmo total." },
  { id: "plateia", group: "principal", scope: "Blocos 1 a 4 · com IA", hours: 77, result: "Ingressos com mapa de lugares e IA para cliente, organizador e admin, em 5 versões.", done: "200 pessoas disputam 50 lugares sem venda dupla, e a IA nunca age sem confirmação." },
  { id: "ticketatlas", group: "opcional", scope: "Sistema de treino das aulas", hours: 160, result: "Central de chamados usada nos exemplos e exercícios.", done: "não precisa ser construída por inteiro." },
  { id: "notacerta", group: "grande", scope: "Fiscal", hours: 150, result: "Aplicativo completo: telas, papéis, leitura de notas, RAG, agente, avaliação e operação.", done: "campos aprovados sozinhos erram no máximo 1%." },
  { id: "patchlab", group: "grande", scope: "Ferramenta para devs", hours: 150, result: "Agente que corrige testes quebrados em ambiente isolado.", done: "30 bugs medidos em sucesso, custo e passos." },
  { id: "diariovivo", group: "grande", scope: "Jurídico e público", hours: 150, result: "Busca que sabe qual regra vale em cada data.", done: "85% de acerto em perguntas sobre vigência." },
  { id: "rotaviva", group: "grande", scope: "Logística", hours: 150, result: "Replaneja entregas com eventos fora de ordem.", done: "nenhum plano viola capacidade ou horário." },
  { id: "postgres-marketplace-lab", group: "opcional", scope: "Apoio ao Bloco 1", hours: 24, result: "Banco sem ORM, venda a mais, índices e restore.", done: "os testes de concorrência passam." },
  { id: "nest-integration", group: "opcional", scope: "Ideias usadas nos miniprojetos 2 a 4", hours: 100, result: "Webhooks, jobs com retry e NestJS com Fastify.", done: "webhook repetido gera um só efeito." },
  { id: "event-driven-orders", group: "opcional", scope: "Base do miniprojeto 7", hours: 85, result: "Outbox, consumidores idempotentes e replay.", done: "o replay mantém um único efeito." },
  { id: "production-capstone", group: "opcional", scope: "Ideias usadas na plate.ia", hours: 160, result: "SLO, canário, rollback e restore em AWS.", done: "o restore é cronometrado." },
  { id: "booking-saas", group: "opcional", scope: "Pausado", hours: 105, result: "Agendamentos com NestJS e Next.js.", done: "não existe reserva sobreposta." },
  { id: "realtime-logistics", group: "opcional", scope: "Pausado · veja o RotaViva", hours: 95, result: "Tempo real com Redis GEO e WebSocket.", done: "a reconexão não perde posições." },
  { id: "app-treino", group: "opcional", scope: "Pausado", hours: 120, result: "Agente pessoal com MCP e memória.", done: "o agente lembra e esquece quando pedido." },
];
