---
id: sql-07
title: Migrations, seed e paginação
phase: 4
status: locked
estimatedHours: 8
prerequisites: [sql-06]
---

# Unidade 7 — Migrations, seed e paginação

## Objetivo

Evoluir schema e dados de forma reproduzível e paginar sem perder ou repetir
registros.

## Conteúdo

Migrations incrementais, seed determinístico, mudanças compatíveis, offset e
cursor pagination, ordenação estável e cursor composto.

## Laboratório

Registre duas migrations, gere seed repetível e implemente uma view que retorna
a página posterior a um cursor `(created_at, id)`.

## Evidência e gate

- banco recriado do zero;
- seed idempotente;
- verificações verdes;
- comparação offset/cursor sob inserção concorrente;
- plano de rollback ou roll-forward.

Avance quando outra pessoa conseguir recriar seu banco apenas com os arquivos.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-07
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
  SCHEMA_MIGRATIONS {
    integer version PK
    text description "obrigatório"
    timestamptz applied_at "obrigatório"
  }
```
<!-- er:end -->
