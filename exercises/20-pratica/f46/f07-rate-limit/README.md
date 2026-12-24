# Exercício · Rate limit com Redis

Escreva a regra do limite por **balde de fichas**, sem Redis. É a parte que confunde quando fica misturada com infraestrutura.

`consumir(balde, agora, { capacidade, porMinuto })`:

- `balde` é `{ fichas, atualizadoEm }` ou `null` na primeira vez, que começa cheio;
- as fichas voltam aos poucos, na taxa `porMinuto`, até `capacidade`;
- se houver pelo menos 1 ficha, gasta uma e libera;
- devolve `{ liberado, balde, esperarSegundos }`. `esperarSegundos` é `0` se liberou; senão, o tempo até a próxima ficha, arredondado **para cima**;
- não altera o balde recebido. Relógio que voltou para trás não tira nem dá fichas.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-rate-limit
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que é justo para quem ficou uma hora sem usar: 60 fichas ou o limite da capacidade?
2. Fichas agora = fichas + minutos passados × taxa, sem passar da capacidade.
3. Falta `1 - fichas` para liberar; divida pela taxa e converta em segundos.

## Leve para o projeto

No miniprojeto 3 a mesma conta vai para dentro do Redis, para valer em todas as instâncias. `esperarSegundos` vira o header `Retry-After`.
