# Exercício · Métricas de busca: recall@k, precision@k e MRR

Escreva as métricas e a tabela de comparação.

- `metricas(resultado, certos, k)`: `{"recall", "precision", "rr"}` de uma pergunta. `resultado` é a lista de ids, e `certos`, um conjunto. A precisão divide por `k`, mesmo se vieram menos. O `rr` considera só os `k` primeiros. Id repetido no resultado conta uma vez. `certos` vazio lança `ValueError`.
- `tabela(perguntas, estrategias, k)`: `perguntas` é `[{"texto", "tipo", "certos"}]`, e `estrategias`, `{nome: busca(texto) -> ids}`. Devolve linhas `{"estrategia", "tipo", "n", "recall", "precision", "mrr"}`: uma por tipo, em ordem alfabética, e uma com o tipo `"todas"`, no fim. Perguntas sem trecho certo ficam fora.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f49-metricas-busca
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a busca devolver o mesmo trecho cinco vezes, o recall pode passar de 1?
2. `list(dict.fromkeys(resultado))[:k]` tira repetidos sem perder a ordem.
3. Calcule as métricas uma vez por pergunta e depois faça médias por grupo.

## Leve para o projeto

É a tabela da Plateia, com uma linha por estratégia.
