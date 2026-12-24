# Exercício · Datasets de avaliação e LLM-as-a-Judge com seus limites

Escreva a calibração do juiz.

- `kappa(humano, juiz)`: listas de `bool`. `(observado - acaso) / (1 - acaso)`. Se o acaso for 1, devolve `1.0` quando tudo concorda. Listas vazias ou de tamanhos diferentes lançam `ValueError`.
- `calibrar(humano, juiz, minimo)`: devolve `{"kappa", "ruins_aprovadas", "confiavel"}`. `ruins_aprovadas` é a fração das reprovadas pelo humano que o juiz aprovou; sem reprovadas, `None`, e então **não** é confiável, porque a amostra não testou nada. Confiável exige kappa maior ou igual ao mínimo e no máximo 10% de ruins aprovadas.
- `duelo(pergunta, a, b, juiz)`: `juiz(pergunta, primeira, segunda)` devolve `1` ou `2`. Rode nas duas ordens e devolva `"a"`, `"b"` ou `"empate"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-datasets-juiz
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que um juiz que responde sempre "1" mostraria no duelo?
2. Acaso: `p_h * p_j + (1 - p_h) * (1 - p_j)`, com a fração de aprovações de cada um.
3. No duelo, na segunda chamada a posição 1 é a resposta `b`.

## Leve para o projeto

Calibre com 40 respostas suas na Plateia.
