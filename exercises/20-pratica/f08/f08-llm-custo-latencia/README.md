# Exercício · Medir custo, tokens e latência de um LLM, com prompt caching

Escreva um medidor de chamadas.

- `custoUSD(uso, preco)`: `uso` tem `input`, `cachedInput` e `output`, em tokens. `preco` tem os mesmos campos, em dólares por **milhão** de tokens. `input` não inclui os tokens em cache.
- `percentil(valores, p)`: ordena e pega a posição `ceil(p/100 * n)`, contando a partir de 1. Não altera a lista. Lista vazia lança erro.
- `resumir(chamadas, preco)`: cada chamada tem `uso`, `ms` e `ok`. Devolva `{ total, porResposta, p95, falhas }`. `porResposta` divide o custo **total** pelo número de respostas `ok`; sem nenhuma, é `null`.

Os preços mudam. Busque os atuais na página oficial do provedor antes de decidir.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-llm-custo-latencia
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma chamada que falhou custou alguma coisa? Quem paga por ela?
2. Trabalhe em tokens e divida por um milhão só no fim.
3. A média esconde a espera de quem ficou no fim da fila: por isso o p95.

## Leve para o projeto

Registre cada chamada do resumo de chamados com estes campos.
