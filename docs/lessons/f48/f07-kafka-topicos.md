# Kafka: tópicos, partições e consumer groups

> **Pergunta central:** como vários sistemas leem os mesmos eventos, cada um no seu ritmo, sem que um apague a mensagem do outro?

## Ideia central

O Kafka é um **log distribuído**: as mensagens são acrescentadas no fim de um **tópico** e ficam guardadas por um tempo (retenção), mesmo depois de lidas. Cada tópico é dividido em **partições**; dentro de uma partição, a **ordem é garantida**. A **chave** da mensagem decide a partição: mesma chave, mesma partição, mesma ordem. Cada **consumer group** lê o tópico inteiro de forma independente e guarda a própria posição (**offset**). Dentro de um grupo, cada partição é lida por um consumidor só, e é assim que o processamento escala.

## Modelo mental

```mermaid
flowchart LR
  P[Produtor · chave = ticketId] --> T
  subgraph T[tópico ticket-events · 3 partições]
    P0[partição 0: 0 1 2 3]
    P1[partição 1: 0 1 2]
    P2[partição 2: 0 1 2 3 4]
  end
  T --> G1[grupo notificacoes: 3 consumidores, 1 por partição]
  T --> G2[grupo analytics: 1 consumidor lê as 3]
```

```mermaid
classDiagram
  direction LR
  class Topic {
    +name: string
    +partitions: number
    +retentionHours: number
  }
  class Partition {
    +index: number
    +lastOffset: number
  }
  class Record {
    +key: string
    +value: string
    +offset: number
  }
  class ConsumerGroup {
    +groupId: string
    +committedOffsets: Map
  }
  class Consumer {
    <<service>>
    +assigned: Partition[]
  }
  Topic "1" *-- "1..*" Partition
  Partition "1" *-- "0..*" Record : em ordem
  ConsumerGroup "1" *-- "1..*" Consumer
  Consumer "1" --> "1..*" Partition : lê
  style Topic fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Partition fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Record fill:#bbf7d0,stroke:#15803d,color:#052e16
  style ConsumerGroup fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Consumer fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

| | RabbitMQ (fila) | Kafka (log) |
|---|---|---|
| Depois de lida | sai da fila | continua no tópico até a retenção |
| Vários leitores do mesmo evento | uma fila por leitor | um consumer group por leitor |
| Ordem | por fila | por partição (por chave) |
| Reler o passado | não | sim, voltando o offset |
| Bom para | tarefas | eventos, histórico, integração entre sistemas |

## Na prática

```sh
docker run -d --name kafka -p 9092:9092 apache/kafka:3.8.0
docker exec kafka /opt/kafka/bin/kafka-topics.sh --create --topic ticket-events --partitions 3 --bootstrap-server localhost:9092
npm install kafkajs
```

```ts
const kafka = new Kafka({ brokers: ["localhost:9092"] });
const producer = kafka.producer();
await producer.connect();
await producer.send({ topic: "ticket-events", messages: [{ key: String(ticket.id), value: JSON.stringify(event) }] });

const consumer = kafka.consumer({ groupId: "notificacoes" });
await consumer.connect();
// Grupo novo: true lê desde o início; false lê só o que chegar daqui em diante.
await consumer.subscribe({ topic: "ticket-events", fromBeginning: true });
await consumer.run({ eachMessage: async ({ partition, message }) => handle(JSON.parse(message.value!.toString())) });
```

1. Escolha a chave pela ordem que importa: `ticketId` garante a ordem dos eventos de um chamado.
2. Número de partições = paralelismo máximo de um grupo.
3. O offset é confirmado depois do processamento: se cair, relê (por isso o consumidor precisa ser idempotente).

> [!DICA]
> Para reprocessar tudo depois de corrigir um bug, crie um novo consumer group com `fromBeginning: true`, ou volte o offset do grupo (`kafka-consumer-groups.sh --reset-offsets`).

> [!ATENCAO]
> Sem chave, as mensagens se espalham pelas partições e a ordem entre eventos do mesmo chamado se perde.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f48/f07-kafka-topicos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-kafka-topicos
```

## Erros comuns

- Usar Kafka como fila de tarefas simples.
- Sem chave quando a ordem importa.
- Esperar que `fromBeginning` faça um grupo antigo reler: ele continua do offset salvo.
- Mais consumidores que partições (os extras ficam parados).
- Confirmar offset antes de processar.

## Teste-se

1. O que garante a ordem no Kafka?
2. Como dois sistemas leem o mesmo evento sem interferir?
3. Por que o consumidor do Kafka precisa ser idempotente?

## Para registrar no seu resumo

- Log com retenção; tópico → partições → offsets.
- Chave define a partição e a ordem.
- Consumer group = leitor independente; partições = paralelismo.

## Gabarito

1. A ordem existe dentro de cada partição; mensagens com a mesma chave vão para a mesma partição e por isso ficam em ordem.
2. Cada sistema usa um consumer group diferente; cada grupo guarda o próprio offset e lê o tópico inteiro, sem apagar nada para os outros.
3. Porque o offset é confirmado depois do processamento; se o consumidor cair no meio, ele relê mensagens já processadas.
