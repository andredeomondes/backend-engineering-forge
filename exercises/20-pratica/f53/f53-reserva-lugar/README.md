# Exercício · Reserva de lugar: duas pessoas, uma cadeira

Escreva `reservar(db, pedido)` sobre um PostgreSQL embutido.

A tabela `seats` tem `id`, `event_id`, `status` (`free`, `held` ou `sold`), `held_by` e `held_until`.

- `pedido`: `{ eventId, buyerId, seatIds, agora, minutos }`, com `agora` em `Date`.
- Devolve `{ kind: "reservado", ate }`, `{ kind: "ocupado", seatIds }` com os lugares que impediram, em ordem crescente, ou `{ kind: "inexistente" }` se algum não for do evento.
- Um lugar pode ser reservado se estiver `free`, ou `held` com o prazo vencido (`held_until <= agora`), ou `held` pela **própria** pessoa: nesse caso o prazo é renovado.
- Tudo ou nada: se um lugar impedir, nenhum muda.
- Lista vazia, com repetidos ou com mais de 6 lugares lança `RangeError`, sem tocar no banco.
- Uma transação só, travando as linhas com `FOR UPDATE` em ordem de `id`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f53-reserva-lugar
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o pedido é A1 e A2, e A2 está ocupado, o que acontece com A1?
2. Busque com `WHERE event_id = $1 AND id = ANY($2) ORDER BY id FOR UPDATE`.
3. Confira no código as linhas já travadas e só então faça um `UPDATE` para todas.

## Leve para o projeto

É o coração da v1 da Plateia. Lá, prove com duas conexões de verdade e o teste de carga.
