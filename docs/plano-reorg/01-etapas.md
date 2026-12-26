# Os quatro blocos

Cerca de 264 h. A 5 h por semana, são 53 semanas; a 10 h, 26. Conta usada: 1 h por item com aula e
exercício, as horas de cada miniprojeto e 86 h da plate.ia. Corrija com o seu ritmo no fim de cada bloco. A
ordem que o app segue está em [trilha.json](../curriculum/trilha.json), e o motivo, no
[ADR 0012](../adr/0012-quatro-blocos-plateia.md)
e no [ADR 0013](../adr/0013-plate-ia-para-cada-pessoa.md).

| Bloco | Horas | Estudar | Miniprojetos, sem IA | plate.ia, com IA | Pronto quando |
|---|---|---|---|---|---|
| 1 · Base | 60 | JavaScript assíncrono, TypeScript, HTTP, SQL, Git, Python e Pydantic, descoberta | Balcão Express, Avaliador Python | conversa, escopo e desenhos | o escopo de uma página foi aprovado por quem organiza eventos |
| 2 · Produto | 71 | NestJS, PostgreSQL, login, papéis, Redis, BullMQ, React, testes, modelo de ameaças, Docker, deploy | Balcão Nest, Limitador Redis, Fila de resumos | v1 no ar | 200 pessoas disputam 50 lugares sem venda dupla; candidaturas começam |
| 3 · IA | 69 | LLMs, RabbitMQ, embeddings, pgvector, Qdrant, busca híbrida, rerank, RAG, evals, lote, red team, tools, MCP, LangGraph, guardrails | Guias com RabbitMQ, servidor MCP de RAG | v2 com assistente | uma piora plantada reprova o PR |
| 4 · Operação | 64 | pagamento e outbox, AWS, rastreamento, testes de carga, custo, modelo reserva, cache de prompt e de resposta, memória, Telegram, segurança no cliente, resultado | nenhum obrigatório | v3 com espaços e salas, v4 e v5 | aviso repetido confirma uma vez, e a página de resultado existe |

Algoritmos correm ao lado: 40 problemas essenciais em C++, cerca de 1 h por semana, fora desta conta.

## Destino de cada fase

| Fase | Tema | Onde está |
|---|---|---|
| `f00` | Ambiente profissional e fundamentos da Web | Bloco 1 · Base |
| `f01` | JavaScript essencial para backend | Bloco 1 · Base |
| `f02` | Java Core: linguagem, OO, biblioteca, testes e concorrência | Arquivo · Java, LedgerFlow e materiais históricos |
| `f03` | SQL e PostgreSQL de verdade | Bloco 1 · Base |
| `f04` | LedgerFlow: Spring Boot, REST e PostgreSQL | Arquivo · Java, LedgerFlow e materiais históricos |
| `f05` | Spring Security, Docker e deploy | Arquivo · Java, LedgerFlow e materiais históricos |
| `f06` | TypeScript na prática | Bloco 1 · Base |
| `f07` | RabbitMQ e entrega confiável | Bloco 3 · IA |
| `f08` | IA: fundamentos e integração (A0–A1) | Bloco 3 · IA |
| `f09` | Node.js e fundamentos HTTP | Aprofundamento opcional (pausado) |
| `f10` | AWS, CI/CD, observabilidade e carga | Bloco 4 · Operação |
| `f11` | Arquitetura, portfólio e entrevistas | Aprofundamento opcional (pausado) |
| `f13` | Performance Engineering & Profiling de Node.js e Python | Aprofundamento opcional (pausado) |
| `f14` | Capacity Planning & Reliability Engineering | Aprofundamento opcional (pausado) |
| `f15` | Chaos Engineering & Site Reliability Engineering (SRE) | Aprofundamento opcional (pausado) |
| `f16` | Observabilidade avançada & Debugging de produção | Aprofundamento opcional (pausado) |
| `f17` | PostgreSQL avançado, Concorrência & Sistemas Distribuídos | Aprofundamento opcional (pausado) |
| `f18` | Mensageria avançada & Cache avançado | Aprofundamento opcional (pausado) |
| `f19` | Security Engineering avançada & Supply Chain | Aprofundamento opcional (pausado) |
| `f20` | API Engineering avançada & Zero-Downtime Engineering | Aprofundamento opcional (pausado) |
| `f21` | Disaster Recovery, Cloud avançado & FinOps | Aprofundamento opcional (pausado) |
| `f22` | System Design avançado, RFCs & Code Review sênior | Aprofundamento opcional (pausado) |
| `f23` | Liderança técnica | Aprofundamento opcional (pausado) |
| `f24` | Engenharia de produção e confiabilidade do App de treino | Aprofundamento opcional (pausado) |
| `f25` | Cenários obrigatórios de senioridade & Gates finais | Aprofundamento opcional (pausado) |
| `f26` | API completa: NestJS, Postgres, autenticação e Docker | Bloco 2 · Produto |
| `f27` | Qualidade web e integração opcional do TicketAtlas | Aprofundamento opcional (pausado) |
| `f28` | Ponte de navegador: HTML, CSS, DOM e eventos | Bloco 2 · Produto |
| `f29` | C avançado, redes e HTTP por TCP | Fundamentos de computação (pausado) |
| `f30` | Linux e operação de aplicações | Aprofundamento opcional (pausado) |
| `f31` | TypeScript aplicado e contratos | Aprofundamento opcional (pausado) |
| `f32` | Java sem Spring: arquivos, JDBC e HTTP | Arquivo · Java, LedgerFlow e materiais históricos |
| `f33` | Cloud e infraestrutura como código | Aprofundamento opcional (pausado) |
| `f34` | Python para IA | Bloco 1 · Base |
| `f35` | Busca e RAG: embeddings, pgvector, busca híbrida e fonte | Bloco 3 · IA |
| `f36` | App de treino: agente ponta a ponta (TS + Python) | Aprofundamento opcional (pausado) |
| `f37` | Linguagem C e memória | Fundamentos de computação (pausado) |
| `f38` | Computadores e sistemas operacionais | Fundamentos de computação (pausado) |
| `f39` | Algoritmos, estruturas de dados e matemática discreta | Fundamentos de computação (pausado) |
| `f40` | Matemática e fundamentos de Machine Learning para IA | Bloco 3 · IA |
| `f41` | Agentes, MCP e segurança de IA | Bloco 3 · IA |
| `f42` | Design de software, testes e arquitetura base | Bloco 2 · Produto |
| `f43` | React com TypeScript: telas que conversam com a API | Bloco 2 · Produto |
| `f44` | NestJS e Fastify: a API com módulos e injeção de dependência | Bloco 2 · Produto |
| `f45` | HTTP e Express: a primeira API, sem mágica | Bloco 1 · Base |
| `f46` | Redis e BullMQ: limite, cache e trabalho em segundo plano | Bloco 2 · Produto |
| `f47` | Primeira IA dentro do produto | Bloco 3 · IA |
| `f48` | Pagamento de teste, reembolso e outbox | Bloco 4 · Operação |
| `f49` | Avaliação de IA: provar que melhorou | Bloco 3 · IA |
| `f50` | Bloco 3 na prática: plate.ia v2 com assistente | Bloco 3 · IA |
| `f51` | Bloco 4 na prática: plate.ia v3 em operação | Bloco 4 · Operação |
| `f52` | Outros projetos grandes | Depois do Bloco 4 · Outros projetos grandes |
| `f53` | Bloco 2 na prática: plate.ia v1 no ar | Bloco 2 · Produto |
| `f54` | FDE: do problema da pessoa ao escopo | Bloco 1 · Base |
| `f55` | Versões 4 e 5: memória, Telegram e IA para todos | Bloco 4 · Operação |

