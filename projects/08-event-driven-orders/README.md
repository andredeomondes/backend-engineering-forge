---
id: project-08-event-driven-orders
title: Plataforma de Pedidos Orientada a Eventos
status: planned
trail: true
estimatedHours: 85
unlockAfter: null
---

# Plataforma de Pedidos Orientada a Eventos

**Na trilha:** Opcional. Serviu de base para o [Histórico com Kafka](../23-mini-kafka/README.md) (unidade 4.7).

## Negócio e problema

Um comércio quer processar pagamentos simulados e notificações com tolerância a quedas.

## Stack

NestJS e Node.js em TypeScript, PostgreSQL, Kafka (kafkajs) e Redis onde a medição justificar cache; RabbitMQ em comparação para tarefas.

## Requisitos

- Funcionais — Emitir pedido, registrar pagamento simulado, atualizar estado e notificar.
- Não funcionais — Ordenação por pedido, recuperação de falha e latência observada.
- História e tarefa técnica — Como operador, quero recuperar pedidos após queda; registre eventos e implemente consumidor idempotente.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  C([Cliente]) --> E[Emitir pedido]
  E --> PG[Pagamento simulado processa]
  PG --> N[Notificação enviada]
  O([Operador]) --> R[Recuperar pedidos após queda]
  O --> RP[Reprocessar mensagens da DLQ]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Order {
    -id: string
    -status: OrderStatus
    -totalCents: number
    +pay() DomainEvent
    +fail(reason) DomainEvent
  }
  class OrderStatus {
    <<enumeration>>
    created
    paid
    payment_failed
    notified
  }
  class DomainEvent {
    <<abstract>>
    +eventId: string
    +orderId: string
    +occurredAt: Date
  }
  class OrderCreated
  class PaymentApproved
  class PaymentFailed
  class OutboxMessage {
    +id: string
    +topic: string
    +key: string
    +payload: string
    +publishedAt: Date
  }
  class ProcessedEvent {
    +eventId: string
    +consumer: string
  }
  DomainEvent <|-- OrderCreated
  DomainEvent <|-- PaymentApproved
  DomainEvent <|-- PaymentFailed
  Order --> OrderStatus
  Order ..> DomainEvent : emite
  DomainEvent ..> OutboxMessage : gravado na mesma transação
  ProcessedEvent ..> DomainEvent : dedup do consumidor
  style Order fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OrderStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style DomainEvent fill:#e5e7eb,stroke:#4b5563,color:#111827
  style OrderCreated fill:#bbf7d0,stroke:#15803d,color:#052e16
  style PaymentApproved fill:#bbf7d0,stroke:#15803d,color:#052e16
  style PaymentFailed fill:#bbf7d0,stroke:#15803d,color:#052e16
  style OutboxMessage fill:#bbf7d0,stroke:#15803d,color:#052e16
  style ProcessedEvent fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Outbox e consumidor idempotente

```mermaid
sequenceDiagram
  autonumber
  participant API as orders-api
  participant DB as PostgreSQL
  participant R as Relay da outbox
  participant K as Kafka (chave = orderId)
  participant P as payment-consumer
  API->>DB: BEGIN, INSERT order, INSERT outbox(OrderCreated), COMMIT
  R->>DB: lê outbox não publicada
  R->>K: publica OrderCreated
  R->>DB: marca publishedAt
  K->>P: OrderCreated
  P->>DB: já processei eventId? (processed_events)
  alt novo
    P->>DB: BEGIN, aplica pagamento, INSERT processed_events, outbox(PaymentApproved), COMMIT
  else repetido
    P-->>K: ack sem efeito
  end
```

### Banco de dados (ER)

```mermaid
erDiagram
  ORDERS ||--o{ OUTBOX : eventos
  ORDERS {
    uuid id PK
    text status "created | paid | payment_failed | notified"
    bigint total_cents
    timestamptz created_at
  }
  OUTBOX {
    uuid id PK
    uuid order_id FK
    text topic
    text key "orderId: ordena por pedido"
    jsonb payload
    timestamptz published_at "null = pendente"
  }
  PROCESSED_EVENTS {
    uuid event_id PK
    text consumer PK
    timestamptz processed_at
  }
```

### Estrutura de pastas (monorepo Node/NestJS)

```text
event-driven-orders/
├── apps/orders-api/        NestJS: pedidos, outbox e relay
├── apps/payment-consumer/  consome OrderCreated, publica PaymentApproved/Failed
├── apps/notifier/          consome eventos finais e notifica
├── packages/events/        schemas Zod dos eventos, versionados (v1, v2)
├── compose.yaml            postgres, kafka (KRaft), redis, rabbitmq
└── docs/adr/               limites, ordenação, retry e DLQ
```

## Passo a passo

### Passo 1 · Monorepo e infra local

```sh
mkdir event-driven-orders && cd event-driven-orders && git init
npm init -y && npm pkg set private=true workspaces[0]="apps/*" workspaces[1]="packages/*"
npx @nestjs/cli new apps/orders-api --package-manager npm --skip-git
npm install kafkajs pg zod --workspace apps/orders-api
```

```yaml
# compose.yaml (trecho)
services:
  db: { image: postgres:17, environment: { POSTGRES_PASSWORD: dev }, ports: ["5432:5432"] }
  kafka:
    image: apache/kafka:3.8.0
    ports: ["9092:9092"]
```

```sh
docker compose up -d
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh --create --topic orders --partitions 3 --bootstrap-server localhost:9092
```

### Passo 2 · Marcos

| Marco | Faça | Pronto quando |
|---|---|---|
| Outbox | pedido e evento na mesma transação; relay publica | derrubar o Kafka não perde evento |
| Consumidores | pagamento e notificação idempotentes | o mesmo evento duas vezes gera um efeito só |
| Retry e DLQ | tentativas com backoff; DLQ e replay | mensagem venenosa vai para a DLQ e o resto segue |
| Ordenação | chave de partição = `orderId` | eventos de um pedido chegam em ordem |
| ADR | quando Kafka e quando RabbitMQ | decisão defendida com medição |

## Marcos

Outbox → consumidores → retry/DLQ e replay → ADR sobre limites.

Entregue cada marco em um PR com um caso de aceitação executável. Demonstre a
mudança e registre uma decisão antes de iniciar o próximo marco.

## Desafio e casos de erro

- Desafio individual — Compare fila RabbitMQ com log Kafka usando o mesmo cenário.
- Casos a verificar — Queda antes do commit de offset, replay e evento atrasado.

## Testes, segurança e ambiente local

- Testes — Testcontainers com broker, teste de redelivery e verificação do estado final.
- Segurança — ACL de tópicos, dados sintéticos e escopo mínimo por consumidor.
- Execução local — Compose com API, broker, banco e consumidores.

## Aceitação e conclusão

- [ ] Replay mantém um único efeito de negócio; queda recupera backlog; DLQ mantém causa e correlação.
- [ ] Um ambiente limpo reproduz a execução e os testes documentados.
- [ ] Os casos de erro têm evidência e o estudante defendeu uma decisão sem IA.
- [ ] Artefatos de portfólio foram revisados e a rubrica preenchida.

Use a [rubrica do Forge](../README.md#rubrica-por-projeto) com os requisitos e
critérios acima.

## Entrevista, extensão e portfólio

- Entrevista — Qual garantia vem da chave de partição e qual vem da transação local?
- Extensão opcional — Compensação de pagamento ou projeção CQRS quando houver necessidade demonstrada.
- Portfólio — ADR, trace assíncrono e relatório de replay.

Brief de catálogo. Código inicial, exercícios e testes serão materializados
perto da prática.
