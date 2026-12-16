# Auditoria de conteúdo do ForgeOS

Gerada em 2026-12-16 por `npm run audit:content`.

## Resumo

| Área | Total | Completo | Vazio | Raso (< 1,5 KB) |
|---|---|---|---|---|
| Tópicos da trilha (lições) | 295 | 76 | 219 | 0 |
| Unidades de exercício | 55 | 55 | 0 sem exercícios · 0 sem testes | — |
| Exercícios com Entrada e Saída | 744 | 706 | 38 | — |
| Problemas de DSA com casos de teste | 667 | 239 | 428 | — |
| Projetos com UML e passo a passo | 12 | 12 | 0 | — |

## Tópicos sem lição, por nível e fase (na ordem da trilha)

### LV1 · JavaScript, TypeScript e ambiente — 6/10 com lição (60%)

- **AMBIENTE+WEB** (f00): 6/10
  - [ ] Repositório criado com estrutura canônica `f00-repositorio-estrutura`
  - [ ] Lint, formatter e test runner configurados `f00-lint-formatter-testes`
  - [ ] Painel web local com SQLite, diário, testes, dicas e revisões `f00-painel-web-local`
  - [ ] Testes de sistema separados dos exercícios incompletos `f00-testes-de-sistema`

### LV2 · TicketAtlas · API (backend) — 37/37 com lição (100%)

- **TICKETATLAS API** (f26): completa ✓
- **NESTJS + FASTIFY** (f44): completa ✓
- **DESIGN+TESTES** (f42): completa ✓
- **CACHE+MENSAGERIA** (f07): completa ✓
- **TS APLICADO** (f31): completa ✓

### LV3 · TicketAtlas · Interface (front) — 23/23 com lição (100%)

- **HTML + CSS + DOM** (f28): completa ✓
- **REACT + TS** (f43): completa ✓
- **QUALIDADE WEB** (f27): completa ✓

### LV4 · IA no TicketAtlas — 10/44 com lição (23%)

- **IA FUNDAMENTOS** (f08): completa ✓
- **PYTHON** (f34): 0/9
  - [ ] Sintaxe, tipos e type hints `f34-sintaxe-tipos`
  - [ ] Uv, ambientes e dependências `f34-uv-ambientes`
  - [ ] Testes com pytest `f34-pytest`
  - [ ] Validação com Pydantic `f34-pydantic`
  - [ ] Async/await em Python `f34-async`
  - [ ] API com FastAPI `f34-fastapi`
  - [ ] Persistência com SQLAlchemy `f34-sqlalchemy`
  - [ ] Iteradores, generators, decorators e context managers `f34-generators-decorators`
  - [ ] NumPy e processamento de dados `f34-numpy-dados`
- **MATEMÁTICA+ML** (f40): 0/8
  - [ ] Vetores, matrizes, produto escalar e similaridade de cosseno `f40-algebra-linear`
  - [ ] Probabilidade e estatística aplicadas `f40-probabilidade-estatistica`
  - [ ] Fundamentos de Machine Learning e métricas `f40-ml-fundamentos`
  - [ ] Redes neurais e deep learning em nível conceitual `f40-redes-neurais`
  - [ ] Tokenização, embeddings e transformers `f40-tokenizacao-embeddings`
  - [ ] Inferência, KV cache, quantização, custo e latência `f40-inferencia-custo`
  - [ ] Projeto: tokenizador didático e motor de similaridade textual `f40-tokenizador-similaridade`
  - [ ] Projeto: comparador de modelos com métricas `f40-comparador-modelos`
