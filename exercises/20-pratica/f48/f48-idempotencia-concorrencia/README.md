# Exercício · Dois pedidos simultâneos, um estorno: chave única, lock e transação

Escreva `estornar(db, pedido)` sobre um PostgreSQL embutido. As tabelas `orders (id, total_cents)` e `refunds (id, order_id, amount_cents, idempotency_key)` existem no teste, com `UNIQUE` na chave.

- `pedido`: `{ orderId, cents, key }`.
- Devolve `{ kind: "criado", refundId }`, `{ kind: "repetido", refundId }` (mesma chave, mesmo pedido e valor), `{ kind: "conflito" }` (mesma chave, dados diferentes), `{ kind: "limite", disponivel }` ou `{ kind: "inexistente" }`.
- `cents` que não seja inteiro positivo lança `RangeError`, sem tocar no banco.
- A repetição é conferida **antes** do limite: um estorno total repetido é `repetido`, e não `limite`.
- Tudo em uma transação, com `FOR UPDATE` na linha do pedido.

O banco do teste atende uma transação por vez. Para ver a trava de verdade, repita na Plateia com duas conexões e um `pg_sleep` no meio.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f48-idempotencia-concorrencia
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O segundo clique chega depois que o primeiro já usou todo o limite. O que ele deveria receber?
2. Ordem: trava o pedido, procura a chave, soma os estornos, confere e grava.
3. `db.transaction` devolve o que a função interna devolver; `SUM` de inteiros volta como texto ou número grande, então use `::int`.

## Leve para o projeto

É o serviço da Plateia, com a proposta e a auditoria na mesma transação.
