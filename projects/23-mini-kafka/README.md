---
id: project-23-mini-kafka
title: Histórico com Kafka
status: planned
trail: true
estimatedHours: 6
unlockAfter: null
---

# Histórico com Kafka

**Na trilha:** opcional no Bloco 4. A plate.ia não usa Kafka.

## O que você vai construir

O agente registra cada passo como evento, e um consumidor calcula custo e qualidade por
dia. Depois você muda a fórmula e recalcula tudo desde o início. **Única novidade:**
reler eventos antigos.

## Tela opcional

O mini é de backend e não pede tela. Se quiser ver a ideia funcionando, siga este desenho.

![Tela opcional](../../docs/telas/mini-kafka.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  A([Agente]) --> E[Registrar passo]
  E --> M[Calcular custo do dia]
  V([Você]) --> F[Mudar a fórmula] --> R[Reler tudo]
```

### Modelo

```mermaid
classDiagram
  direction LR
  class AgentEvent {
    <<type>>
    +eventId: string
    +ticketId: string
    +type: string
    +costMicros: number
    +approved: boolean
    +occurredAt: Date
  }
  class DailyMetric {
    +day: string
    +costMicros: number
    +proposals: number
    +approvals: number
  }
  class MetricsConsumer {
    <<service>>
    +apply(event) void
  }
  MetricsConsumer ..> AgentEvent : lê
  MetricsConsumer "1" --> "0..*" DailyMetric : atualiza
  style AgentEvent fill:#fef9c3,stroke:#a16207,color:#422006
  style DailyMetric fill:#bbf7d0,stroke:#15803d,color:#052e16
  style MetricsConsumer fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Ler de novo

```mermaid
sequenceDiagram
  participant K as Kafka
  participant A as Grupo metricas-v1
  participant B as Grupo metricas-v2
  K->>A: eventos 1 a 100
  Note over A: total calculado
  K->>B: eventos 1 a 100, desde o início
  Note over B: mesma fórmula, mesmo total
```

Numa fila comum, a mensagem some depois de confirmada. No Kafka ela fica pelo prazo
configurado, e cada grupo guarda a própria posição.

### Seja honesto na entrevista

No volume do TicketAtlas, uma tabela de eventos no banco resolveria. O Kafka está aqui
para você aprender releitura, ordem por chave e grupos.

### Estrutura de pastas

```text
23-mini-kafka/
├── compose.yaml            kafka em modo KRaft
├── src/seed.ts             gera eventos com semente fixa
├── src/apply-event.ts      regra pura
├── src/consumer.ts         recebe o nome do grupo
└── tests/                  a regra e a semente, sem Kafka
```

## Passo a passo

### Passo 1 · Subir e criar o tópico (40 min)

```sh
cd projects/23-mini-kafka
npm install && npm test
docker compose up -d
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh --create --topic agent-events --partitions 3 --bootstrap-server localhost:9092
```

Antes de escolher a biblioteca Node, confira na documentação qual está mantida.

### Passo 2 · Regra pura (60 min)

Faça passar `tests/apply-event.test.ts`: soma por dia, repetido que não conta e semente fixa.

### Passo 3 · Produzir e consumir (110 min)

Use o id do chamado como chave. Salve o total e o `eventId` juntos.

### Passo 4 · Reler (90 min)

Suba um grupo com nome novo, lendo desde o início, e compare os totais.

### Passo 5 · ADR (60 min)

Uma página: quando BullMQ, quando RabbitMQ, quando Kafka e quando só o banco.

## Pronto quando

- [ ] Um grupo novo relê tudo e chega ao mesmo total.
- [ ] Um evento repetido não altera a soma.
- [ ] Os eventos de um mesmo chamado chegam em ordem.
- [ ] O ADR diz por que o Kafka **não** entrou no TicketAtlas em produção, ou por que entrou.

## Como trabalhar

- Todo o código é seu: neste miniprojeto a IA não escreve código. Ela pode explicar um conceito depois da sua tentativa.
- Tente 25 minutos antes de pedir uma pista. As dicas têm 3 níveis: pergunta, direção e exemplo parecido.
- Passou de 1,5 vez o tempo previsto? Reduza o escopo ao critério principal e feche.
- Só abra o próximo miniprojeto depois de fazer a parte "Leve para o TicketAtlas".

## Dicas

1. A posição de leitura pertence ao grupo ou ao tópico?
2. Um grupo que já leu não volta ao início só por reiniciar.
3. Compare os totais em um teste, não no olho.

## Leve para o TicketAtlas

- Só o ADR é obrigatório. O código fica no miniprojeto.

## Pergunta de entrevista

"O que você perde e o que ganha trocando uma fila por um log?"

O código inicial e os testes já estão na pasta, e os testes começam falhando.
Só este roteiro já pode ser estudado e desenhado antes de a unidade chegar.
