# Exercício · Langfuse e OpenTelemetry

Escreva um rastreador pequeno, para entender o que as bibliotecas fazem.

`criarRastreador({ agora, novoId, exportar })` devolve `{ rodar(nome, atributos, fn) }`.

- `rodar` executa `fn(span)` e devolve o resultado. Chamadas de `rodar` **dentro** de `fn` viram filhas, mesmo depois de um `await` e com várias em paralelo.
- Ao terminar cada span, chama `exportar({ traceId, id, parentId, nome, inicio, fim, status, atributos })`. A raiz tem `parentId: null` e cria o `traceId`; as filhas o herdam.
- `span.anotar({ ... })` acrescenta atributos.
- Se `fn` lançar erro: `status: "erro"`, atributo `erro` com a mensagem, e o erro **continua subindo**. Senão, `"ok"`.
- Atributos chamados `prompt` ou `resposta` são trocados pelo **tamanho**: `prompt_chars: 120`.
- Se `exportar` falhar, ninguém percebe.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-langfuse-otel
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Como uma função interna descobre quem é o span pai, sem receber um parâmetro a mais?
2. `AsyncLocalStorage` de `node:async_hooks`: `armazem.run(span, fn)` e `armazem.getStore()`.
3. Exporte num `finally`, dentro de um `try/catch` próprio.

## Leve para o projeto

No projeto, troque pelo SDK do OpenTelemetry e confira se a árvore é a mesma.