- **CÉREBRO DE IA** (f35): 0/10
  - [ ] Ingestão de documentos: parsing, OCR e pipeline idempotente `f35-ingestao-docs`
  - [ ] Embeddings e pgvector `f35-embeddings-pgvector`
  - [ ] RAG híbrido com citação de fonte `f35-rag-hibrido`
  - [ ] Grafo de conhecimento e GraphRAG: quando o grafo vence a busca vetorial `f35-graphrag`
  - [ ] Agente ReAct feito à mão, depois LangGraph `f35-react-langgraph`
  - [ ] Guardrails de entrada e saída (OWASP LLM Top 10) `f35-guardrails`
  - [ ] Langfuse e OpenTelemetry `f35-langfuse-otel`
  - [ ] Evals com pytest e DeepEval no CI `f35-evals-ci`
  - [ ] Contrato entre o backend TS e o serviço Python `f35-contrato-ts-python`
  - [ ] Integrar com sistema externo: webhook assinado, API de terceiro e OAuth/SSO `f35-integracao-externa`
- **AGENTES+EVALS** (f41): 0/7
  - [ ] Evals desde o primeiro projeto de IA `f41-evals-primeiros-projetos`
  - [ ] Datasets de avaliação e LLM-as-a-Judge com seus limites `f41-datasets-juiz`
  - [ ] Engenharia de contexto e Harness Engineering `f41-harness-contexto`
  - [ ] Model Context Protocol: servidor e cliente `f41-mcp-servidor-cliente`
  - [ ] Prompt injection e controle de permissões de agentes `f41-prompt-injection`
  - [ ] Modos Manual, AI-Assisted e AI Review na prática `f41-modos-ia`
  - [ ] Fine-tuning como aprofundamento opcional `f41-fine-tuning`

### LV5 · Production Engineering — 0/57 com lição (0%)

- **LINUX OPS** (f30): 0/7
  - [ ] Usuários, grupos e permissões `f30-topico-1`
  - [ ] Pacotes, processos e sinais `f30-topico-2`
  - [ ] CPU, memória, disco e portas `f30-topico-3`
  - [ ] Bash e SSH `f30-topico-4`
  - [ ] systemd e journal: serviços e logs `f30-topico-5`
  - [ ] Agendamento com cron e timers, e DNS `f30-topico-6`
  - [ ] Proxy reverso (Nginx) e TLS `f30-topico-7`
- **CLOUD+CI/CD** (f10): 0/9
  - [ ] Pipeline CI com GitHub Actions `f10-github-actions`
  - [ ] IAM e rede básica na AWS `f10-aws-iam-vpc`
  - [ ] Deploy em ECS/Fargate `f10-aws-compute`
  - [ ] RDS, S3 e ECR `f10-aws-rds-s3`
  - [ ] Gestão de segredos `f10-segredos`
  - [ ] Logs estruturados com correlation id `f10-logs-estruturados`
  - [ ] Métricas e traces com OpenTelemetry (TS → Python) `f10-metricas-traces`
  - [ ] Alertas e health checks `f10-alertas`
  - [ ] GitHub Actions com evals, smoke, rollback e alarme de gasto na AWS `f10-recovery-validation`
- **CLOUD + IAC** (f33): 0/7
  - [ ] AWS: contas, regiões e IAM `f33-topico-1`
  - [ ] Rede (VPC, subnets) e ECS com Fargate `f33-topico-2`
  - [ ] RDS (Postgres gerenciado) e ECR (registro de imagens) `f33-topico-3`
  - [ ] S3 e Secrets Manager `f33-topico-4`
  - [ ] CloudWatch e alerta de orçamento `f33-topico-5`
  - [ ] Deploy, rollback e restore com Terraform (state, plan, apply) `f33-topico-6`
  - [ ] Kubernetes como extensão `f33-topico-7`
- **OBSERVABILIDADE** (f16): 0/6
  - [ ] Logs estruturados, correlation ID e trace ID `f16-logs-correlation`
  - [ ] Métricas e tracing distribuído com OpenTelemetry `f16-metricas-tracing`
  - [ ] RED, USE e Golden Signals `f16-red-use-golden`
  - [ ] Dashboards e alertas com cardinalidade controlada `f16-dashboards-alertas`
  - [ ] Segurança de logs: sem PII, segredos ou tokens `f16-seguranca-logs`
  - [ ] Diagnóstico de 3 cenários de production-debugging `f16-debugging-3-cenarios`
