import type { StudyDomainId } from "./study-domains";

type Fronts = Record<StudyDomainId, string>;

// Study themes adapted from Jacque Tech's six-month roadmap. The starting
// sessions follow the Forge curriculum so the themes land with their prerequisites.
export const weeklyReference = [
  {
    from: 1, title: "JavaScript, TypeScript e TicketAtlas",
    fronts: {
      dsa: "C++: entrada e saída, STL, complexidade e busca completa",
      "system-design": "Cliente/servidor, DNS e HTTP; depois SQL, cache e escala básica",
      backend: "Git, contratos REST, SQL, joins e transações",
      cloud: "Linux, portas e diagnóstico local",
      ai: "Prompts com exemplos, dados sintéticos e verificação manual",
      projects: "TicketAtlas: valide um chamado e prepare uma demonstração executável",
      interviews: "Explique um bug e sua investigação no formato STAR",
    },
  },
  {
    from: 37, title: "Engenharia para produção",
    fronts: {
      dsa: "Busca binária, pilhas e filas",
      "system-design": "Contratos HTTP, limites de responsabilidade e falhas de uma API",
      backend: "Express, Java/Spring, testes de integração e persistência",
      cloud: "Configuração, logs e preparo para ambientes reproduzíveis",
      ai: "Casos de teste sintéticos e avaliação de respostas",
      projects: "TicketAtlas e LedgerFlow: evolua um fluxo vertical e teste um caso de erro",
      interviews: "Simule a explicação de um contrato de API e da decisão técnica por trás dele",
    },
  },
  {
    from: 356, title: "Sistemas distribuídos",
    fronts: {
      dsa: "Grafos, ordenação topológica e caminhos",
      "system-design": "CAP, consistência eventual, idempotência, particionamento e falhas parciais",
      backend: "Mensageria, retry, timeout, circuit breaker e DLQ",
      cloud: "Backlog, traces, sinais operacionais e recuperação de consumidores",
      ai: "RAG com metadados, fontes e testes de recuperação",
      projects: "TicketAtlas ou LedgerFlow: demonstre uma mensagem repetida com efeito único",
      interviews: "Desenhe um fluxo assíncrono e explique como lidaria com duplicatas e atrasos",
    },
  },
  {
    from: 398, title: "Escalabilidade e performance",
    fronts: {
      dsa: "Heaps, grafos ponderados e revisão cronometrada",
      "system-design": "Cache, CDN, balanceamento, réplicas de leitura e hashing consistente",
      backend: "Pool de conexões, índices, concorrência e profiling",
      cloud: "IAM, rede, autoscaling, rollback e comparação de Cloud Run, ECS e EKS",
      ai: "Latência, custo por resposta e qualidade do RAG",
      projects: "Meça o fluxo principal e preserve uma comparação antes e depois",
      interviews: "Faça o desenho de um rate limiter ou sistema de notificações",
    },
  },
  {
    from: 433, title: "Arquitetura avançada",
    fronts: {
      dsa: "Greedy, backtracking e programação dinâmica",
      "system-design": "DDD, arquitetura hexagonal, Saga e comparação de CQRS com Event Sourcing",
      backend: "Fronteiras de domínio, contratos e estratégias para mudanças compatíveis",
      cloud: "Terraform, infraestrutura como código e plano de recuperação",
      ai: "Tool calling, MCP, agentes, evals e guardrails",
      projects: "Registre um ADR e defenda a mudança usando uma evidência do projeto",
      interviews: "Compare duas alternativas de arquitetura e os custos de cada uma",
    },
  },
  {
    from: 468, title: "Operação em produção",
    fronts: {
      dsa: "Prática mista cronometrada e revisão dos erros",
      "system-design": "Capacidade, gargalos, SLO, alta disponibilidade e recuperação regional",
      backend: "Logs, métricas, traces, segurança e recuperação diante de falhas",
      cloud: "RTO/RPO, restore, rollout, IAM e FinOps",
      ai: "Operação de LLMs: regressões, custo, cache e segurança",
      projects: "Conecte entrega, CI/CD, observabilidade e uma recuperação demonstrável",
      interviews: "Simule coding, backend, system design e uma pergunta comportamental",
    },
  },
] satisfies { from: number; title: string; fronts: Fronts }[];

