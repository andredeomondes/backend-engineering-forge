# Exercício · Rotas de chamados em TypeScript e Express

Escreva um **middleware de erro** e um de **identificação** para uma API Express. O teste já traz as rotas.

- `comRequestId`: usa o header `x-request-id` recebido se ele tiver só letras, números e hífen (até 64). Caso contrário, cria um com `randomUUID()`. Guarda em `res.locals.requestId` e devolve no mesmo header.
- `tratarErro`: responde sempre `{ error, requestId }`.
  - `error.status` entre 400 e 499: usa esse status e a mensagem do erro;
  - JSON malformado (`error.type === "entity.parse.failed"`): 400 com `JSON inválido`;
  - qualquer outro: 500 com `Erro interno`, sem mostrar o detalhe.
- Se a resposta já começou, repasse para `next(error)`.

Depois suba o app do miniprojeto e provoque cada caso com `curl -i`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-express-http
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Como o Express sabe que uma função é de erro, e não uma rota comum?
2. São quatro parâmetros, mesmo que você não use todos. E `res.headersSent` diz se a resposta já começou.
3. Decida o status e a mensagem primeiro; responda uma vez só, no fim.

## Leve para o projeto

São os dois primeiros middlewares do Balcão Express.
