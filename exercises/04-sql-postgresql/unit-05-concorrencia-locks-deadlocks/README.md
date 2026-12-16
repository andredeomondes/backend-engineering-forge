---
id: sql-05
title: Concorrência, locks e deadlocks
phase: 4
status: locked
estimatedHours: 9
prerequisites: [sql-04]
---

# Unidade 5 — Concorrência, locks e deadlocks

## Objetivo

Reproduzir uma race condition real e impedir overselling com evidência.

## Conteúdo

MVCC introdutório, row locks, `SELECT ... FOR UPDATE`, lock otimista, bloqueio,
deadlocks, ordem consistente e retry consciente.

## Laboratório

Use duas sessões `psql` para tentar vender a última unidade. Primeiro reproduza
o erro; depois implemente uma função segura e compare alternativas.

## Evidência e gate

- timeline das duas sessões;
- overselling reproduzido antes da correção;
- verificações verdes após a correção;
- deadlock provocado e explicado;
- decisão entre lock pessimista e otimista.

Avance somente com teste concorrente, não apenas sequencial.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-05
   ```

   A mensagem de erro do `checks.sql` diz qual regra falhou.
5. Para explorar à mão, abra um terminal no banco:

   ```sh
   docker compose -f exercises/04-sql-postgresql/compose.yaml exec postgres psql -U forge -d forge_sql
   ```

   Dentro do `psql`: `\dt` lista tabelas, `\d nome` mostra colunas e constraints, `\q` sai.
6. Ao terminar o dia: `npm run sql:down`.

<!-- er:start -->
## Modelo de dados (ER)

Gerado a partir dos `CREATE TABLE` desta unidade (`npm run docs:er`). PK = chave primária,
FK = chave estrangeira, UK = único; o texto ao lado mostra `NOT NULL` e `CHECK`.

```mermaid
erDiagram
  PRODUCTS ||--o{ RESERVATIONS : "product_id"
  PRODUCTS {
    integer id PK
    integer stock "obrigatório · stock >= 0"
    integer version "obrigatório"
  }
  RESERVATIONS {
    bigint id PK
    text reference UK "obrigatório"
    integer product_id FK "obrigatório"
    integer quantity "obrigatório · quantity > 0"
    timestamptz created_at "obrigatório"
  }
```
<!-- er:end -->
