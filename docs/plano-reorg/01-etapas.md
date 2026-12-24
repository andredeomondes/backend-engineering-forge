# As quatro etapas

Cerca de 353 h. A 5 h por semana, são perto de 71 semanas; a 10 h, perto de 35. Corrija com o seu
ritmo real no fim de cada etapa. A ordem que o app segue está em
[trilha.json](../curriculum/trilha.json).

## Etapa 1 · API (91 h)

| Unidade | Horas | Conteúdo | Entrega |
|---|---|---|---|
| 1.1 JS que falta | 12 | `js-13`, `js-18` a `js-23`: classes, callbacks, promises, async, erros, event loop. Diagnóstico sem IA primeiro; estudar só o que falhar | Diagnóstico registrado e lacunas fechadas |
| 1.2 TypeScript essencial | 10 | `ts-01` e o necessário de uniões, narrowing, generics, `unknown` e validação em runtime | Tipos do domínio de chamados |
| 1.3 HTTP puro | 6 | `ts-09` em `node:http` | POST aceito, POST recusado e GET |
| 1.4 Express | 5 | Miniprojeto 1 | Mesmo contrato do `ts-09` |
| 1.5 NestJS com Fastify | 5 | Miniprojeto 2 | Mesmo contrato com injeção de dependência |
| 1.6 SQL e PostgreSQL | 12 | Modelo, constraints, joins, transações, isolamento, locks, índices, `EXPLAIN`, migrations | Esquema do TicketAtlas e um teste de concorrência |
| 1.7 TicketAtlas: API | 8 | Módulos, repositório Postgres, erros, paginação, OpenAPI | Abrir, listar e mudar status |
| 1.8 Autenticação e segurança | 8 | Hash de senha, sessão ou JWT, papéis, CORS, SQL injection, isolamento entre usuários | Testes de 401, 403 e acesso cruzado |
| 1.9 Docker e deploy | 8 | Dockerfile, Compose, variáveis, health check, CI, logs | API pública |
| 1.10 Agentes de código | 2 | Spec, plano e revisão de diff (parte 7) | Níveis L1 e L2 tentados |
| 1.11 Gate | 2 | Refazer uma rota sem IA e explicar em 5 minutos | Gravação ou nota de defesa |
| Algoritmos | 9 | Problemas 1 a 10 em C++ | 10 resolvidos, com revisão |
| Arquitetura | 4 | 2 desenhos | Desenhos e justificativas |

**Pronta quando:** a API está publicada, os testes passam em ambiente limpo e a rota do gate foi refeita sem IA.

## Etapa 2 · Primeira IA (70 h)

| Unidade | Horas | Conteúdo | Entrega |
|---|---|---|---|
| 2.1 Fundamentos de LLM | 10 | Tokens, contexto, temperatura, alucinação, técnicas de prompt, escolha de modelo, custo | Comparação medida de 2 modelos |
| 2.2 Saída confiável | 9 | Schema com Zod, streaming, timeout, retry, prompt versionado | Resposta inválida é recusada e tratada |
| 2.3 React essencial | 12 | Componentes, estado, efeitos, dados da API, formulário | Lista, detalhe e abertura de chamado com carregando, vazio e erro |
| 2.4 Redis | 8 | Miniprojeto 3 e integração: limite por usuário e cache de resumo | Limite vale em duas instâncias |
| 2.5 BullMQ | 12 | Miniprojeto 4 e integração: worker, retry, falhas, reprocesso, encerramento limpo | Resumo em segundo plano |
| 2.6 IA no TicketAtlas | 5 | Resumo e prioridade sugeridos | Abrir chamado funciona sem o provedor |
| 2.7 Agentes de código | 2 | AGENTS.md, testes antes, hooks | Nível L2 confirmado |
| 2.8 Portfólio e gate | 4 | README, demo, currículo, primeira lista de vagas | Projeto demonstrável e candidaturas iniciadas |
| Algoritmos | 4 | Problemas 11 a 15 | 5 resolvidos |
| Arquitetura | 4 | 2 desenhos | Desenhos e justificativas |