- **PERFORMANCE** (f13): 0/7
  - [ ] Testes de carga, stress, spike e soak `f13-testes-carga`
  - [ ] Baseline de performance (performance-baseline.md) `f13-baseline-performance`
  - [ ] Latência p50/p95/p99, throughput e error rate `f13-latencia-percentis`
  - [ ] CPU e heap profiling com flamegraphs `f13-profiling-flamegraph`
  - [ ] Event loop lag e memory leaks `f13-event-loop-leaks`
  - [ ] Connection pool e keep-alive `f13-pool-keepalive`
  - [ ] Benchmark antes/depois de uma otimização `f13-benchmark-antes-depois`
- **DR+CLOUD+FINOPS** (f21): 0/8
  - [ ] Estratégia de backup e restore testado `f21-backup-restore`
  - [ ] RTO, RPO e point-in-time recovery `f21-rto-rpo-pitr`
  - [ ] Runbook de desastre `f21-runbook-desastre`
  - [ ] Corrupção de dados e recuperação de serviço `f21-corrupcao-recuperacao`
  - [ ] Outage regional em nível de design `f21-outage-regional`
  - [ ] Cloud avançado sobre a base da Fase 11 `f21-cloud-avancado`
  - [ ] Investigação e controle de custo (FinOps) `f21-finops-custos`
  - [ ] Disaster-recovery-plan.md e cost-analysis.md `f21-dr-plan-custos`
- **APP DE TREINO** (f36): 0/10
  - [ ] API de regras em NestJS `f36-api-nestjs`
  - [ ] Front em Next.js: login, chat do agente e painel do treino `f36-front-next`
  - [ ] Servidor MCP em TypeScript `f36-mcp-server`
  - [ ] Memória curta (Redis) e longa (Mem0) `f36-mem0-redis`
  - [ ] Roteador de skills `f36-roteador-skills`
  - [ ] Agentes de longa duração com aprovação humana `f36-agentes-longos`
  - [ ] AI Gateway: fallback, cache semântico, roteamento e orçamento `f36-ai-gateway`
  - [ ] Terraform na AWS `f36-terraform-aws`
  - [ ] Multi-tenant e LGPD `f36-multitenant-lgpd`
  - [ ] Discovery com usuário real, spec do problema e demo gravada (FDE) `f36-discovery-demo`
- **PRODUÇÃO** (f24): 0/3
  - [ ] SLOs e primeiro gargalo medido `f24-slos`
  - [ ] Plano de incidente e de recuperação `f24-plano-incidente`
  - [ ] Apresentação do App de treino como em produção `f24-apresentacao-producao`

### LV6 · Advanced Engineering (sem prazo) — 0/79 com lição (0%)

- **POSTGRES AVANÇADO** (f17): 0/9
  - [ ] MVCC, locks e deadlocks `f17-mvcc-locks`
  - [ ] Locking otimista vs. pessimista `f17-locking-otimista`
  - [ ] Anomalias de isolamento `f17-anomalias-isolamento`
  - [ ] EXPLAIN ANALYZE e investigação de query lenta `f17-explain-analyze`
  - [ ] Índices parciais, covering e vacuum `f17-indices-vacuum`
  - [ ] Réplicas, lag e backup com point-in-time recovery `f17-replicas-pitr`
  - [ ] Consistência forte vs. eventual, CAP e PACELC `f17-consistencia-cap`
  - [ ] Saga, outbox e inbox `f17-saga-outbox-inbox`
  - [ ] Overselling de assento corrigido com teste concorrente `f17-overselling-assento`
