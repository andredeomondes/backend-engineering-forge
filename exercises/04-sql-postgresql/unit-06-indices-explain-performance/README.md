---
id: sql-06
title: Índices, EXPLAIN e performance
phase: 4
status: locked
estimatedHours: 8
prerequisites: [sql-05]
---

# Unidade 6 — Índices, `EXPLAIN` e performance

## Objetivo

Criar índices por evidência de workload, não por reflexo.

## Conteúdo

B-tree, índices simples, compostos e parciais; seletividade; ordem das colunas;
custo de escrita; `EXPLAIN (ANALYZE, BUFFERS)` e estatísticas.

## Laboratório

Analise consultas de pedidos antes e depois dos índices. Registre plano, tempo,
buffers e impacto de escrita.

## Evidência e gate

- baseline antes do índice;
- verificações de definição verdes;
- comparação dos planos;
- um índice rejeitado com justificativa;
- explicação de por que tabela pequena pode usar sequential scan.

Avance quando conseguir defender e também remover um índice.

## Como praticar

1. Suba o banco (uma vez por sessão de estudo):

   ```sh
   npm run sql:up
   ```

2. Abra `exercises.sql` desta pasta e leia o modelo de dados abaixo antes de escrever.
3. Para cada exercício, escreva **antes** o resultado que espera (as linhas ou o erro). Compare com o exemplo de Entrada e Saída do enunciado no ForgeOS.
4. Rode a verificação da unidade:

   ```sh
   npm run sql:test -- sql-06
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
  ORDERS {
    bigint id PK
    text external_id "obrigatório"
    integer customer_id "obrigatório"
    text status "obrigatório"
    integer total_cents "obrigatório"
    timestamptz created_at "obrigatório"
  }
```
<!-- er:end -->
