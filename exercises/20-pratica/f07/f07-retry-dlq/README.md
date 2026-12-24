# Exercício · Retry e dead-letter queue

Escreva a decisão que o consumidor toma quando algo falha, separada do broker.

`decidir({ erro, tentativa, agora, primeiraFalhaEm }, regras)` devolve uma destas saídas:

- `{ acao: "descartar" }` se `erro.codigo` for `"JA_PROCESSADA"`;
- `{ acao: "dlq", motivo: "permanente" }` se `erro.permanente` for `true`;
- `{ acao: "dlq", motivo: "tentativas" }` se `tentativa >= regras.maximo`;
- `{ acao: "dlq", motivo: "prazo" }` se já se passaram mais de `regras.prazoMs` desde a primeira falha;
- senão, `{ acao: "esperar", fila, tentativa: tentativa + 1 }`. A fila é a **menor** de `regras.esperasMs` que cobre `1000 * 2 ** (tentativa - 1)`, ou a maior delas, com o nome `espera.<ms>`.

`reprocessar(mensagens, { corrigidos, lote })` escolhe o que sai da DLQ: só motivos de erro em `corrigidos`, as mais antigas primeiro, no máximo `lote`, com `tentativa` de volta para 1.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-retry-dlq
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um erro de validação melhora se você esperar 8 segundos?
2. Confira as saídas na ordem do enunciado: a primeira que casar decide.
3. `esperasMs` pode vir fora de ordem: ordene uma cópia antes de procurar.

## Leve para o projeto

É a regra do consumidor de guias da Plateia.