- **MENSAGERIA+CACHE** (f18): 0/8
  - [ ] Consumer groups, retries e DLQ `f18-consumer-groups-dlq`
  - [ ] Poison message e ordenação `f18-poison-ordenacao`
  - [ ] Consumer idempotente e deduplicação `f18-consumer-idempotente`
  - [ ] Versionamento de eventos e replay `f18-versionamento-replay`
  - [ ] Outbox, inbox e contratos de evento `f18-outbox-inbox`
  - [ ] Write-through, write-behind e invalidação `f18-write-through-invalidacao`
  - [ ] Stampede, penetration e avalanche de cache `f18-stampede-avalanche`
  - [ ] Políticas de eviction e hot keys `f18-eviction-hot-keys`
- **ZERO-DOWNTIME** (f20): 0/9
  - [ ] Rate limiting distribuído e idempotency keys `f20-rate-limit-idempotency`
  - [ ] Paginação por cursor `f20-paginacao-cursor`
  - [ ] Versionamento e deprecation de API `f20-versionamento-api`
  - [ ] Cancelamento, timeout e retry seguro `f20-cancelamento-retry`
  - [ ] Assinatura de webhook e proteção contra replay `f20-webhook-assinatura`
  - [ ] Contract testing e consumer-driven contracts `f20-contract-testing`
  - [ ] Rolling, blue/green, canary e feature flags `f20-deploy-strategies`
  - [ ] Migration expand/contract sem downtime `f20-expand-contract`
  - [ ] Rollback e roll-forward de migration falha `f20-rollback-migration`
- **SEC AVANÇADA** (f19): 0/8
  - [ ] Threat modeling com STRIDE e abuse cases `f19-stride-abuse-cases`
  - [ ] Tenant escape e abuso de lógica de negócio `f19-tenant-escape`
  - [ ] Rotação de segredos e chaves, KMS e IAM avançado `f19-rotacao-kms-iam`
  - [ ] Roubo de refresh token e credential stuffing `f19-refresh-token-theft`
  - [ ] Audit logs e resposta a incidente de segurança `f19-audit-logs`
  - [ ] Dependabot, SAST, DAST e scan de container `f19-dependabot-sast`
  - [ ] Lockfiles, pinning e typosquatting `f19-lockfiles-typosquatting`
  - [ ] Threat-model.md da revenda P2P `f19-threat-model-p2p`
- **CAPACIDADE** (f14): 0/7
  - [ ] Estimativa de capacidade e primeiro gargalo `f14-capacidade-gargalo`
  - [ ] Timeout, retry, backoff e jitter `f14-timeout-retry-jitter`
  - [ ] Circuit breaker, bulkhead e fallback `f14-circuit-bulkhead`
  - [ ] Graceful degradation e load shedding `f14-degradacao-graceful`
  - [ ] Rate limiting e health checks `f14-rate-limit-health`
  - [ ] Idempotência e deduplicação `f14-idempotencia-dedup`
  - [ ] Retry mal configurado derruba serviço degradado `f14-retry-storm`
- **CAOS+SRE** (f15): 0/7
  - [ ] Failure injection local e seguro `f15-failure-injection`
  - [ ] Experimento de falha no TicketAtlas `f15-experimento-falha`
  - [ ] SLI, SLO, SLA e error budget `f15-sli-slo-sla`
  - [ ] MTTD, MTTR e severidade de incidente `f15-mttd-mttr`
  - [ ] Runbooks e alertas sem fadiga `f15-runbooks-alertas`
  - [ ] Postmortem sem culpa `f15-postmortem`
  - [ ] Proposta de mitigação a partir do experimento `f15-mitigacao-proposta`
- **SYSTEM DESIGN** (f22): 0/7
  - [ ] System design com requisitos e trade-offs explícitos `f22-system-design-tradeoffs`
  - [ ] Estimativas e gargalos de um sistema `f22-estimativas-gargalos`
  - [ ] Estrutura de um RFC `f22-estrutura-rfc`
  - [ ] Alternativas e riscos num RFC `f22-alternativas-riscos`
  - [ ] RFC completo para o TicketAtlas `f22-rfc-ticketatlas`
  - [ ] Code review de nível sênior `f22-code-review-senior`
  - [ ] SIMULAR_PR com 8 problemas por severidade `f22-simular-pr`
