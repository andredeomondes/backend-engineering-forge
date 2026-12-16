---
id: sql-08
title: Segurança, N+1 e operação básica
phase: 4
status: locked
estimatedHours: 10
prerequisites: [sql-07]
---

# Unidade 8 — Segurança, N+1 e operação básica

## Objetivo

Usar o banco com segurança, reconhecer N+1 e provar que dados podem ser
restaurados.

## Conteúdo

SQL injection, queries parametrizadas, least privilege, roles, views de acesso,
N+1, backup/restore, saúde do banco e critérios PostgreSQL versus documento ou
chave-valor.

## Laboratório

Crie uma role restrita, substitua um relatório N+1 por uma consulta, documente
parâmetros seguros e realize backup/restore local.

## Evidência e gate

- verificações verdes;
- payload de injection tratado como dado;
- role sem permissão destrutiva;
- N+1 identificado e corrigido;
- restore realizado em banco separado;
- decisão escrita sobre quando não usar PostgreSQL.

O gate final da fase exige explicar modelagem, transações, concorrência,
índices, planos, N+1 e injection sem depender de ORM.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-08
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
  CUSTOMERS |o--o{ ORDERS : "customer_id"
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
    integer customer_id FK
  }
  ORDER_ITEMS {
    integer order_id PK,FK
    integer product_id PK,FK
    integer quantity "obrigatório"
    integer unit_price_cents "obrigatório"
  }
```
<!-- er:end -->
