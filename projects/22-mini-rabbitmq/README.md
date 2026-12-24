---
id: project-22-mini-rabbitmq
title: Guias com RabbitMQ
status: planned
trail: true
estimatedHours: 8
unlockAfter: null
---

# Guias com RabbitMQ

**Na trilha:** Bloco 3 · sem IA, depois da aula `f07-rabbitmq-python`.

## O que você vai construir

A API em TypeScript publica "guia atualizado". Um consumidor em Python indexa o guia, e
outro registra a auditoria. **Única novidade:** mensagem entre linguagens, com
confirmação e fila de falhas.

## Tela opcional

O mini é de backend e não pede tela. Se quiser ver a ideia funcionando, siga este desenho.

![Tela opcional](../../docs/telas/mini-rabbitmq.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  E([Editor]) --> P[Publicar guia]
  P --> I[Indexador Python prepara os trechos]
  P --> A[Auditoria registra quem mudou]
  O([Operador]) --> F[Ver guias que falharam] --> R[Reenviar]
```

### Modelo

```mermaid
classDiagram
  direction LR
  class GuideEvent {
    <<type>>
    +eventId: string
    +type: string
    +guideId: string
    +version: number
    +occurredAt: Date
  }
  class GuidePublisher {
    <<service>>
    +publish(event) void
  }
  class IndexConsumer {
    <<service>>
    +handle(event) void
  }
  class AuditConsumer {
    <<service>>
    +handle(event) void
  }
  class ProcessedEvent {
    +eventId: string
    +consumer: string
  }
  GuidePublisher ..> GuideEvent : publica
  IndexConsumer ..> GuideEvent : consome
  AuditConsumer ..> GuideEvent : consome
  IndexConsumer "1" --> "0..*" ProcessedEvent : evita repetir
  style GuideEvent fill:#fef9c3,stroke:#a16207,color:#422006
  style GuidePublisher fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style IndexConsumer fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style AuditConsumer fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style ProcessedEvent fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Caminho das mensagens

```mermaid
flowchart LR
  API[API TypeScript] --> X{{exchange guides}}
  X -->|guide.*| Q1[[fila indexador]] --> PY[Indexador Python]
  X -->|guide.*| Q2[[fila auditoria]] --> AU[Auditoria]
  PY -. erro temporário .-> W[[espera com prazo]] -. só para o indexador .-> Q1
  PY -. erro permanente .-> D[[falhas do indexador]]
```

A espera devolve a mensagem só para a fila de origem. Se voltasse pela exchange, a
auditoria registraria o mesmo evento outra vez.

### Dados

```mermaid
erDiagram
  GUIDES ||--o{ CHUNKS : gera
  GUIDES {
    text id PK
    int version
  }
  CHUNKS {
    text guide_id FK
    int position
    text content
  }
  PROCESSED_EVENTS {
    text event_id PK
    text consumer PK
  }
```

Neste miniprojeto basta SQLite.

### Estrutura de pastas

```text
22-mini-rabbitmq/
├── compose.yaml              rabbitmq com painel
├── contracts/examples.json   eventos válidos e inválidos, usados pelos dois lados
├── publisher-ts/             contrato e topologia
├── indexer-py/               handler.py e o teste dele
└── tests/publisher.test.ts
```

## Passo a passo

### Passo 1 · Subir e olhar (40 min)

```sh
cd projects/22-mini-rabbitmq
npm install && npm test
cd indexer-py && uv run pytest && cd ..
docker compose up -d --wait
```

Abra o painel, publique uma mensagem à mão e veja em qual fila ela para.

### Passo 2 · Contrato (60 min)

Faça os dois lados aceitarem e recusarem os mesmos exemplos de `contracts/examples.json`.
Depois registre o contrato em `contracts/guide-event.schema.json`.

### Passo 3 · Topologia completa (80 min)

Declare exchange, filas, espera e falhas **antes** de publicar. Uma fila criada sem
destino de falhas não aceita ser redeclarada com ele depois.

### Passo 4 · Publicar com confirmação (60 min)

Só considere publicado depois que o RabbitMQ confirmar.

### Passo 5 · Consumir sem duplicar (120 min)

Comece por `indexer-py/test_handler.py`, que não precisa do RabbitMQ. Grave os trechos e o
`eventId` na mesma transação. Confirme a mensagem só depois disso.

### Passo 6 · Quebrar de propósito (120 min)

Derrube o indexador antes da confirmação, envie um arquivo inválido e repita um evento.

## Pronto quando

- [ ] Derrubar o indexador antes da confirmação não perde nem duplica trechos.
- [ ] Um guia inválido vai para as falhas, e os seguintes continuam.
- [ ] Uma nova tentativa do indexador não chega à auditoria.
- [ ] Um campo removido do contrato quebra um teste nos dois lados.

## Como trabalhar

- Todo o código é seu: neste miniprojeto a IA não escreve código. Ela pode explicar um conceito depois da sua tentativa.
- Tente 25 minutos antes de pedir uma pista. As dicas têm 3 níveis: pergunta, direção e exemplo parecido.
- Passou de 1,5 vez o tempo previsto? Reduza o escopo ao critério principal e feche.
- Só abra o próximo miniprojeto depois de fazer a parte "Leve para o TicketAtlas".

## Dicas

1. O que muda quando quem consome não é Node?
2. Confirmar antes de gravar perde mensagem. Gravar antes de confirmar pode repetir. Qual você prefere tratar?
3. Procure por "dead letter exchange" e "message TTL".

## Leve para o TicketAtlas

- A ingestão de guias do Bloco 3 passa a ser disparada por evento.
- Escreva um ADR curto: por que RabbitMQ aqui e BullMQ nos resumos.

## Pergunta de entrevista

"Por que não usar o BullMQ também nesta parte?"

O código inicial e os testes já estão na pasta, e os testes começam falhando.
Só este roteiro já pode ser estudado e desenhado antes de a unidade chegar.
