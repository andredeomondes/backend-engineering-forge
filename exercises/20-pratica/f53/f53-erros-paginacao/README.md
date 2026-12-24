# Exercício · Erros padronizados, paginação e contrato OpenAPI

Escreva a paginação sobre uma lista em memória. A regra é a mesma do SQL.

- `paginar(tickets, { limit, cursor })` ordena por `createdAt` decrescente e depois por `id` decrescente.
- Devolve `{ items, nextCursor }`; na última página, `nextCursor` é `null`.
- `limit` vai de 1 a 100, com padrão 20.
- Limite ou cursor inválido lança `ApiError` com `status` 400 e `code` `INVALID_LIMIT` ou `INVALID_CURSOR`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f53-erros-paginacao
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com dois chamados criados no mesmo milissegundo?
2. Codifique `[createdAt, id]` em base64url com JSON e valide tudo ao ler.
3. Um item vem depois do cursor se for mais antigo, ou se tiver a mesma data e id menor.

## Leve para o projeto

Troque a lista pela consulta SQL no repositório da Plateia.