- **ARQUITETURA** (f11): 0/7
  - [ ] Monólito modular vs. microsserviços `f11-monolito-microsservicos`
  - [ ] Decisões registradas em ADR `f11-adr`
  - [ ] Diagramas C4 do TicketAtlas e do App de treino `f11-diagramas-c4`
  - [ ] README de portfólio com demo `f11-readme-portfolio`
  - [ ] Simulação de entrevista: código, comportamental (STAR) e system design de LLM `f11-entrevista-tecnica`
  - [ ] System design de nível júnior/pleno `f11-system-design-junior`
  - [ ] Engenharia assistida por IA: especificação, teste independente e review `f11-ai-code-review`
- **LIDERANÇA** (f23): 0/7
  - [ ] Decompor iniciativas e escrever propostas `f23-decompor-iniciativas`
  - [ ] Estimar, priorizar e negociar escopo `f23-estimar-priorizar`
  - [ ] Comunicar dívida técnica e trade-offs a produto `f23-comunicar-divida`
  - [ ] Revisar código e orientar outro desenvolvedor `f23-orientar-revisar`
  - [ ] Responder a incidentes e conduzir postmortems `f23-incidentes-postmortem`
  - [ ] Decidir com informação incompleta `f23-decidir-incerteza`
  - [ ] SIMULAR_TRABALHO de ponta a ponta `f23-simular-trabalho`
- **GATES FINAIS** (f25): 0/10
  - [ ] P99 que sobe de 150 ms para 3 s `f25-p99-sobe`
  - [ ] Banco com CPU a 95% `f25-cpu-95`
  - [ ] Fila com 1.000.000 de jobs atrasados `f25-fila-atrasada`
  - [ ] Tenant que viu dado de outro tenant `f25-tenant-vazou`
  - [ ] Deploy que aumenta HTTP 500 em 300% `f25-deploy-500`
  - [ ] Migration em tabela gigante sem downtime `f25-migration-gigante`
  - [ ] Evento alterado sem quebrar consumidores `f25-evento-alterado`
  - [ ] Dois pedidos vendem o último item `f25-ultimo-item`
  - [ ] Conta da AWS que triplica `f25-conta-aws`
  - [ ] Incidente às 02:00 sob sua responsabilidade `f25-incidente-0200`

### Fundamentos de computação · trilha paralela — 0/27 com lição (0%)

- **C BÁSICO** (f37): 0/7
  - [ ] Binário e hexadecimal, compilação e linkedição `f37-binario-compilacao`
  - [ ] Tipos, arrays e strings em C `f37-tipos-arrays-strings`
  - [ ] Endereços, ponteiros, stack e heap `f37-ponteiros-stack-heap`
  - [ ] Structs e malloc, calloc, realloc e free `f37-structs-malloc`
  - [ ] Memory leaks e undefined behavior `f37-leaks-ub`
  - [ ] Projeto: CRUD em C com persistência em arquivos `f37-crud-arquivos`
  - [ ] Projeto: lista, pilha, fila e hash table em C `f37-lib-estruturas`
- **SOCKETS+REDES** (f29): 0/6
  - [ ] Ponteiros, stack, heap e malloc/free `f29-topico-2`
  - [ ] Debugger e sanitizers `f29-topico-4`
  - [ ] Servidor HTTP mínimo com socket `f29-topico-8`
  - [ ] TCP/IP, DNS e o caminho de uma requisição `f29-tcp-ip-dns`
  - [ ] Alocador de memória didático `f29-alocador-didatico`
  - [ ] Mini Shell: fork, exec e pipes `f29-mini-shell`
