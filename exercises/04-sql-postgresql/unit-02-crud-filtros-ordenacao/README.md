---
id: sql-02
title: CRUD, filtros e ordenação
phase: 4
status: locked
estimatedHours: 6
prerequisites: [sql-01]
---

# Unidade 2 — CRUD, filtros e ordenação

## Objetivo

Consultar e modificar dados explicitamente, prevendo resultado e quantidade de
linhas afetadas.

## Conteúdo

`INSERT`, `SELECT`, `UPDATE`, `DELETE`, `RETURNING`, aliases, `WHERE`, `IN`,
`BETWEEN`, `LIKE`/`ILIKE`, `NULL`, `ORDER BY`, `LIMIT` e determinismo.

## Laboratório

O seed é fornecido. Você cria views para consultas verificáveis e executa
alterações pedidas em `exercises.sql`.

## Evidência e gate

- verificações verdes;
- previsão escrita de três consultas;
- atualização e exclusão com filtro seguro;
- explicação de `NULL` e ordenação determinística.

Avance quando nenhuma alteração puder afetar toda a tabela por acidente.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-02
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
  PRODUCTS {
    bigint id PK
    text sku UK "obrigatório"
    text name "obrigatório"
    integer price_cents "obrigatório · price_cents >= 0"
    boolean active "obrigatório"
  }
  ORDERS {
    bigint id PK
    text reference UK "obrigatório"
    text status "obrigatório"
    integer total_cents "obrigatório"
    timestamptz created_at "obrigatório"
  }
```
<!-- er:end -->
