# Schema, persistência e filtros em PostgreSQL

> **Pergunta central:** como guardo os chamados num banco que também protege as regras, e não só armazena?

## Ideia central

Trocar a memória pelo PostgreSQL é implementar a **mesma interface** `TicketRepository` com SQL. O banco vira a última linha de defesa: `NOT NULL`, `CHECK` e chaves estrangeiras recusam dados inválidos mesmo que o código erre. A mudança de status grava o chamado e um evento **na mesma transação**: ou as duas coisas acontecem, ou nenhuma.

## Modelo mental

```mermaid
erDiagram
  TICKETS ||--o{ TICKET_EVENTS : registra
  TICKETS {
    int id PK
    text title
    text status
    timestamptz created_at
  }
  TICKET_EVENTS {
    int id PK
    int ticket_id FK
    text from_status
    text to_status
    timestamptz at
  }
```

## Na prática

```sql
-- migrations/001_tickets.sql
CREATE TABLE tickets (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      text NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 80),
  status     text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX tickets_status_idx ON tickets (status);
```

```ts
// src/repositories/postgres.ts
import pg from "pg";
export class PostgresTicketRepository implements TicketRepository {
  constructor(private pool: pg.Pool) {}
  async list(status?: Status) {
    const { rows } = await this.pool.query(
      "SELECT id, title, status FROM tickets WHERE ($1::text IS NULL OR status = $1) ORDER BY id",
      [status ?? null],                              // parâmetro, nunca concatenação
    );
    return rows;
  }
}
```

```sh
npm install pg
npm install -D @types/pg
docker run --name ticketatlas-db -e POSTGRES_PASSWORD=dev -p 5432:5432 -d postgres:17
psql postgres://postgres:dev@localhost:5432/postgres -f migrations/001_tickets.sql
```

1. Toda consulta com **parâmetros** (`$1`) para impedir SQL injection.
2. Mudança de status: `BEGIN` → `SELECT … FOR UPDATE` → valida a transição → `UPDATE` + `INSERT` do evento → `COMMIT`.
3. Migrações numeradas e versionadas no Git; nunca altere uma já aplicada.
4. Rode o mesmo teste HTTP com o repositório Postgres.

> [!DICA]
> Teste a regra no banco direto: tente `INSERT` com título vazio no `psql` e veja o `CHECK` recusar.

> [!ATENCAO]
> Montar SQL com template string (`` `WHERE status = '${status}'` ``) abre SQL injection.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f26/f26-postgres/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-postgres
```

## Erros comuns

- Regra só no código e banco aceitando qualquer coisa.
- Esquecer a transação e ficar com chamado sem evento.
- Abrir conexão por requisição em vez de usar `Pool`.
- Filtro sem índice em tabela grande.

## Teste-se

1. Por que repetir no banco uma regra que o código já valida?
2. O que a transação garante na mudança de status?
3. Como o `FOR UPDATE` evita duas mudanças simultâneas?

## Para registrar no seu resumo

- Mesma interface, outra implementação.
- Restrições no schema; SQL parametrizado.
- Status + evento na mesma transação.

## Gabarito

1. O banco é a última defesa: protege contra bugs, scripts, outros serviços e escrita manual que não passam pelo código.
2. Que a mudança de status e o registro do evento acontecem juntos ou nenhum dos dois.
3. Ele trava a linha lida até o fim da transação; a segunda transação espera e depois lê o status já atualizado.