- **SO+ARQUITETURA** (f38): 0/7
  - [ ] Processador e execução de instruções `f38-cpu-instrucoes`
  - [ ] Hierarquia de memória e cache `f38-hierarquia-memoria`
  - [ ] Processos e threads `f38-processos-threads`
  - [ ] Memória virtual e paginação `f38-memoria-virtual`
  - [ ] Concorrência, paralelismo e sincronização `f38-concorrencia`
  - [ ] Sistemas de arquivos `f38-sistema-arquivos`
  - [ ] Abstração e interpretação de programas `f38-interpretacao-programas`
- **ALGORITMOS+DISCRETA** (f39): 0/7
  - [ ] Complexidade computacional e recorrências `f39-complexidade`
  - [ ] Estruturas lineares e hash tables `f39-lineares-hash`
  - [ ] Árvores, heaps e busca `f39-arvores-heaps`
  - [ ] Grafos: BFS, DFS e caminhos `f39-grafos`
  - [ ] Ordenação, recursividade e algoritmos gulosos `f39-ordenacao-recursao`
  - [ ] Programação dinâmica `f39-dp`
  - [ ] Lógica, conjuntos, relações e combinatória aplicadas `f39-discreta`

### DSA em C++ · paralela — 0/7 com lição (0%)

- **DSA** (f12): 0/7
  - [ ] Etapas 1 e 2 · Fundamentos em C++, STL, complexidade e busca completa `f12-python-dsa`
  - [ ] Etapa 3 · Ordenação, busca binária, dois ponteiros e guloso `f12-cp-busca-guloso`
  - [ ] Etapas 4 e 5 · Grafos I (DFS, BFS, Dijkstra, DSU, MST) e programação dinâmica `f12-cp-grafos-dp`
  - [ ] Etapas 6 e 7 · Matemática e estruturas para intervalos (Fenwick, segment tree) `f12-cp-matematica-intervalos`
  - [ ] Etapas 8 e 9 · Árvores (LCA, HLD, centroide) e strings (KMP, hashing, suffix array) `f12-cp-arvores-strings`
  - [ ] Etapas 10 e 11 · Grafos avançados, fluxos e geometria computacional `f12-cp-fluxo-geometria`
  - [ ] Etapas 12 a 14 · Técnicas avançadas, tópicos da Maratona UFMG e simulados SBC `f12-cp-avancado-maratona`

## Unidades de exercício

