# Exercício · LLM por dentro: transformers, atenção, tokenização e KV cache

Escreva a conta central de um transformer, em miniatura.

- `softmax(notas)`: transforma números em pesos positivos que somam 1. Subtraia o maior valor antes do `exp`, para não estourar.
- `atencao(consulta, chaves, valores)`: para cada chave, a nota é o produto escalar com a consulta dividido pela raiz do tamanho do vetor. Depois `softmax`. O resultado é a média dos valores com esses pesos. Devolva `{ pesos, saida }`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-llm-por-dentro
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com `Math.exp(1000)`?
2. Produto escalar: multiplique posição por posição e some.
3. A saída tem o tamanho de um valor: some `peso * valor[i]` para cada posição.

## Leve para o projeto

Ajuda a explicar por que contexto longo custa mais: cada token compara com todos os anteriores.
