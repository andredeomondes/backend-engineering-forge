# Exercício · Streaming de respostas

Leia um fluxo de eventos (SSE). Os bytes chegam cortados em qualquer lugar, até no meio de um acento.

- `lerEventos(fluxo)` é um gerador assíncrono. Recebe um iterável de `Uint8Array` e produz o texto de cada evento.
- Um evento termina numa linha vazia. O conteúdo vem em linhas `data: `. Linhas que começam com `:` são comentários.
- Cada `data` é um JSON `{ "text": "..." }`. O evento `data: [DONE]` encerra.
- Se o fluxo acabar **sem** `[DONE]`, lance erro com o texto `interrompida`: a resposta está incompleta.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-streaming
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece se você decodificar cada pedaço sozinho e um "ã" vier partido?
2. `new TextDecoder()` com `decode(pedaco, { stream: true })` guarda os bytes que faltam.
3. Acumule texto e processe enquanto houver `\n\n`; o que sobrar espera o próximo pedaço.

## Leve para o projeto

A resposta do RAG no Bloco 3 usa a mesma leitura.