**Pronta quando:** com o provedor de IA desligado, abrir chamado continua funcionando e o trabalho pendente é recuperado depois.

## Etapa 3 · RAG e evals (109 h)

| Unidade | Horas | Conteúdo | Entrega |
|---|---|---|---|
| 3.1 Python | 14 | Tipos, ambientes com uv, módulos, iteradores, async, pytest, Pydantic | Exercícios com testes |
| 3.2 Avaliador | 4 | Miniprojeto 5 | Resposta ruim é reprovada |
| 3.3 FastAPI e contrato | 8 | Serviço de IA, contrato TS↔Python, erros e timeout | Teste de contrato nos dois lados |
| 3.4 Ingestão | 10 | Parsing, chunking, metadados, idempotência | Reprocessar não duplica |
| 3.5 Embeddings e pgvector | 8 | Similaridade, índice vetorial, filtros, permissão por documento | Busca vetorial medida |
| 3.6 Busca híbrida e reranking | 12 | Texto e vetor, fusão de rankings, reranking, comparação | Tabela de recall@k e MRR por estratégia |
| 3.7 Resposta com fonte | 6 | Citação, abstenção, permissão | "Não encontrei" quando não houver evidência |
| 3.8 Evals | 16 | 30 a 50 perguntas, rubricas, juiz calibrado com notas humanas, análise de erros, CI | Uma queda de métrica plantada reprova o PR |
| 3.9 RabbitMQ | 10 | Miniprojeto 6 e ADR contra BullMQ | Ingestão entre TS e Python |
| 3.10 Agentes de código | 2 | Skills, subagentes, revisão no CI | Nível L3 |
| 3.11 Gate | 2 | Explicar um erro do RAG e corrigi-lo com números, sem IA | Relatório de uma página |
| Algoritmos | 13 | Problemas 16 a 30, com 5 refeitos em Python | 15 resolvidos |
| Arquitetura | 4 | 2 desenhos | Desenhos e justificativas |

**Pronta quando:** uma mudança de prompt, chunking ou modelo é aceita ou recusada por números.

## Etapa 4 · Agente e produção (83 h)

| Unidade | Horas | Conteúdo | Entrega |
|---|---|---|---|
| 4.1 Tools e loop | 10 | Chamada de função, validação de argumentos, limite de passos e de custo, workflow ou agente | Loop escrito à mão antes de framework |
| 4.2 MCP | 8 | Servidor em TS, cliente, autorização | Busca exposta como tool |
| 4.3 Aprovação e permissões | 8 | Menor privilégio, aprovação humana, auditoria | Escrita sem aprovação é recusada pelo código |
| 4.4 Módulo de estornos | 12 | Limites por papel, transação, idempotência, concorrência, outbox. Dinheiro simulado | Dois pedidos iguais e simultâneos geram um estorno |
| 4.5 Segurança de IA | 10 | Injection direta e por documento, dados pessoais, vazamento entre usuários | 10 ataques documentados, com correção e teste |
| 4.6 Custo e observabilidade | 8 | Cache de prompt, batch, roteamento, traces de TS a Python, p95 | Custo e latência antes e depois, com os mesmos evals |
| 4.7 Kafka | 6 | Miniprojeto 7 e ADR | Replay chega ao mesmo total |
| 4.8 Operação | 4 | SLO, alerta, backup, restore, rollback, em AWS | Restore executado e cronometrado |
| 4.9 Agentes de código | 2 | MCP, permissões, custo, dois agentes | Nível L4 |
| 4.10 Gate | 2 | Defesa da arquitetura e investigação de um incidente simulado, sem IA | Postmortem curto |
| Algoritmos | 9 | Problemas 31 a 40 | 10 resolvidos |
| Arquitetura | 4 | 2 desenhos | Desenhos e justificativas |

**Pronta quando:** o agente não executa nada sem aprovação, mesmo sob ataque.

