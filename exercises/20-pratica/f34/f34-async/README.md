# Exercício · Async/await em Python

Escreva `processar_todos(itens, tarefa, simultaneas, prazo)`.

- Roda `tarefa(item)` para cada item, com no máximo `simultaneas` ao mesmo tempo.
- Cada item tem `prazo` segundos. O tempo de espera na fila **não** conta.
- Uma falha não derruba as outras. Devolve uma lista **na ordem dos itens**, com `("ok", valor)`, `("erro", mensagem)` ou `("prazo", None)`.
- Se `processar_todos` for cancelada, as tarefas em andamento também são.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f34-async
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Onde o relógio começa: ao entrar na fila ou ao começar o trabalho?
2. Ponha o `wait_for` **dentro** do `async with semaforo`.
3. Capture `asyncio.TimeoutError` antes de `Exception`. `CancelledError` não é `Exception`, então passa sozinho.

## Leve para o projeto

Gera embeddings de um guia inteiro na ingestão do Bloco 3.
