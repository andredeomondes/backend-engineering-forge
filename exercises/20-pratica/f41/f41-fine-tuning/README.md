# Exercício · Fine-tuning como aprofundamento opcional

Prepare um conjunto de treino. A parte difícil é a limpeza, não o botão de treinar.

`preparar(exemplos, fracao, semente)`: cada exemplo é `{"entrada", "saida"}`. Devolva `{"treino", "validacao", "descartados"}`.

- Normalize a entrada para **comparar**: minúsculas e espaços únicos. O texto guardado continua o original, sem espaços nas pontas.
- Descarte, com o motivo, na ordem abaixo. `descartados` é uma lista de `(índice, motivo)`, em ordem de índice:
  - `"vazio"`: entrada ou saída sem texto;
  - `"dado pessoal"`: e-mail ou CPF (`000.000.000-00` ou 11 dígitos seguidos), na entrada ou na saída;
  - `"contradição"`: mesma entrada normalizada com saídas diferentes. Descarte **todas** as versões;
  - `"duplicado"`: repetição de um exemplo igual; o primeiro fica.
- `validacao` recebe `round(n * fracao)` dos restantes, no mínimo 1, sorteados com a semente. `treino` mantém a ordem original.
- Com menos de 10 exemplos restantes, lance `ValueError`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-fine-tuning
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a contradição ficar no conjunto, o que o modelo aprende?
2. Faça uma passada para descobrir as saídas de cada entrada e outra para classificar.
3. Um exemplo vazio ou com dado pessoal não participa da comparação de contradições.

## Leve para o projeto

Faça só se a avaliação mostrar que prompt e RAG não bastam.
