# Async em Python

> **Pergunta central:** como faço várias chamadas de rede ao mesmo tempo sem derrubar o provedor nem travar o serviço?

## Ideia central

A ideia é a do JavaScript: uma thread que atende outra tarefa enquanto espera a rede. Há três diferenças que pegam quem vem de lá.

Primeira: chamar uma função `async` **não a inicia**. Ela devolve uma corrotina, que só roda com `await` ou dentro de uma tarefa. Segunda: o laço de eventos precisa ser ligado, com `asyncio.run(main())`. Terceira: uma biblioteca que não é async **trava tudo**, porque nada mais roda enquanto ela espera.

## Modelo mental

```mermaid
sequenceDiagram
  participant M as main
  participant A as busca 1
  participant B as busca 2
  M->>A: cria tarefa
  M->>B: cria tarefa
  Note over A,B: as duas esperam a rede juntas
  B-->>M: terminou
  A-->>M: terminou
  M->>M: resultados na ordem pedida
```

## Na prática

| JavaScript | Python |
|---|---|
| `Promise.all([...])` | `asyncio.gather(*tarefas)` ou `TaskGroup` |
| `Promise.allSettled` | `gather(..., return_exceptions=True)` |
| `AbortSignal.timeout(ms)` | `asyncio.timeout(segundos)` ou `wait_for` |
| limite de concorrência à mão | `asyncio.Semaphore(n)` |

```python
import asyncio


async def embeddings(textos: list[str], cliente, simultaneas: int = 5) -> list[list[float]]:
    semaforo = asyncio.Semaphore(simultaneas)

    async def um(texto: str) -> list[float]:
        async with semaforo:
            return await asyncio.wait_for(cliente.embed(texto), timeout=10)

    return await asyncio.gather(*(um(texto) for texto in textos))
```

Se precisar de uma função que bloqueia, mande-a para outra thread: `await asyncio.to_thread(ler_pdf, caminho)`.

> [!ATENCAO]
> Cancelar em Python lança `CancelledError` **dentro** da tarefa. Se você capturar para limpar algo, lance de novo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f34/f34-async/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f34-async
```

## Erros comuns

- Esquecer o `await` e receber `coroutine was never awaited`.
- Usar `time.sleep` ou `requests` dentro de uma função async.
- Mil tarefas de uma vez, sem limite.

## Teste-se

1. O que acontece ao chamar uma função async sem `await`?
2. Por que `time.sleep` é um problema em código async?
3. Para que serve o `Semaphore`?

## Para registrar no seu resumo

- Corrotina só roda com `await` ou tarefa.
- Semáforo limita, prazo protege.
- Código que bloqueia vai para outra thread.

## Gabarito

1. Nada roda: ela só devolve uma corrotina.
2. Ele trava a thread, e nenhuma outra tarefa avança.
3. Para limitar quantas operações acontecem ao mesmo tempo.
