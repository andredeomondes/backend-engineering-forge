---
id: sql-01
title: Modelo relacional, tabelas e constraints
phase: 4
status: locked
estimatedHours: 7
prerequisites: [node-07]
---

# Unidade 1 — Modelo relacional, tabelas e constraints

## Objetivo

Transformar regras de negócio em tabelas que impeçam estados inválidos, mesmo
quando a aplicação falhar.

## Conteúdo

Modelo relacional, tipos, chaves primárias e estrangeiras, identidade, `UNIQUE`,
`NOT NULL`, `CHECK`, relacionamentos 1:N e N:N, normalização até 3FN em nível
prático e nomes consistentes.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-01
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
    bigint id PK
    text name "obrigatório"
    text email UK "obrigatório"
  }
  PRODUCTS {
    bigint id PK
    text sku UK
    text name "obrigatório"
    int price_cents "obrigatório · price_cents >= 0"
  }
  ORDERS {
    bigint id PK
    bigint customer_id FK "obrigatório"
    text status "obrigatório · status IN (pending, paid, cancelled)"
    timestamptz created_at "obrigatório"
  }
  ORDER_ITEMS {
    bigint order_id PK,FK "obrigatório"
    bigint product_id PK,FK "obrigatório"
    int quantity "obrigatório · quantity > 0"
    int unit_price_cents "obrigatório · unit_price_cents >= 0"
  }
```
<!-- er:end -->

## Exercícios

Modele clientes, produtos, pedidos e itens em `exercises.sql`. As verificações
exigem tabelas, relacionamentos e constraints, mas não determinam todos os nomes
internos da sua solução.

Perguntas antes do código:

1. Qual entidade possui cada dado?
2. O que nunca pode ser nulo?
3. Que duplicação deve ser impossível?
4. Qual regra pertence ao banco e qual depende do domínio?

## Evidência e gate

- diagrama ER feito por você;
- `npm run sql:test -- sql-01` verde;
- três inserções inválidas rejeitadas pelo banco;
- explicação de cardinalidade e normalização;
- justificativa de cada constraint.

Avance quando conseguir alterar uma regra do domínio sem desmontar o schema.

