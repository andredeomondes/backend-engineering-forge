# Inbox, falha parcial e tracing distribuído

> **Pergunta central:** quando uma operação passa por três serviços e falha no meio, como evito estado pela metade e como descubro onde falhou?

## Ideia central

Num sistema distribuído, **falha parcial** é a regra: o serviço A gravou, o B caiu, o C nem soube. Três ferramentas resolvem a maior parte. O **inbox** é o espelho do outbox no consumidor: grava a mensagem recebida numa tabela antes de processar, o que dá idempotência e permite reprocessar. A **compensação** (*saga*) desfaz passos já feitos quando um passo seguinte falha. O **tracing distribuído** (OpenTelemetry) carrega um `traceId` por todos os serviços, para ver o caminho inteiro de uma requisição e onde ela parou.

## Modelo mental

```mermaid
erDiagram
  INBOX {
    uuid message_id PK
    text source
    jsonb payload
    text status "received | processed | failed"
    int attempts
    text last_error
    timestamptz received_at
  }
```

```mermaid
sequenceDiagram
  participant API as tickets-api
  participant K as Kafka
  participant S as summary-worker
  participant LLM as Provedor de IA
  Note over API,LLM: traceId = 4bf9... propagado em todos os saltos
  API->>K: ticket.created (traceparent no cabeçalho)
  K->>S: mensagem
  S->>S: INSERT inbox (received)
  S->>LLM: gerar resumo
  LLM--xS: timeout
  S->>S: UPDATE inbox (failed, attempts = 1)
  Note over S: retry depois · o trace mostra o salto que demorou
```

## Na prática

```ts
// Inbox: grava primeiro, processa depois, marca o resultado.
async function receive(message: KafkaMessage) {
  const id = message.headers?.["event-id"]?.toString()!;
  const inserted = await pool.query(
    "INSERT INTO inbox (message_id, source, payload, status) VALUES ($1, 'kafka', $2, 'received') ON CONFLICT DO NOTHING",
    [id, message.value!.toString()]);
  if (inserted.rowCount === 0) return;               // repetida
  try {
    await process(JSON.parse(message.value!.toString()));
    await pool.query("UPDATE inbox SET status = 'processed' WHERE message_id = $1", [id]);
  } catch (error) {
    await pool.query("UPDATE inbox SET status = 'failed', attempts = attempts + 1, last_error = $2 WHERE message_id = $1",
      [id, String(error)]);
  }
}
```

Tracing com OpenTelemetry e Jaeger local:

```sh
docker run -d --name jaeger -p 16686:16686 -p 4318:4318 jaegertracing/all-in-one
npm install @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node @opentelemetry/exporter-trace-otlp-http
node --import ./tracing.mjs src/server.ts        # abra http://localhost:16686
```

1. Cada mensagem leva `event-id` e o contexto do trace (`traceparent`).
2. Inbox no consumidor, outbox no produtor: os dois lados resistem a quedas.
3. Passos que não podem ser desfeitos por rollback (cobrança, e-mail) ganham uma ação de compensação.
4. Logs com `traceId` para ligar log e trace.

> [!DICA]
> Simule a falha de propósito: derrube o provedor de IA e veja no Jaeger o salto vermelho, na inbox a mensagem `failed` e, depois do retry, `processed`.

> [!ATENCAO]
> Não existe transação distribuída barata entre serviços. Desenhe para falha parcial com idempotência, nova tentativa e compensação, em vez de tentar um commit global.

## Erros comuns

- Supor que todos os serviços respondem sempre.
- Mensagens sem id e sem contexto de trace.
- Processar antes de registrar o recebimento.
- Logs sem `traceId`, impossíveis de ligar entre serviços.

## Teste-se

1. Qual a diferença entre inbox e outbox?
2. O que é uma ação de compensação?
3. Como o `traceId` ajuda a achar onde a requisição parou?

## Para registrar no seu resumo

- Falha parcial é normal; desenhe para ela.
- Inbox + outbox + idempotência + compensação.
- OpenTelemetry: um trace atravessa todos os serviços.

## Gabarito

1. O outbox fica no produtor e garante que o evento sai junto com o dado salvo. O inbox fica no consumidor e registra o que chegou antes de processar, dando idempotência e reprocesso.
2. Uma operação que desfaz um passo já concluído quando um passo seguinte falha (estornar a reserva se o pagamento falhar), já que não há rollback entre serviços.
3. Todos os serviços registram spans com o mesmo `traceId`. No Jaeger você vê a cadeia inteira e qual salto falhou ou demorou.
