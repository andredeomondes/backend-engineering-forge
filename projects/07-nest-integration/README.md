---
id: project-07-nest-integration
title: Integrações Comerciais com NestJS
status: planned
trail: true
estimatedHours: 100
unlockAfter: null
---

# Integrações Comerciais com NestJS

**Na trilha:** Opcional. As ideias principais estão nos miniprojetos 2, 3 e 4 (Balcão Nest, Limitador Redis e Fila de resumos).

## Negócio e problema

Uma operação comercial precisa sincronizar alterações de catálogo com fornecedores externos.

## Stack

NestJS com Fastify, TypeScript, ORM, PostgreSQL, Redis e Jest/Vitest para praticar integração com sistemas externos.

## Requisitos

- Funcionais — Receber eventos de fornecedor, registrar jobs, reprocessar falhas e expor histórico autenticado.
- Não funcionais — Timeouts explícitos, consumo limitado de recursos e correlação por integração.
- História e tarefa técnica — Como operador, quero reprocessar uma integração; implemente os estados do job e audite a ação.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  F([Fornecedor]) --> W[Enviar webhook de alteração de catálogo]
  W --> J[Job registrado]
  J --> S[Worker sincroniza com a API externa]
  S -- falha --> RT[Retry com backoff]
  RT -- esgotou --> DLQ[Job falho]
  O([Operador]) --> H[Ver histórico autenticado]
  O --> RP[Reprocessar job falho]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Supplier {
    +id: string
    +name: string
    +webhookSecret: string
  }
  class WebhookEvent {
    +id: string
    +externalId: string
    +type: string
    +payload: json
    +receivedAt: Date
  }
  class SyncJob {
    +id: string
    +status: JobStatus
    +attempts: int
    +nextRunAt: Date
    +lastError: string
    +markRunning() void
    +fail(error) void
    +succeed() void
  }
  class JobStatus {
    <<enumeration>>
    pending
    running
    succeeded
    failed
    dead
  }
  class AuditEntry {
    +actor: string
    +action: string
    +at: Date
  }
  Supplier "1" --> "0..*" WebhookEvent : envia
  WebhookEvent "1" --> "1" SyncJob : gera
  SyncJob --> JobStatus
  SyncJob "1" *-- "0..*" AuditEntry : auditoria
  style Supplier fill:#bbf7d0,stroke:#15803d,color:#052e16
  style WebhookEvent fill:#bbf7d0,stroke:#15803d,color:#052e16
  style SyncJob fill:#bbf7d0,stroke:#15803d,color:#052e16
  style JobStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style AuditEntry fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Estados do job

```mermaid
stateDiagram-v2
  [*] --> pending: webhook aceito
  pending --> running: worker pega
  running --> succeeded
  running --> failed: erro ou timeout
  failed --> pending: retry (backoff)
  failed --> dead: tentativas esgotadas
  dead --> pending: operador reprocessa
  succeeded --> [*]
```

### Arquitetura e módulos Nest

```mermaid
flowchart LR
  F[Fornecedor] -->|POST /webhooks + assinatura HMAC| WH[WebhooksModule]
  WH --> PG[(PostgreSQL)]
  WH --> Q[(fila BullMQ no Redis)]
  Q --> WK[SyncWorker]
  WK -->|timeout + retry| EXT[API externa]
  WK --> PG
  OP[Operador] -->|JWT| JOBS[JobsModule · histórico e reprocesso]
  JOBS --> PG
  RL[(Redis · rate limit e cache)] -.-> WH
```

### Banco de dados (ER)

```mermaid
erDiagram
  SUPPLIERS ||--o{ WEBHOOK_EVENTS : envia
  WEBHOOK_EVENTS ||--|| SYNC_JOBS : gera
  SYNC_JOBS ||--o{ AUDIT_ENTRIES : auditoria
  SUPPLIERS {
    text id PK
    text name
    text webhook_secret
  }
  WEBHOOK_EVENTS {
    text id PK
    text supplier_id FK
    text external_id "único por fornecedor"
    text type
    jsonb payload
    timestamptz received_at
  }
  SYNC_JOBS {
    text id PK
    text event_id FK
    text status "pending | running | succeeded | failed | dead"
    int attempts
    timestamptz next_run_at
    text last_error
  }
  AUDIT_ENTRIES {
    bigint id PK
    text job_id FK
    text actor
    text action
    timestamptz at
  }
```

