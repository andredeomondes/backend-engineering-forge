# Filas no RabbitMQ: produtor e consumidor

> **Pergunta central:** como um serviço manda trabalho para outro sem esperar resposta e sem perder a mensagem se o outro estiver fora do ar?

## Ideia central

O **RabbitMQ** é um *message broker*. O **produtor** publica uma mensagem numa **exchange**; a exchange roteia para uma ou mais **filas** conforme as **bindings**; o **consumidor** lê da fila e confirma (**ack**) quando terminou. Sem ack, a mensagem volta para a fila e outro consumidor pode pegá-la. Mensagens e filas **duráveis** sobrevivem a um reinício do broker. É o modelo ideal para **tarefas**: cada mensagem é processada por um consumidor.

## Modelo mental

```mermaid
flowchart LR
  P[API · produtor] -->|publish routing key ticket.created| X{{exchange: tickets · topic}}
  X -->|binding ticket.*| Q1[(fila: notificacoes)]
  X -->|binding ticket.created| Q2[(fila: resumos-ia)]
  Q1 --> C1[Consumidor de e-mail]
  Q2 --> C2[Consumidor de resumo]
  C1 -. ack .-> Q1
  C2 -. ack .-> Q2
```

```mermaid
classDiagram
  direction LR
  class Exchange {
    +name: string
    +type: string
  }
  class Queue {
    +name: string
    +durable: boolean
  }
  class Binding {
    +routingKey: string
  }
  class Message {
    +routingKey: string
    +body: string
    +persistent: boolean
  }
  class Consumer {
    <<service>>
    +prefetch: number
    +handle(message) void
  }
  Exchange "1" --> "0..*" Binding
  Binding "0..*" --> "1" Queue
  Queue "1" *-- "0..*" Message
  Consumer "1..*" --> "1" Queue : consome
  style Exchange fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Queue fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Binding fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Message fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Consumer fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

## Na prática

```sh
docker run -d --name rabbit -p 5672:5672 -p 15672:15672 rabbitmq:4-management
npm install amqplib
# painel em http://localhost:15672 (guest / guest)
```

```ts
// topologia: rode na subida dos dois lados, antes de publicar
async function setup(channel: Channel) {
  await channel.assertExchange("tickets", "topic", { durable: true });
  await channel.assertExchange("tickets.dlx", "fanout", { durable: true });
  await channel.assertQueue("notificacoes.dlq", { durable: true });
  await channel.bindQueue("notificacoes.dlq", "tickets.dlx", "");
  await channel.assertQueue("notificacoes", {
    durable: true, arguments: { "x-dead-letter-exchange": "tickets.dlx" } });
  await channel.bindQueue("notificacoes", "tickets", "ticket.*");
}

// produtor: confirm channel, para saber que o broker guardou
const connection = await amqp.connect("amqp://localhost");
const channel = await connection.createConfirmChannel();
await setup(channel);
channel.publish("tickets", "ticket.created", Buffer.from(JSON.stringify({ eventId, ticketId: 7 })), { persistent: true });
await channel.waitForConfirms();

// consumidor
await channel.prefetch(10);                       // no máximo 10 sem ack por vez
await channel.consume("notificacoes", async (message) => {
  if (!message) return;
  try {
    await sendEmail(JSON.parse(message.content.toString()));
    channel.ack(message);
  } catch {
    channel.nack(message, false, false);          // não recoloca: vai para notificacoes.dlq
  }
});
```

1. Exchange, filas e mensagens duráveis para não perder nada num reinício. Sem fila ligada à exchange, a mensagem publicada é descartada.
   Declare a fila de falhas **desde o início**: uma fila existente não aceita ser redeclarada com argumentos diferentes (erro 406).
2. Ack só depois de terminar o trabalho.
3. `prefetch` limita quanto cada consumidor pega de uma vez.
4. Abra o painel e veja as mensagens prontas e as sem ack.

> [!DICA]
> RabbitMQ é para **tarefas** (alguém precisa fazer isso uma vez). Kafka (lição adiante) é para **eventos** que vários sistemas leem e podem reler.

> [!ATENCAO]
> Ack antes de processar perde a mensagem se o consumidor cair no meio. Ack nunca enviado faz a mensagem voltar para sempre.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f07/f07-rabbitmq-filas/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-rabbitmq-filas
```

## Erros comuns

- Fila não durável ou mensagem não persistente.
- Ack automático (`noAck: true`) em trabalho importante.
- Sem `prefetch`: um consumidor pega tudo e os outros ficam parados.
- Mensagem com o objeto inteiro em vez do id.

## Teste-se

1. Qual o papel da exchange e da binding?
2. O que acontece com uma mensagem sem ack quando o consumidor cai?
3. Quando usar RabbitMQ e quando Kafka?

## Para registrar no seu resumo

- Produtor → exchange → binding → fila → consumidor → ack.
- Durável + persistente + ack depois do trabalho.
- `prefetch` para dividir a carga.

## Gabarito

1. A exchange recebe as mensagens do produtor e decide para onde vão; a binding é a regra (por routing key) que liga a exchange a cada fila.
2. Ela volta a ficar disponível na fila e é entregue a outro consumidor, por isso o consumidor precisa aguentar repetição.
3. RabbitMQ para tarefas que alguém precisa fazer uma vez. Kafka para eventos que vários sistemas leem, guardados e relidos quando preciso.
