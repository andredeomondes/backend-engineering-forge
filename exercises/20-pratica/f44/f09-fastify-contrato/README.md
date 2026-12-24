# Exercício · Fastify e testes de contrato HTTP

Escreva `criarApp()` em Fastify puro, com **schema** nas rotas:

- `POST /tickets` valida `{ title }` (texto de 1 a 80) e responde 201 com `{ id, title, status }`;
- `GET /tickets?status=open` aceita só `open`, `in_progress` ou `closed`;
- a resposta tem schema: o campo interno `requesterEmail`, que fica guardado no objeto, **não** pode sair;
- todo erro de validação responde 400 com `{ error: "Dados inválidos" }`.

Use `app.inject()` para testar: ele chama a rota sem abrir porta.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f09-fastify-contrato
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com um campo que existe no objeto, mas não no schema de resposta?
2. `schema: { body, querystring, response: { 201: ... } }`. O Fastify serializa só o que está em `response`.
3. Em `setErrorHandler`, `error.validation` diz se o erro veio do schema.

## Leve para o projeto

Compare com o Nest: o adaptador Fastify está por baixo dele.
