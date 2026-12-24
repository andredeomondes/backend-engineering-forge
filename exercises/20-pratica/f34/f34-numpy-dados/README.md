# Exercício · NumPy e processamento de dados

Escreva funções vetorizadas, **sem laço** `for` ou `while`. O teste confere isso também.

- `normalizar(matriz)`: cada linha com tamanho 1. Linha de zeros continua de zeros, sem `nan`. Não altera a entrada.
- `mais_parecidos(matriz, consulta, k)`: índices das `k` linhas com maior similaridade de cosseno, da maior para a menor. Empate: menor índice primeiro.
- `media_por_grupo(valores, grupos, total)`: média de cada grupo de `0` a `total - 1`. Grupo sem nenhum valor recebe `0`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-numpy-dados
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Qual a forma da norma de cada linha, e ela casa com a matriz na divisão?
2. `np.where(norma == 0, 1, norma)` evita dividir por zero.
3. `np.argsort(-notas, kind="stable")` respeita a ordem nos empates; `np.bincount` soma por grupo com `weights`.

## Leve para o projeto

É a base da busca vetorial, antes de entregá-la ao pgvector.
