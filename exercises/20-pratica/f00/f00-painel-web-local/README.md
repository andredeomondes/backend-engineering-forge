# Exercício · Painel web local com SQLite, diário, testes, dicas e revisões

Escreva um diário de estudo mínimo sobre SQLite:

- `abrirDiario(db)` cria a tabela, se não existir, e devolve `{ registrar, totalDaSemana }`.
- `registrar(dia, minutos)` recebe o dia como `AAAA-MM-DD`. Minutos precisam ser inteiros maiores que zero; caso contrário, lança erro e **não grava**.
- `totalDaSemana(segunda)` soma os minutos dos 7 dias a partir dessa segunda. Sem registro, devolve `0`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-painel-web-local
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que `SUM` devolve quando não há nenhuma linha?
2. Datas nesse formato podem ser comparadas como texto. O SQLite tem `date(?, '+6 days')`.
3. `COALESCE(SUM(minutos), 0)` troca o nulo por zero.

## Leve para o projeto

A tela Hoje do ForgeOS usa a mesma ideia para mostrar suas horas da semana.