## Destino de cada fase

"Antes" é o nível da trilha anterior.

| Fase | Tema | Antes | Agora |
|---|---|---|---|
| `f00` | Ambiente profissional e fundamentos da Web | lv1 | Etapa 1 · API |
| `f01` | JavaScript essencial para backend | lv1 | Etapa 1 · API |
| `f02` | Java Core: linguagem, OO, biblioteca, testes e concorrência | lv8 | Arquivo · Java, LedgerFlow e materiais históricos |
| `f03` | SQL e PostgreSQL de verdade | lv2 | Etapa 1 · API |
| `f04` | LedgerFlow: Spring Boot, REST e PostgreSQL | lv8 | Arquivo · Java, LedgerFlow e materiais históricos |
| `f05` | Spring Security, Docker e deploy | lv8 | Arquivo · Java, LedgerFlow e materiais históricos |
| `f06` | TypeScript na prática | lv1 | Etapa 1 · API |
| `f07` | RabbitMQ e entrega confiável | lv2 | Etapa 3 · RAG e evals |
| `f08` | IA: fundamentos e integração (A0–A1) | lv4 | Etapa 2 · Primeira IA |
| `f09` | Node.js e fundamentos HTTP | lv2 | Aprofundamento opcional (pausado) |
| `f10` | AWS, CI/CD e observabilidade | lv5 | Etapa 4 · Agente e produção |
| `f11` | Arquitetura, portfólio e entrevistas | lv6 | Aprofundamento opcional (pausado) |
| `f13` | Performance Engineering & Profiling de Node.js e Python | lv5 | Aprofundamento opcional (pausado) |
| `f14` | Capacity Planning & Reliability Engineering | lv6 | Aprofundamento opcional (pausado) |
| `f15` | Chaos Engineering & Site Reliability Engineering (SRE) | lv6 | Aprofundamento opcional (pausado) |
| `f16` | Observabilidade avançada & Debugging de produção | lv5 | Aprofundamento opcional (pausado) |
| `f17` | PostgreSQL avançado, Concorrência & Sistemas Distribuídos | lv6 | Aprofundamento opcional (pausado) |
| `f18` | Mensageria avançada & Cache avançado | lv6 | Aprofundamento opcional (pausado) |
| `f19` | Security Engineering avançada & Supply Chain | lv6 | Aprofundamento opcional (pausado) |
| `f20` | API Engineering avançada & Zero-Downtime Engineering | lv6 | Aprofundamento opcional (pausado) |
| `f21` | Disaster Recovery, Cloud avançado & FinOps | lv5 | Aprofundamento opcional (pausado) |
| `f22` | System Design avançado, RFCs & Code Review sênior | lv6 | Aprofundamento opcional (pausado) |
| `f23` | Liderança técnica | lv6 | Aprofundamento opcional (pausado) |
| `f24` | Engenharia de produção e confiabilidade do App de treino | lv5 | Aprofundamento opcional (pausado) |
| `f25` | Cenários obrigatórios de senioridade & Gates finais | lv6 | Aprofundamento opcional (pausado) |
| `f26` | TicketAtlas · API: NestJS, Postgres, autenticação e Docker | lv2 | Etapa 1 · API |
| `f27` | Qualidade web e integração opcional do TicketAtlas | lv3 | Aprofundamento opcional (pausado) |
| `f28` | Ponte de navegador: HTML, CSS, DOM e eventos | lv3 | Etapa 2 · Primeira IA |
| `f29` | C avançado, redes e HTTP por TCP | lv7 | Fundamentos de computação (pausado) |
| `f30` | Linux e operação de aplicações | lv5 | Aprofundamento opcional (pausado) |
| `f31` | TypeScript aplicado e contratos | lv2 | Aprofundamento opcional (pausado) |
| `f32` | Java sem Spring: arquivos, JDBC e HTTP | lv8 | Arquivo · Java, LedgerFlow e materiais históricos |
| `f33` | Cloud e infraestrutura como código | lv5 | Aprofundamento opcional (pausado) |
| `f34` | Python para IA | lv4 | Etapa 3 · RAG e evals |
| `f35` | Cérebro de IA do TicketAtlas: RAG com fontes e avaliação | lv4 | Etapa 3 · RAG e evals |
| `f36` | App de treino: agente ponta a ponta (TS + Python) | lv5 | Aprofundamento opcional (pausado) |
| `f37` | Linguagem C e memória | lv7 | Fundamentos de computação (pausado) |
| `f38` | Computadores e sistemas operacionais | lv7 | Fundamentos de computação (pausado) |
| `f39` | Algoritmos, estruturas de dados e matemática discreta | lv7 | Fundamentos de computação (pausado) |
| `f40` | Matemática e fundamentos de Machine Learning para IA | lv4 | Etapa 3 · RAG e evals |
| `f41` | Agentes, MCP e segurança de IA | lv4 | Etapa 4 · Agente e produção |
| `f42` | Design de software, testes e arquitetura base | lv2 | Etapa 1 · API |
| `f43` | React com TypeScript: a interface do TicketAtlas | lv3 | Etapa 2 · Primeira IA |
| `f44` | NestJS e Fastify: a API com módulos e injeção de dependência | lv2 | Etapa 1 · API |
| `f45` | HTTP e Express: a primeira API, sem mágica | nova | Etapa 1 · API |
| `f53` | Etapa 1 na prática: API publicada e gate | nova | Etapa 1 · API |
| `f46` | Redis e BullMQ: limite, cache e trabalho em segundo plano | nova | Etapa 2 · Primeira IA |
| `f47` | Etapa 2 na prática: IA no TicketAtlas, portfólio e gate | nova | Etapa 2 · Primeira IA |
| `f48` | Estornos, outbox e Kafka | nova | Etapa 4 · Agente e produção |
| `f49` | Avaliação de IA: provar que melhorou | nova | Etapa 3 · RAG e evals |
| `f50` | Etapa 3 na prática: RAG do TicketAtlas e gate | nova | Etapa 3 · RAG e evals |
| `f51` | Etapa 4 na prática: agente seguro em produção e gate | nova | Etapa 4 · Agente e produção |
| `f52` | Projetos grandes em outros campos | nova | Depois da Etapa 4 · Projetos grandes |