### Estrutura de pastas (NestJS + Fastify)

```text
nest-integration/
└── src/
    ├── webhooks/   controller (valida assinatura), service, dto
    ├── jobs/       entidade SyncJob, máquina de estados, controller do operador
    ├── worker/     processador da fila, cliente HTTP com timeout
    ├── auth/       guard JWT e papéis
    ├── common/     filtro de erros, interceptor de correlation id, config
    └── main.ts     NestFactory com FastifyAdapter
test/               e2e com banco e Redis reais (Testcontainers)
```

## Passo a passo

### Passo 1 · Criar o projeto com Fastify

```sh
npm install -g @nestjs/cli
nest new nest-integration --package-manager npm
cd nest-integration
npm install @nestjs/platform-fastify @nestjs/bullmq bullmq ioredis zod
npm uninstall @nestjs/platform-express
nest g module webhooks && nest g controller webhooks && nest g service webhooks
nest g module jobs && nest g service jobs
```

Em `main.ts`, troque para `NestFactory.create(AppModule, new FastifyAdapter())`.

### Passo 2 · Marcos

| Marco | Faça | Pronto quando |
|---|---|---|
| Webhook e contrato | assinatura HMAC, `UNIQUE (supplier_id, external_id)`; evento e job gravados na mesma transação | o mesmo webhook duas vezes gera um job só; o mesmo id de outro fornecedor é aceito |
| Job e retry | BullMQ, backoff exponencial, estado `dead`; uma varredura enfileira jobs `pending` que não chegaram ao Redis | parar o Redis depois do commit não perde o job; teste com API externa fora do ar chega a `dead` |
| Reprocesso e auditoria | endpoint do operador com JWT | auditoria registra quem reprocessou |
| Cache e rate limit | Redis | limite atingido devolve 429 |
| Contrato | teste com o fornecedor simulado | uma mudança de schema quebra o teste |

## Marcos

Webhook/contrato → job e retry → cache/rate limit → contrato do fornecedor.

Entregue cada marco em um PR com um caso de aceitação executável. Demonstre a
mudança e registre uma decisão antes de iniciar o próximo marco.

## Desafio e casos de erro

- Desafio individual — Troque o adaptador HTTP e meça o impacto num cenário representativo.
- Casos a verificar — Evento duplicado, resposta externa inválida, 429 e timeout.

## Testes, segurança e ambiente local

- Testes — Testes unitários de transição, integração com PostgreSQL/Redis e contrato com provedor simulado.
- Segurança — Validar assinatura e janela temporal, limitar entrada e manter segredos fora dos logs.
- Execução local — Compose para API, worker, banco, Redis e fornecedor simulado.

## Aceitação e conclusão

- [ ] Duplicata preserva o efeito único; reprocessamento é auditável; teste de contrato detecta quebra de schema.
- [ ] Um ambiente limpo reproduz a execução e os testes documentados.
- [ ] Os casos de erro têm evidência e o estudante defendeu uma decisão sem IA.
- [ ] Artefatos de portfólio foram revisados e a rubrica preenchida.

Use a [rubrica do Forge](../README.md#rubrica-por-projeto) com os requisitos e
critérios acima.

## Entrevista, extensão e portfólio

- Entrevista — Onde ficam a injeção de dependência, a validação e a transação no NestJS?
- Extensão opcional — Compare event loop lag antes/depois de isolar trabalho de CPU.
- Portfólio — README em inglês, ADR do adaptador HTTP e relatório de falhas/retries.

Brief de catálogo. Código inicial, exercícios e testes serão materializados
perto da prática.
