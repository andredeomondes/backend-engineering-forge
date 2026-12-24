# Exercício · Fundamentos de Machine Learning e métricas

Escreva as métricas e a escolha do corte.

- `metricas(reais, previstos)`: listas de `bool`. Devolve `{"precisao", "recall", "f1", "acuracia"}`. Divisão por zero dá `0.0`.
- `escolher_corte(reais, notas, recall_minimo)`: um caso é previsto como urgente se `nota >= corte`. Entre as notas existentes, devolva o corte de **maior precisão** que atinge o recall mínimo. Empate: o maior corte. Se nenhum atinge, devolve `None`.
- `dividir(itens, grupo, fracao, semente)`: separa em `(treino, teste)` sem deixar o mesmo grupo dos dois lados. `grupo(item)` diz o grupo. Cerca de `fracao` dos **grupos**, arredondada e com pelo menos 1, vai para o teste.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-ml-fundamentos
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o mesmo cliente está no treino e no teste, o que o teste mede?
2. Conte VP, FP, FN e VN com `zip` e `sum`.
3. Sorteie os grupos, não os itens: ordene os grupos únicos, embaralhe com a semente e corte.

## Leve para o projeto

Serve para avaliar a prioridade sugerida pela IA nos chamados.
