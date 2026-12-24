# Exercício · Evals desde o primeiro projeto de IA

Escreva um executor de avaliação.

- `avaliar(casos, sistema, criterios)`: cada caso é `{"id", "entrada", ...}`. `sistema(entrada)` devolve a saída. `criterios` é `{nome: função(caso, saida) -> bool | None}`. `None` significa "não se aplica".
  - Devolve uma lista de `{"id", "saida", "notas", "erro"}`. Se o sistema lançar erro, `saida` é `None`, `erro` é o texto, e todos os critérios valem `False`.
- `decidir(resultados, limites)`: `limites` é `{critério: fração mínima}`. Devolve `{"passou", "taxas", "falhas"}`.
  - `taxas`: aprovados dividido pelos que se aplicam; `None` se nenhum se aplica.
  - `falhas`: `{critério: [ids reprovados]}`, só dos critérios **abaixo** do limite.
  - Critério com taxa `None` reprova: ele não testou nada.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-evals-primeiros-projetos
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um critério que nunca se aplicou pode aparecer como aprovado?
2. Percorra os critérios dentro de cada caso; trate o erro do sistema antes.
3. Na decisão, filtre as notas diferentes de `None`.

## Leve para o projeto

É o motor dos evals da Plateia; o miniprojeto 5 usa a mesma ideia.
