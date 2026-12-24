# Exercício · Schema, persistência e filtros em PostgreSQL

Escreva a migration em `schema.sql` e o repositório em `exercicio.ts`. O teste usa um PostgreSQL embutido, sem Docker.

**Em `schema.sql`:** as tabelas `tickets` (`id`, `title`, `status`, `requester_id`, `created_at`) e `ticket_events` (`id`, `ticket_id`, `from_status`, `to_status`, `at`). O **banco** recusa título vazio ou com mais de 80 caracteres e status desconhecido.

**No repositório:**

- `create({ title, requesterId })` e `list({ status })`, do mais novo para o mais antigo;
- `changeStatus(id, de, para)` muda só se o status atual for `de` e grava o evento **na mesma transação**. Devolve `true` ou `false`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-postgres
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se outra pessoa mudar o status um instante antes, quem percebe: seu `SELECT` ou seu `UPDATE`?
2. Ponha o status esperado no `WHERE` do `UPDATE` e olhe quantas linhas mudaram (`affectedRows`).
3. `db.transaction(async (tx) => { ... })` desfaz tudo se algo lançar erro lá dentro.

## Leve para o projeto

É o `PostgresTicketRepository` da Plateia, com `pg` no lugar do banco embutido.
