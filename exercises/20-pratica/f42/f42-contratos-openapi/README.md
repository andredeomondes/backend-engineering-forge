# Exercício · Contratos de API e OpenAPI

Escreva `quebras(antes, depois)`, que compara duas versões de um contrato e lista o que **quebra quem já usa**. O formato é um OpenAPI reduzido:

```json
{ "POST /tickets": { "body": { "title": { "type": "string", "required": true } }, "response": { "id": { "type": "integer" } } } }
```

Quebra: remover uma rota; no `body`, um campo novo obrigatório, um que virou obrigatório ou um que mudou de tipo; na `response`, um campo removido ou que mudou de tipo.

Não quebra: rota nova, campo opcional novo no `body`, campo novo na `response`, campo removido do `body`.

Devolva textos como `POST /tickets: body.priority agora é obrigatório`, `GET /tickets: rota removida`, `POST /tickets: response.id removido` e `POST /tickets: response.id mudou de integer para string`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-contratos-openapi
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O cliente antigo envia o quê? E lê o quê?
2. No `body`, olhe o que o cliente **deixa de enviar**. Na `response`, o que ele **deixa de receber**.
3. Percorra as rotas de `antes`. Em `body`, percorra os campos de `depois`; em `response`, os de `antes`.

## Leve para o projeto

Rode no CI com o OpenAPI gerado pelo Nest, comparando com o da branch principal.
