# NumPy e processamento de dados

> **Pergunta central:** como faço conta com milhares de vetores sem escrever um laço lento?

## Ideia central

Uma lista Python guarda objetos espalhados na memória. Um **array** do NumPy guarda números do mesmo tipo, um ao lado do outro, e faz a conta em código compilado. Trocar o laço por uma operação sobre o array inteiro se chama **vetorizar**, e costuma ser dezenas de vezes mais rápido.

O conceito que resolve quase toda dúvida é a **forma** (`shape`). Mil embeddings de 384 números são uma matriz `(1000, 384)`. Uma pergunta é um vetor `(384,)`. Multiplicar os dois dá `(1000,)`: uma nota por trecho.

## Modelo mental

```mermaid
flowchart LR
  M["matriz de trechos (1000, 384)"] --> X["@"]
  Q["pergunta (384,)"] --> X
  X --> N["notas (1000,)"]
  N --> A["argpartition: índices dos 5 maiores"]
```

## Na prática

```python
import numpy as np

trechos = np.random.default_rng(0).normal(size=(1000, 384))
trechos /= np.linalg.norm(trechos, axis=1, keepdims=True)   # cada linha com tamanho 1

notas = trechos @ pergunta            # produto escalar com todas as linhas
melhores = np.argsort(-notas)[:5]
```

- `axis=1` age ao longo das colunas e dá um resultado **por linha**.
- `keepdims=True` mantém a forma `(1000, 1)`, para a divisão casar com `(1000, 384)`. Essa regra se chama **broadcasting**.
- Uma máscara filtra: `trechos[notas > 0.5]`.

> [!ATENCAO]
> `a[:10]` é uma **vista**, não uma cópia. Mudar a vista muda o original. Use `.copy()` quando precisar separar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-numpy-dados/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-numpy-dados
```

## Erros comuns

- Laço `for` em cima de um array grande.
- Confundir `axis=0` com `axis=1`: imprima `.shape` antes e depois.
- Dividir por uma norma zero e espalhar `nan`.

## Teste-se

1. O que é vetorizar?
2. O que `axis=1` faz numa matriz?
3. Uma fatia é uma cópia?

## Para registrar no seu resumo

- Conferir `shape` sempre.
- Broadcasting com `keepdims`.
- Vista não é cópia.

## Gabarito

1. Trocar um laço por uma operação sobre o array inteiro.
2. Calcula ao longo das colunas e dá um valor por linha.
3. Não, é uma vista: alterá-la altera o original.
