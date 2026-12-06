---
id: project-11-ticketatlas
title: TicketAtlas — gestão de chamados com agente de suporte
status: planned
trail: true
estimatedHours: 130
unlockAfter: null
---

# TicketAtlas

Projeto das **Estações 1 e 2** da trilha AI Engineer ([ADR 0007](../../docs/adr/0007-ai-engineer-ts-python.md)).
Um time precisa abrir, listar e acompanhar chamados, saber por que uma mudança
de status foi recusada e, depois, receber respostas sobre os guias internos
com fonte citada.

Regra de linguagem: **TS no produto** (API, regras, React) e **Python no
cérebro de IA** (agente, RAG, evals). O código vive num repositório público
próprio (`ticketatlas`), criado no início da Estação 1; este README é o brief.

## Estação 1 · O produto (TypeScript)

| Marco | Entrega | Evidência |
|---|---|---|
| 1 · Checkpoint CRUD | Express, abertura, listagem e mudança de status com PostgreSQL, migrations e Drizzle | Entrada inválida e transição recusada testadas contra Postgres real |
| 2 · Autenticação e autorização | JWT, senha com bcrypt, autorização por recurso, CORS, rate limit com Redis | Testes de acesso negado e de limite atingido (OWASP Top 10) |
| 3 · Desempenho e consistência | Índices com `EXPLAIN`, transações, N+1 eliminado, cache em Redis | Antes/depois do `EXPLAIN` e teste de concorrência |
| 4 · Interface | React + TS + Vite + Tailwind: lista, formulário e chat com streaming | Estados de erro e carregamento visíveis; 1 teste de ponta a ponta com Playwright |
| 5 · IA integrada | Chamada ao LLM para resumo e prioridade, com saída validada por Zod | Provedor simulado nos testes; falha do provedor nunca derruba a abertura do chamado |
| 6 · Empacotamento | Docker Compose, logs estruturados (pino), health check | Ambiente limpo sobe tudo com um comando |

## Estação 2 · O cérebro de IA (Python)

| Marco | Entrega | Evidência |
|---|---|---|
| 1 · Ingestão | Parsing de PDF/Markdown, OCR, chunking, pipeline idempotente | Reprocessar o mesmo documento não duplica trechos |
| 2 · RAG | Embeddings, pgvector, busca híbrida, citação de fonte, "não tenho evidência" | Pergunta coberta, não coberta e de guia sem permissão |
| 3 · Agente | ReAct feito à mão, depois LangGraph, com tools e limite de passos | Trace de uma execução e teste do limite |
| 4 · Guardrails | Entrada e saída: prompt injection direta e escondida em documento, PII | Casos adversariais nos evals |
| 5 · Medição | Langfuse, OpenTelemetry atravessando TS → Python, evals com pytest e DeepEval no CI | PR que piora a qualidade falha no CI |
| 6 · Produção | Contrato TS↔Python, deploy na AWS (ECS, RDS, S3), alarme de gasto | Dois serviços no ar; respostas com fonte e medidas |

Cada estação abre com um doc curto de produto: problema, métrica de sucesso,
custo e "quando não usar LLM".

## Extensões opcionais

- **NestJS:** evolução de um módulo e comparação com Express (entra na Estação 3).
- **MuleSoft e Salesforce:** enviar um chamado como Case, com reenvio idempotente
  e substituto local da API externa nos testes.
