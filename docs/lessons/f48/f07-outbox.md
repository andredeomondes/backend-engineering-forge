# Outbox pattern para consistência

> **Pergunta central:** como garanto que, se o chamado foi salvo, o evento será publicado, e se não foi, nenhum evento sai?

## Ideia central

Salvar no banco e publicar no broker são duas operações em dois sistemas. Se a API salva e cai antes de publicar, o evento se perde. Se publica e o commit falha, anuncia algo que não aconteceu. O **outbox** resolve gravando o evento numa tabela `outbox` **na mesma transação** do dado. Um processo separado (**relay**) lê a outbox, publica no broker e marca como publicado. Se o relay cair, ele retoma de onde parou. O resultado é entrega **pelo menos uma vez**, e por isso o consumidor precisa ser idempotente.

## Modelo mental

```mermaid
erDiagram
  TICKETS ||--o{ OUTBOX : "eventos do chamado"
  TICKETS {
    int id PK
    text title
    text status
  }
  OUTBOX {
    uuid id PK
    int ticket_id FK
    text type "ticket.created ..."
    jsonb payload
    timestamptz created_at
    timestamptz published_at "null = pendente"
  }
```

```mermaid
sequenceDiagram
  participant API
  participant DB as Postgres
  participant R as Relay
  participant K as Broker
  API->>DB: BEGIN
  API->>DB: INSERT tickets
  API->>DB: INSERT outbox (ticket.created)
  API->>DB: COMMIT
  loop a cada 1 s
    R->>DB: BEGIN
    R->>DB: SELECT ... WHERE published_at IS NULL FOR UPDATE SKIP LOCKED LIMIT 100
    R->>K: publica com eventId
    R->>DB: UPDATE outbox SET published_at = now()
    R->>DB: COMMIT (só aqui a trava é solta)
  end
```

## Na prática

```sql
CREATE TABLE outbox (
  id uuid PRIMARY KEY,
  ticket_id integer NOT NULL REFERENCES tickets(id),
  type text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);
CREATE INDEX outbox_pending_idx ON outbox (created_at) WHERE published_at IS NULL;
```

```ts
await db.transaction(async (tx) => {
  const ticket = await tx.insertTicket(draft);
  await tx.query("INSERT INTO outbox (id, ticket_id, type, payload) VALUES ($1, $2, $3, $4)",
    [randomUUID(), ticket.id, "ticket.created", JSON.stringify({ ticketId: ticket.id })]);
});

// relay: um client só, com a transação cobrindo leitura, envio e marcação
const client = await pool.connect();
try {
  await client.query("BEGIN");
  const { rows } = await client.query(
    "SELECT * FROM outbox WHERE published_at IS NULL ORDER BY created_at FOR UPDATE SKIP LOCKED LIMIT 100");
  for (const row of rows) {
    const event = { eventId: row.id, type: row.type, occurredAt: row.created_at, ...row.payload };
    await producer.send({ topic: "ticket-events", messages: [
      { key: String(row.ticket_id), headers: { "event-id": row.id }, value: JSON.stringify(event) },
    ] });
    await client.query("UPDATE outbox SET published_at = now() WHERE id = $1", [row.id]);
  }
  await client.query("COMMIT");
} catch (error) {
  await client.query("ROLLBACK");                    // nada é marcado; o lote sai de novo depois
  throw error;
} finally {
  client.release();
}
```

1. Dado e evento na **mesma** transação.
2. `FOR UPDATE SKIP LOCKED` deixa rodar mais de um relay sem publicar em dobro ao mesmo tempo, mas **só dentro de uma transação**: a trava vive até o `COMMIT`. Com `pool.query` solto, ela acaba junto com o `SELECT`.
3. Todo evento leva o `eventId` da outbox. É por ele que o consumidor reconhece a repetição.
4. Índice parcial nos pendentes; limpe os publicados antigos de tempos em tempos.
5. Lotes pequenos: a trava fica aberta enquanto você publica. Com vários relays, a ordem entre eventos do mesmo chamado não é garantida; se ela importa, use um relay só.
6. Teste: derrube o broker, crie chamados, suba o broker e veja os eventos saírem.

> [!DICA]
> Em vez de ler a tabela em loop, dá para usar CDC (Debezium lendo o log do Postgres). O conceito é o mesmo; comece pelo relay simples.

> [!ATENCAO]
> Se o relay publica e cai antes do `UPDATE`, o evento sai de novo. Isso é esperado no outbox: o consumidor tem que aguentar duplicatas (próxima lição).

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f48/f07-outbox/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-outbox
```

## Erros comuns

- Publicar direto no broker dentro da transação.
- Relay sem `SKIP LOCKED` rodando em várias instâncias, ou com a trava fora de uma transação.
- Evento publicado sem `eventId`.
- Outbox crescendo para sempre.
- Consumidor que não aguenta evento repetido.

## Teste-se

1. Que dois problemas o outbox resolve?
2. Por que a entrega é "pelo menos uma vez"?
3. Para que serve `SKIP LOCKED`?

## Para registrar no seu resumo

- Evento na mesma transação do dado; relay publica depois.
- Pelo menos uma vez → consumidor idempotente.
- `SKIP LOCKED`, índice parcial e limpeza.

## Gabarito

1. Evento perdido (salvou e caiu antes de publicar) e evento falso (publicou e o commit falhou).
2. O relay pode publicar e cair antes de marcar `published_at`; ao voltar, publica de novo.
3. Permite que vários relays leiam a outbox ao mesmo tempo, cada um pegando linhas diferentes, sem esperar pelos bloqueios uns dos outros. Vale enquanto a transação que leu as linhas estiver aberta.
