# Exercício · Tokenização, embeddings e transformers

Escreva um tokenizador BPE pequeno.

- `treinar(texto, junções)`: separe por espaços; cada palavra vira uma lista de letras. Repita `junções` vezes: ache o par vizinho mais frequente em todas as palavras e junte-o. Empate: o par **menor em ordem alfabética**. Pare antes se nenhum par aparecer 2 vezes ou mais. Devolve a lista de pares, em ordem.
- `tokenizar(palavra, pares)`: aplica as junções **na ordem aprendida** e devolve os pedaços.
- `custo(texto, pares)`: total de tokens do texto.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-tokenizacao-embeddings
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se você contar por palavra única, o que acontece com a frequência?
2. `Counter` com `zip(pedacos, pedacos[1:])` conta os pares de uma palavra.
3. Escreva uma função que junta um par numa lista e use-a nas duas partes; cuidado com `aaa`.

## Leve para o projeto

Explica a conta de tokens que você mede na Plateia.