## Itens que trocaram de fase

O ID é o mesmo, e a aula foi movida junto.

| Item | De | Para |
|---|---|---|
| `f07-redis-cache-aside` | `f07` | `f46` |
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
| `f49` | `f49-metricas-busca`, `f49-rubricas`, `f49-analise-erros` |
| `f50` | `f50-ticketatlas-rag`, `f50-desenhos`, `f50-agentes-paralelos`, `f50-revisao-ci`, `f50-gate` |
| `f51` | `f51-ticketatlas-agente`, `f51-custo-latencia`, `f51-operacao`, `f51-desenhos`, `f51-agentes-seguranca`, `f51-gate` |
| `f52` | `f52-notacerta`, `f52-patchlab`, `f52-diariovivo`, `f52-rotaviva` |

## Itens que viraram opcionais

`f03-projeto-marketplace`, `f07-service-identity`, `f08-cli-resumo`, `f08-llm-por-dentro`, `f10-aws-iam-vpc`, `f10-aws-rds-s3`, `f11-hexagonal`, `f11-solid-coesao`, `f26-react-base`, `f28-css`, `f28-dom-events`, `f28-game`, `f28-transfer`, `f34-numpy-dados`, `f34-sqlalchemy`, `f35-graphrag`, `f35-integracao-externa`, `f40-comparador-modelos`, `f40-inferencia-custo`, `f40-ml-fundamentos`, `f40-probabilidade-estatistica`, `f40-redes-neurais`, `f40-tokenizador-similaridade`, `f41-fine-tuning`, `f42-ddd-monolito`, `f42-refatoracao-patterns`