## Itens que trocaram de fase

O ID é o mesmo, e a aula foi movida junto.

| Item | De | Para |
|---|---|---|
| `f07-redis-cache-aside` | `f07` | `f46` |
| `f13-testes-carga` | `f13` | `f10` |
| `f07-rate-limit` | `f07` | `f46` |
| `f07-kafka-topicos` | `f07` | `f48` |
| `f07-outbox` | `f07` | `f48` |
| `f07-service-identity` | `f07` | `f48` |
| `f08-dev-spec-driven` | `f08` | `f45` |
| `f08-contexto-agente` | `f08` | `f47` |
| `f26-primeiro-fluxo` | `f26` | `f45` |
| `f26-express-http` | `f26` | `f45` |
| `f35-react-langgraph` | `f35` | `f41` |
| `f35-guardrails` | `f35` | `f41` |
| `f35-langfuse-otel` | `f35` | `f41` |
| `f35-evals-ci` | `f35` | `f49` |
| `f41-evals-primeiros-projetos` | `f41` | `f49` |
| `f41-datasets-juiz` | `f41` | `f49` |
| `f09-consumidor-fila` | `f44` | `f46` |

## Itens novos

| Fase | Itens |
|---|---|
| `f01` | `f01-diagnostico-js` |
| `f07` | `f07-mini-rabbitmq` |
| `f08` | `f08-tecnicas-prompt`, `f08-alucinacao` |
| `f34` | `f34-mini-avaliador` |
| `f35` | `f35-chunking`, `f35-reranking`, `f35-citacao-abstencao` |
| `f41` | `f41-tool-use`, `f41-avaliar-caminho` |
| `f44` | `f44-mini-nest` |
| `f45` | `f45-mini-express`, `f45-revisao-diff` |
| `f53` | `f53-ticketatlas-api`, `f53-erros-paginacao`, `f53-deploy-ci`, `f53-desenhos`, `f53-gate` |
| `f46` | `f46-mini-redis`, `f46-mini-bullmq`, `f46-bullmq-operacao` |
| `f47` | `f47-resumo-prioridade`, `f47-desenhos`, `f47-agentes-hooks`, `f47-portfolio-vagas`, `f47-gate` |
| `f48` | `f48-estornos`, `f48-idempotencia-concorrencia`, `f48-mini-kafka` |
| `f49` | `f49-metricas-busca`, `f49-rubricas`, `f49-analise-erros`, `f49-evals-producao` |
| `f50` | `f50-ticketatlas-rag`, `f50-desenhos`, `f50-agentes-paralelos`, `f50-revisao-ci`, `f50-gate` |
| `f51` | `f51-ticketatlas-agente`, `f51-custo-latencia`, `f51-gateway-modelos`, `f51-operacao`, `f51-desenhos`, `f51-agentes-seguranca`, `f51-gate` |
| `f52` | `f52-notacerta`, `f52-patchlab`, `f52-diariovivo`, `f52-rotaviva` |

## Itens que viraram opcionais

`f03-projeto-marketplace`, `f07-service-identity`, `f08-cli-resumo`, `f08-llm-por-dentro`, `f10-aws-iam-vpc`, `f10-aws-rds-s3`, `f11-hexagonal`, `f11-solid-coesao`, `f26-react-base`, `f28-css`, `f28-dom-events`, `f28-game`, `f28-transfer`, `f34-numpy-dados`, `f34-sqlalchemy`, `f35-graphrag`, `f35-integracao-externa`, `f40-comparador-modelos`, `f40-inferencia-custo`, `f40-ml-fundamentos`, `f40-probabilidade-estatistica`, `f40-redes-neurais`, `f40-tokenizador-similaridade`, `f41-fine-tuning`, `f42-ddd-monolito`, `f42-refatoracao-patterns`
