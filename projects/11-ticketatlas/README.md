---
id: project-11-ticketatlas
title: TicketAtlas — gestão de chamados com agente de suporte
status: available
trail: true
estimatedHours: 130
unlockAfter: null
---

# TicketAtlas

Projeto das **Estações 1 e 2** da trilha AI Engineer ([ADR 0007](../../docs/adr/0007-ai-engineer-ts-python.md)).
Um time precisa abrir, listar e acompanhar chamados, saber por que uma mudança
de status foi recusada e, depois, receber respostas sobre os guias internos
com fonte citada.

Use TypeScript para a API, as regras e a primeira integração com IA. Python
entra quando houver uma tarefa de avaliação, busca ou processamento que
justifique o segundo ambiente.

## Comece aqui · API com testes

Abra **TicketAtlas → Comece aqui · API com testes → Abrir prática em
TypeScript**, ou use **Trilha → LV1 → TypeScript → TicketAtlas**. Para quem
está chegando do JavaScript, a trilha começa com `ts-01`. A [unidade
`ts-09`](../../exercises/02-typescript-core/unit-09-ticketatlas/README.md)
é a primeira fatia do projeto.

O laboratório tem um contrato para `POST /tickets` e `GET /tickets`, código
inicial, armazenamento em memória, um bug reproduzível e testes por missão.
Depois de completar o fluxo, rode localmente:

```sh
node exercises/02-typescript-core/unit-09-ticketatlas/server.ts
```

Use `http://127.0.0.1:4325/tickets` para demonstrar um POST válido, um POST
recusado e o GET seguinte. Para acompanhar a execução no depurador, rode o
mesmo comando com `node --inspect` e coloque um breakpoint na função da rota.
A lista é reiniciada quando o servidor fecha. A persistência em Postgres
entra no próximo marco.

## Estação 1 · O produto (TypeScript)

| Marco | Entrega | Evidência |
|---|---|---|
| 1 · Primeiro fluxo | `ts-09`: abrir e listar em TypeScript com armazenamento em memória | Testes de aceitação e um bug explicado com hipótese, observação e regressão |
| 2 · Persistência e transições | Levar a API para Express e salvar em PostgreSQL | Reexecutar o contrato HTTP e testar uma regra de integridade no banco |
| 3 · Autenticação e autorização | JWT, senha com bcrypt, autorização por recurso, CORS e rate limit | Testes de acesso negado e de limite atingido |
| 4 · Desempenho e consistência | Índices com `EXPLAIN`, transações e investigação de N+1 | Comparação antes e depois e teste de concorrência |
| 5 · Interface | Lista e formulário em React e TypeScript | Estados de erro e carregamento visíveis e um teste de ponta a ponta |
| 6 · IA integrada | Validar o resumo e a prioridade sugerida pelo LLM | Provedor simulado nos testes e abertura de chamado disponível mesmo com falha do provedor |
| 7 · Empacotamento | Docker Compose, logs estruturados e health check | Ambiente limpo sobe tudo com um comando |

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
