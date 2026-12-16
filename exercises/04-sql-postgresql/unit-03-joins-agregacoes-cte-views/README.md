---
id: sql-03
title: Joins, agregações, CTEs e views
phase: 4
status: locked
estimatedHours: 8
prerequisites: [sql-02]
---

# Unidade 3 — Joins, agregações, CTEs e views

## Objetivo

Produzir relatórios corretos sem duplicar valores por erro de cardinalidade.

## Conteúdo

`INNER`, `LEFT` e self join; `GROUP BY`, `HAVING`, agregações, subqueries,
CTEs, views e window functions úteis.

## Laboratório

Crie views de relatório para receita por cliente, produtos sem venda, ranking e
total acumulado.

## Evidência e gate

- verificações verdes;
- diagrama da cardinalidade antes do join;
- relatório que inclui entidades sem correspondência;
- explicação de onde uma soma poderia duplicar.

Avance quando conseguir revisar um join e prever sua multiplicidade.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-03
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
  CUSTOMERS ||--o{ ORDERS : "customer_id"
  ORDERS ||--o{ ORDER_ITEMS : "order_id"
  PRODUCTS ||--o{ ORDER_ITEMS : "product_id"
  CUSTOMERS {
    integer id PK
    text name "obrigatório"
  }
  PRODUCTS {
    integer id PK
    text sku UK "obrigatório"
    text name "obrigatório"
  }
  ORDERS {
    integer id PK
    integer customer_id FK "obrigatório"
    text status "obrigatório"
    date created_at "obrigatório"
  }
  ORDER_ITEMS {
    integer order_id PK,FK
    integer product_id PK,FK
    integer quantity "obrigatório"
    integer unit_price_cents "obrigatório"
  }
```
<!-- er:end -->
