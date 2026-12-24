# Iteradores, generators, decorators e context managers

> **Pergunta central:** como processo um arquivo enorme sem encher a memória e reaproveito comportamento sem copiar código?

## Ideia central

São três ferramentas que aparecem em toda biblioteca de IA.

Um **generator** produz um valor por vez com `yield`; nada é calculado até alguém pedir. Um **decorator** é uma função que recebe outra e devolve uma versão com algo a mais, como repetir ou medir. Um **context manager** garante a limpeza no fim do bloco `with`, mesmo com erro.

## Modelo mental

```mermaid
flowchart LR
  A[arquivo de 10 GB] -->|uma linha| L[ler linhas]
  L -->|yield| F[filtrar]
  F -->|yield| P["lotes de 100"]
  P -->|yield| E[gerar embeddings]
  E -->|pede o próximo| P
```

## Na prática

```python
import functools
import time
from contextlib import contextmanager


def medir(funcao):
    @functools.wraps(funcao)              # preserva nome e documentação
    def nova(*args, **kwargs):
        inicio = time.perf_counter()
        try:
            return funcao(*args, **kwargs)
        finally:
            print(funcao.__name__, time.perf_counter() - inicio)
    return nova


@contextmanager
def pasta_temporaria():
    pasta = criar()
    try:
        yield pasta                        # aqui roda o bloco with
    finally:
        apagar(pasta)
```

- Decorator **com argumento** tem um nível a mais: `repetir(3)` devolve o decorator.
- Generator se esgota: percorreu uma vez, acabou.
- `yield from outro` repassa tudo de outro generator.

> [!ATENCAO]
> Um decorator comum em volta de uma função `async` mede só a criação da corrotina. A versão async precisa de `async def nova` e `await`.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-generators-decorators/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-generators-decorators
```

## Erros comuns

- Esquecer `functools.wraps` e perder o nome nos logs.
- Fazer `list(generator)` cedo e perder a economia de memória.
- Context manager sem `try/finally`: um erro no bloco pula a limpeza.

## Teste-se

1. Quando o código de um generator roda?
2. Para que serve `functools.wraps`?
3. Por que o `yield` do context manager fica dentro de `try`?

## Para registrar no seu resumo

- Generator: um por vez, uma vez só.
- Decorator: função que devolve função.
- Context manager: limpeza garantida.

## Gabarito

1. Só quando alguém pede o próximo valor.
2. Para manter o nome e a documentação da função original.
3. Para limpar mesmo quando o bloco lança um erro.
