# Exercício · Vetores, matrizes, produto escalar e similaridade de cosseno

Escreva as contas em Python puro, sem NumPy, para ver cada passo.

- `produto(a, b)`: tamanhos diferentes lançam `ValueError`.
- `cosseno(a, b)`: se um dos vetores for todo zero, devolve `0.0`.
- `multiplicar(matriz, vetor)`: uma nota por linha.
- `ordenar(pergunta, trechos)`: recebe `{id: vetor}` e devolve os ids do mais parecido para o menos. Empate em ordem alfabética.

Antes de rodar, calcule à mão o cosseno de `[1, 1]` com `[1, 0]`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-algebra-linear
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se dobrar todos os números de um trecho, a ordem deveria mudar?
2. O tamanho é `math.sqrt(produto(a, a))`.
3. Ordene por uma tupla: `(-nota, id)`.

## Leve para o projeto

É a operação que o pgvector faz com o operador `<=>`.