| Unidade | Exercícios | Testes | Código | Pistas | Missões detalhadas | Com exemplo | README |
|---|---|---|---|---|---|---|---|
| js-01 · Unidade 1 — Valores, tipos e operadores | 16 | ✓ | ✓ | 3 | — | 16/16 | 5656 B |
| js-02 · Unidade 2 — Controle de fluxo | 16 | ✓ | ✓ | 3 | — | 16/16 | 6750 B |
| js-03 · Unidade 3 — Funções | 16 | ✓ | ✓ | 3 | — | 16/16 | 7647 B |
| js-04 · Unidade 4 — Escopo léxico | 16 | ✓ | ✓ | 3 | — | 16/16 | 9192 B |
| js-05 · Unidade 5 — Closures | 16 | ✓ | ✓ | 3 | — | 16/16 | 8172 B |
| js-06 · Unidade 6 — Arrays e objetos | 16 | ✓ | ✓ | 3 | — | 16/16 | 8005 B |
| js-07 · Unidade 7 — Referências, mutabilidade e cópias | 16 | ✓ | ✓ | 3 | — | 16/16 | 8629 B |
| js-08 · Unidade 8 — Funções de alta ordem | 16 | ✓ | ✓ | 3 | — | 16/16 | 6360 B |
| js-09 · Unidade 9 — map, filter, find, some, every, reduce | 16 | ✓ | ✓ | 3 | ✓ | 16/16 | 5484 B |
| js-10 · Unidade 10 — Destructuring | 16 | ✓ | ✓ | 3 | ✓ | 16/16 | 6165 B |
| js-11 · Unidade 11 — Spread e rest | 16 | ✓ | ✓ | 3 | ✓ | 16/16 | 6117 B |
| js-12 · Unidade 12 — Tratamento de erros | 16 | ✓ | ✓ | 3 | ✓ | 16/16 | 6850 B |
| js-13 · Unidade 13 — Classes e protótipos | 16 | ✓ | ✓ | 3 | — | 16/16 | 7386 B |
| js-14 · Unidade 14 — `this` | 16 | ✓ | ✓ | 3 | — | 16/16 | 6884 B |
| js-15 · Unidade 15 — Iterables e generators | 16 | ✓ | ✓ | 3 | — | 16/16 | 6094 B |
| js-16 · Unidade 16 — Regular expressions | 16 | ✓ | ✓ | 3 | — | 16/16 | 6045 B |
| js-17 · Unidade 17 — Módulos ES | 16 | ✓ | ✓ | 3 | — | 16/16 | 8624 B |
| js-18 · Unidade 18 — Callbacks | 16 | ✓ | ✓ | 3 | — | 16/16 | 7693 B |
| js-19 · Unidade 19 — Promises | 16 | ✓ | ✓ | 3 | — | 16/16 | 6736 B |
| js-20 · Unidade 20 — async/await | 16 | ✓ | ✓ | 3 | — | 16/16 | 6816 B |
| js-21 · Unidade 21 — Promise.all, allSettled, race e any | 16 | ✓ | ✓ | 3 | — | 16/16 | 7362 B |
| js-22 · Unidade 22 — Erros assíncronos | 16 | ✓ | ✓ | 3 | — | 16/16 | 8739 B |
| js-23 · Unidade 23 — Event loop em nível de linguagem | 16 | ✓ | ✓ | 3 | — | 16/16 | 8295 B |
| js-24 · Unidade 24 — JSON | 16 | ✓ | ✓ | 3 | — | 16/16 | 7592 B |
| js-25 · Unidade 25 — Imutabilidade | 16 | ✓ | ✓ | 3 | — | 16/16 | 7703 B |
| js-26 · Unidade 26 — Legibilidade, coesão e funções pequenas | 16 | ✓ | ✓ | 3 | — | 16/16 | 9572 B |
| js-27 · Unidade 27 — Big O básico | 16 | ✓ | ✓ | 3 | — | 16/16 | 9644 B |
| java-01 · Unidade 1 — Tipos, controle de fluxo e métodos em Java | 10 | ✓ | ✓ | 3 | — | 0/10 | 3438 B |
| java-02 · Unidade 2 — Classes, records, enums e interfaces | 10 | ✓ | ✓ | 3 | — | 0/10 | 3227 B |
| java-03 · Unidade 3 — Coleções e Streams | 10 | ✓ | ✓ | 3 | — | 0/10 | 2802 B |
| sql-01 · Modelo relacional, tabelas e constraints | 4 | ✓ | ✓ | 3 | ✓ | 4/4 | 3064 B |
| sql-02 · CRUD, filtros e ordenação | 5 | ✓ | ✓ | 3 | ✓ | 5/5 | 2269 B |
| sql-03 · Joins, agregações, CTEs e views | 4 | ✓ | ✓ | 3 | ✓ | 4/4 | 2428 B |
| sql-04 · Transações, ACID e isolamento | 3 | ✓ | ✓ | 3 | ✓ | 3/3 | 2400 B |
| sql-05 · Concorrência, locks e deadlocks | 1 | ✓ | ✓ | 3 | ✓ | 1/1 | 2296 B |
| sql-06 · Índices, EXPLAIN e performance | 3 | ✓ | ✓ | 3 | ✓ | 3/3 | 2111 B |
| sql-07 · Migrations, seed e paginação | 4 | ✓ | ✓ | 3 | ✓ | 4/4 | 2034 B |
| sql-08 · Segurança, N+1 e operação básica | 4 | ✓ | ✓ | 3 | ✓ | 4/4 | 2568 B |
| ts-01 · Unidade 1 — Anotações, inferência, tipos primitivos, arrays e tuplas | 16 | ✓ | ✓ | 3 | — | 16/16 | 5203 B |
| ts-02 · Unidade 2 — Interfaces, propriedades opcionais, readonly, unions, intersections e tipos literais | 16 | ✓ | ✓ | 3 | — | 16/16 | 6356 B |
| ts-03 · Unidade 3 — Narrowing, type guards e discriminated unions | 16 | ✓ | ✓ | 3 | — | 16/16 | 7069 B |
| ts-04 · Unidade 4 — Tipos de função, generics, constraints e overloads | 16 | ✓ | ✓ | 3 | — | 16/16 | 5876 B |
| ts-05 · Unidade 5 — Tipos utilitários avançados, keyof, typeof e tipos condicionais | 16 | ✓ | ✓ | 3 | — | 16/16 | 7406 B |
| ts-06 · Unidade 6 — Classes abstratas, interfaces e composição | 16 | ✓ | ✓ | 3 | — | 16/16 | 7294 B |
| ts-07 · Unidade 7 — Módulos com tipos, declarações ambientes, `unknown`, `never` e `any` | 16 | ✓ | ✓ | 3 | — | 16/16 | 8006 B |
| ts-08 · Unidade 8 — tsconfig, strict mode, erros tipados e validação em runtime | 16 | ✓ | ✓ | 3 | — | 16/16 | 8390 B |
| ts-09 · TicketAtlas · primeira API em TypeScript | 6 | ✓ | ✓ | 3 | ✓ | 6/6 | 5354 B |
| node-01 · Unidade 1 — Runtime do Node, event loop, blocking vs non-blocking | 16 | ✓ | ✓ | 3 | — | 16/16 | 6770 B |
| node-02 · Unidade 2 — Módulos (ESM/CJS), process, sinais de OS e variáveis de ambiente | 16 | ✓ | ✓ | 3 | — | 16/16 | 7589 B |
| node-03 · Unidade 3 — node:fs, node:path e segurança de caminhos | 16 | ✓ | ✓ | 3 | — | 16/16 | 6464 B |
| node-04 · Unidade 4 — Buffer, streams, pipeline e backpressure | 16 | ✓ | ✓ | 3 | — | 16/16 | 7077 B |
| node-05 · Unidade 5 — EventEmitter e Timers | 16 | ✓ | ✓ | 3 | — | 16/16 | 9311 B |
| node-06 · Unidade 6 — `node:http` nativo, `node:url` e `node:crypto` | 16 | ✓ | ✓ | 3 | — | 16/16 | 9034 B |
| node-07 · Unidade 7 — Processos, worker threads, graceful shutdown e logs | 16 | ✓ | ✓ | 3 | — | 16/16 | 6884 B |
| dsa-01 · DSA — Sessão 01 — Big O e arrays | 8 | ✓ | ✓ | 3 | — | 0/8 | 4314 B |

## Projetos

| Projeto | Na trilha | UML | Passo a passo |
|---|---|---|---|
| 01-order-workbench-cli | ✓ | ✓ | ✓ |
| 02-ledgerflow | arquivo | ✓ | ✓ |
| 03-java-management-cli | arquivo | ✓ | ✓ |
| 04-postgres-marketplace-lab | ✓ | ✓ | ✓ |
| 05-commercial-api | arquivo | ✓ | ✓ |
| 06-booking-saas | ✓ | ✓ | ✓ |
| 07-nest-integration | ✓ | ✓ | ✓ |
| 08-event-driven-orders | ✓ | ✓ | ✓ |
| 09-realtime-logistics | ✓ | ✓ | ✓ |
| 10-production-capstone | ✓ | ✓ | ✓ |
| 11-ticketatlas | ✓ | ✓ | ✓ |
| 12-app-treino | ✓ | ✓ | ✓ |

Projetos visíveis no painel: 9.