const dsaProgression = [
  "Big O e arrays", "Strings e frequência", "Hash maps e sets", "Prefix sum",
  "Two pointers", "Sliding window", "Busca binária", "Pilhas e filas",
  "Listas encadeadas", "Recursão", "Árvores e BST", "BFS/DFS",
  "Heaps", "Ordenação topológica", "Union-Find", "Tries",
  "Greedy", "Backtracking", "Programação dinâmica", "Revisão cronometrada",
];

export function dsaTopic(week: number) {
  return dsaProgression[Math.min(Math.floor((week - 1) / 2), dsaProgression.length - 1)];
}

// These are existing units. The weekly workload is spread out across the
// Forge's study sequence instead of treating every mention in a session as a deadline.
export const weeklyCompletion: Readonly<Record<number, readonly string[]>> = {
  1: ["ts-01"],
  2: ["ts-09", "js-01", "js-02", "js-03", "js-04"],
  3: ["sql-01", "sql-02", "js-12", "js-09", "dsa-01"],
  4: ["js-18", "js-19", "ts-02", "sql-03"],
  5: ["node-01", "node-02", "ts-03"],
  6: ["node-06"],
  7: ["js-20", "sql-07"],
  8: ["js-05", "js-06"],
  9: ["js-07", "js-08"],
  10: ["js-10", "js-11", "ts-04", "ts-05"],
  11: ["java-01", "ts-06"],
  12: ["java-02", "ts-07"],
  13: ["java-03", "ts-08"],
  14: ["js-21", "sql-04"],
  15: ["js-22", "js-23"],
  16: ["js-17", "js-24"],
  17: ["sql-05"],
  18: ["js-13", "js-14"],
  19: ["js-15", "js-16"],
  20: ["js-25", "js-26"],
  21: ["js-27", "sql-06"],
  22: ["sql-08"],
  23: ["node-03", "node-04"],
  24: ["node-05", "node-07"],
};

export const foundationalTopics: Readonly<Record<number, Partial<Fronts>>> = {
  1: { backend: "Funções e arrays de JS com tipos básicos em TS", ai: "Tutoria após a tentativa", projects: "Preparação para o TicketAtlas", interviews: "Explique o que muda ao adicionar tipos" },
  2: { "system-design": "Fronteira entre entrada, regra e saída", cloud: "Reprodução de ambiente e configuração", backend: "Controle de fluxo, funções, escopo e debugger", projects: "Git, diff e revisão de uma correção", interviews: "História STAR de um bug" },
  3: { dsa: "Arrays, strings e contagem por frequência", "system-design": "Modelo relacional, PK/FK e fronteiras de validação", backend: "JS, inferência em TS e constraints no PostgreSQL", cloud: "Compose, porta e logs do PostgreSQL", ai: "Prompt com dados sintéticos e checagem de saída", projects: "Modelo e prova de integridade do TicketAtlas", interviews: "Defesa de uma decisão de validação" },
  4: { "system-design": "Contrato de criação e mapeamento de erros", backend: "Callbacks, Promises, interfaces e joins", projects: "Contrato de abertura de chamado" },
  5: { "system-design": "DNS, HTTP, TLS e proxy", backend: "Runtime Node, módulos e narrowing em TS", cloud: "Portas e erro de conexão", projects: "Diagnóstico de uma requisição HTTP" },
  6: { "system-design": "Roteamento, handler e responsabilidades", backend: "HTTP nativo, URL e SHA-256", cloud: "Health check e diagnóstico local", projects: "Rota HTTP nativa do TicketAtlas" },
};
