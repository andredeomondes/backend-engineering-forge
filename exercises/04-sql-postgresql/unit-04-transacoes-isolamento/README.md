---
id: sql-04
title: Transações, ACID e isolamento
phase: 4
status: locked
estimatedHours: 8
prerequisites: [sql-03]
---

# Unidade 4 — Transações, ACID e isolamento

## Objetivo

Garantir que operações compostas ocorram por inteiro ou não ocorram.

## Conteúdo

`BEGIN`, `COMMIT`, `ROLLBACK`, savepoints, ACID, autocommit, níveis de
isolamento e anomalias de leitura.

## Laboratório

Simule transferência entre contas e criação de pedido com baixa de estoque.
Introduza uma falha entre as etapas e prove que o estado permanece consistente.

## Evidência e gate

- verificações verdes;
- demonstração de rollback;
- tabela relacionando anomalias e níveis de isolamento;
- explicação dos limites de uma transação.

Avance quando conseguir identificar a fronteira transacional de um caso real.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-04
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
  ORDERS ||--o{ ORDER_ITEMS : "order_id"
  PRODUCTS ||--o{ ORDER_ITEMS : "product_id"
  ACCOUNTS {
    integer id PK
    integer balance_cents "obrigatório · balance_cents >= 0"
  }
  PRODUCTS {
    integer id PK
    integer stock "obrigatório · stock >= 0"
  }
  ORDERS {
    bigint id PK
    text reference UK "obrigatório"
    integer total_cents "obrigatório · total_cents >= 0"
  }
  ORDER_ITEMS {
    bigint order_id PK,FK
    integer product_id PK,FK
    integer quantity "obrigatório · quantity > 0"
  }
```
<!-- er:end -->
