# Exercício · Reranking: reordenar candidatos e medir o ganho

Escreva a etapa de reranking com um modelo falso.

- `reordenar(pergunta, candidatos, pontuar, total, corte)`: `candidatos` é uma lista de `{"id", "text"}`. `pontuar(pergunta, textos)` devolve uma nota por texto.
  - Devolve `(escolhidos, aviso)`. `escolhidos` são os `total` melhores, com `"score"` acrescentado, só com nota **maior ou igual** ao `corte`. Empate mantém a ordem da busca.
  - Se `pontuar` lançar erro ou devolver quantidade errada de notas, devolve os `total` primeiros da busca, sem `score`, e `aviso` `"rerank indisponível"`. Senão, o aviso é `None`.
  - Não altera os candidatos recebidos. Sem candidatos, não chama o modelo.
- `vale_a_pena(posicoes, total, janela)`: `posicoes` tem a posição do trecho certo em cada pergunta (começa em 1; `None` se não veio). Devolve o ganho **máximo** possível: `recall@janela - recall@total`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-reranking
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que o ganho máximo é a diferença entre os dois recalls?
2. `sorted` é estável: ordenar só pela nota negativa mantém a ordem da busca nos empates.
3. Monte dicionários novos com `{**candidato, "score": nota}`.

## Leve para o projeto

Entra depois da fusão, na Plateia.
