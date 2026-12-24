# Consumidor idempotente

> **Pergunta central:** se a mesma mensagem chegar duas vezes, como garanto que o efeito acontece uma vez só?

## Ideia central

Em sistemas com fila, a entrega é **pelo menos uma vez**: retries, quedas antes do ack e o relay do outbox podem repetir mensagens. **Idempotência** é a propriedade de que processar a mesma mensagem duas vezes dá o mesmo resultado que uma vez. As duas técnicas mais usadas: (1) registrar o `eventId` numa tabela de **eventos processados**, na mesma transação do efeito; (2) fazer o próprio efeito ser idempotente (`UPDATE ... SET status = 'closed'` em vez de "incrementar contador").

## Modelo mental

```mermaid
erDiagram
  PROCESSED_EVENTS {
    uuid event_id PK
    text consumer PK
    timestamptz processed_at
  }
  NOTIFICATIONS {
    uuid id PK
    uuid event_id UK "uma notificação por evento"
    int ticket_id
    text channel
    timestamptz sent_at
  }
```

```mermaid
sequenceDiagram
  participant B as Broker
  participant C as Consumidor
  participant DB as Postgres
  B->>C: evento e-123
  C->>DB: BEGIN, INSERT processed_events (e-123), efeito, COMMIT
  C-->>B: ack (perdido na rede)
  B->>C: evento e-123 de novo
  C->>DB: INSERT processed_events (e-123)
  DB-->>C: viola a chave primária
  C-->>B: ack sem refazer o efeito
```

## Na prática

```sql
CREATE TABLE processed_events (
  event_id uuid NOT NULL,
  consumer text NOT NULL,
  processed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (event_id, consumer)
);
```

```ts
async function handle(event: DomainEvent) {
  await db.transaction(async (tx) => {
    const inserted = await tx.query(
      "INSERT INTO processed_events (event_id, consumer) VALUES ($1, 'notifications') ON CONFLICT DO NOTHING",
      [event.eventId]);
    if (inserted.rowCount === 0) return;           // já processado: não faz nada
    await tx.query("INSERT INTO notifications (id, event_id, ticket_id, channel) VALUES ($1, $2, $3, 'email')",
      [randomUUID(), event.eventId, event.ticketId]);
  });
}
```

Teste:

```ts
test("o mesmo evento duas vezes gera uma notificação só", async () => {
  await handle(event);
  await handle(event);
  assert.equal(await countNotifications(event.eventId), 1);
});
```

1. A marca de "processado" e o efeito na **mesma transação**.
2. Chave por consumidor: o mesmo evento pode ser processado por consumidores diferentes.
3. Efeitos externos (e-mail, API de terceiros) usam uma **chave de idempotência** do lado deles, quando existir.
4. Teste sempre o caso "chegou duas vezes".

> [!DICA]
> No HTTP vale a mesma ideia: o cabeçalho `Idempotency-Key` em `POST` permite ao cliente repetir a requisição sem criar dois chamados.

> [!ATENCAO]
> Verificar "já processei?" num `SELECT` e só depois fazer o efeito, sem transação ou chave única, falha quando duas cópias chegam ao mesmo tempo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f07/f07-idempotencia-consumidor/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-idempotencia-consumidor
```

## Erros comuns

- Achar que o broker entrega exatamente uma vez.
- Marca de processado fora da transação do efeito.
- Efeitos que somam ("contador + 1") sem proteção.
- Não testar a duplicata.

## Teste-se

1. Por que a entrega é "pelo menos uma vez"?
2. Por que a marca e o efeito precisam estar na mesma transação?
3. Como a chave primária resolve duas cópias simultâneas?

## Para registrar no seu resumo

- Idempotente = repetir não muda o resultado.
- Tabela de eventos processados + efeito na mesma transação.
- Teste de duplicata obrigatório.

## Gabarito

1. Porque, para não perder mensagem, o broker reenvia quando não recebe a confirmação, e a confirmação pode se perder mesmo depois de o trabalho ter sido feito.
2. Se forem separadas, uma queda entre as duas deixa o efeito feito sem marca (vai repetir) ou a marca sem o efeito (vai pular).
3. As duas cópias tentam inserir o mesmo `event_id`; o banco aceita só uma e a outra recebe violação de chave (ou `ON CONFLICT DO NOTHING`), então só uma faz o efeito.
