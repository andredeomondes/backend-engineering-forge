# Retry e dead-letter queue

> **Pergunta central:** o que faço com uma mensagem que falhou: tento de novo, desisto, ou guardo para alguém olhar?

## Ideia central

Falhas são de dois tipos. **Transitórias**: o serviço de e-mail ficou fora por um minuto; tentar de novo resolve. **Permanentes**: a mensagem está malformada, ou o chamado foi apagado; tentar de novo nunca resolve (é uma *mensagem venenosa*). O padrão é: **retry com backoff exponencial** (esperas de 1 s, 2 s, 4 s…) até um limite e, depois disso, mover para uma **dead-letter queue (DLQ)**, uma fila de mensagens que falharam de vez, para análise e **replay** manual.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> Fila
  Fila --> Processando
  Processando --> Concluida: ok (ack)
  Processando --> Espera: falha transitória
  Espera --> Fila: depois do backoff (1s, 2s, 4s...)
  Processando --> DLQ: falha permanente ou tentativas esgotadas
  DLQ --> Fila: replay após correção
  Concluida --> [*]
```

## Na prática

Com RabbitMQ, a fila principal aponta para uma exchange de *dead-letter*, e as esperas são filas
com prazo (TTL). Quando o prazo vence, o próprio broker devolve a mensagem **só para a fila de
origem**, pela exchange padrão (`""`), em que a routing key é o nome da fila:

```ts
await channel.assertExchange("tickets.dlx", "fanout", { durable: true });
await channel.assertQueue("notificacoes.dlq", { durable: true });
await channel.bindQueue("notificacoes.dlq", "tickets.dlx", "");
await channel.assertQueue("notificacoes", {
  durable: true,
  arguments: { "x-dead-letter-exchange": "tickets.dlx" },
});
const delays = [1000, 2000, 4000, 8000];
for (const ms of delays) {
  await channel.assertQueue(`notificacoes.espera.${ms}`, {
    durable: true,
    arguments: {
      "x-message-ttl": ms,
      "x-dead-letter-exchange": "",                  // exchange padrão
      "x-dead-letter-routing-key": "notificacoes",   // volta só para esta fila
    },
  });
}
```

Classificar o erro e contar tentativas:

```ts
class PermanentError extends Error {}

// channel é um confirm channel: await connection.createConfirmChannel()
await channel.consume("notificacoes", async (message) => {
  if (!message) return;
  const attempt = Number(message.properties.headers?.["x-attempt"] ?? 1);
  try {
    await handle(JSON.parse(message.content.toString()));
    channel.ack(message);
  } catch (error) {
    if (error instanceof PermanentError || attempt > delays.length)
      return channel.nack(message, false, false);                       // → DLQ
    channel.sendToQueue(`notificacoes.espera.${delays[attempt - 1]}`, message.content,
      { persistent: true, headers: { ...message.properties.headers, "x-attempt": attempt + 1 } });
    await channel.waitForConfirms();                 // a cópia está guardada no broker
    channel.ack(message);                            // só então libera a original
  }
});
```

1. Separe erro transitório (rede, 503, timeout) de permanente (validação, 404).
2. Limite de tentativas sempre; backoff exponencial com um pouco de aleatoriedade (*jitter*).
3. A DLQ tem alarme: mensagem parada lá é trabalho que não aconteceu.
4. Replay só depois de corrigir a causa, e com consumidor idempotente.

> [!DICA]
> Guarde junto da mensagem na DLQ o motivo da última falha e o número de tentativas. Sem isso, analisar a DLQ vira adivinhação.

> [!ATENCAO]
> Retry sem limite numa mensagem venenosa trava o consumidor (ou a partição, no Kafka) e atrasa todas as outras mensagens.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f07/f07-retry-dlq/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-retry-dlq
```

## Erros comuns

- Tentar de novo erro de validação.
- Esperar com `setTimeout` e dar ack: se o processo cair, a mensagem some.
- Republicar na exchange principal: as outras filas recebem de novo.
- Backoff fixo e sem limite.
- DLQ sem monitoramento.
- Replay sem idempotência, duplicando efeitos.

## Teste-se

1. Qual a diferença entre falha transitória e permanente?
2. Para que serve o backoff exponencial?
3. O que precisa ser verdade antes de reprocessar a DLQ?

## Para registrar no seu resumo

- Transitória → retry com backoff e limite; permanente → DLQ.
- DLQ com motivo, contagem e alarme.
- Replay depois da correção, com consumidor idempotente.

## Gabarito

1. Transitória passa sozinha (rede, 503, timeout) e vale tentar de novo. Permanente nunca vai dar certo (dado inválido, recurso apagado) e deve ir para a DLQ.
2. Espaçar as tentativas cada vez mais para dar tempo do serviço se recuperar, sem bombardeá-lo.
3. A causa da falha foi corrigida e o consumidor é idempotente, para o reprocesso não duplicar efeitos.
