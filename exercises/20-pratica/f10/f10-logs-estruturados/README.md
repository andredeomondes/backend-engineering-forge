# Exercício · Logs estruturados com correlation id

Escreva um logger com contexto automático.

- `criarLogger({ escrever, agora, nivel })`, com métodos `debug`, `info`, `warn` e `error(mensagem, campos?)`. Cada chamada escreve **uma linha** JSON com `level`, `time` (ISO), `msg` e os campos. Abaixo de `nivel`, não escreve.
- `comContexto(campos, fn)`: tudo que for registrado dentro de `fn`, mesmo depois de `await` e em paralelo, leva esses campos. Contextos aninhados se somam.
- Campos chamados `password`, `senha`, `token`, `authorization` ou `cookie`, em **qualquer** profundidade e caixa, viram `[removido]`.
- Um `Error` em um campo vira `{ name, message }`, sem a pilha.
- Um objeto que não pode virar JSON, como um círculo ou `BigInt`, não derruba o programa: a linha sai com `msg` e `logError: true`.
- `level`, `time` e `msg` não podem ser trocados por um campo de quem chama.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-logs-estruturados
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com o sistema se o próprio log lançar um erro?
2. `AsyncLocalStorage` guarda o contexto; junte com `{ ...getStore(), ...campos }`.
3. O segundo parâmetro de `JSON.stringify` recebe cada `chave` e `valor`: faça a remoção ali.

## Leve para o projeto

Substitui o `console.log` da API; use `pino` depois de entender.
