# Contratos de API e OpenAPI

> **Pergunta central:** como documento a API de um jeito que o front, outros times e as ferramentas entendam, e que não fique desatualizado?

## Ideia central

O **contrato** de uma API é tudo o que o cliente pode confiar: rotas, métodos, formato da entrada e da saída, códigos de status e formato dos erros. **OpenAPI** é o padrão para escrever esse contrato num arquivo (YAML ou JSON). Desse arquivo saem documentação navegável (Swagger UI), clientes tipados, mocks e testes. O contrato só é confiável se for **verificado**: gerado a partir do código, ou com testes que comparam código e contrato.

## Modelo mental

```mermaid
flowchart LR
  Z[Schemas Zod ou DTOs] -->|gera| OA[openapi.yaml]
  OA --> UI[Swagger UI · documentação]
  OA --> CL[Cliente TS gerado · front]
  OA --> MK[Mock server · front trabalha antes da API]
  OA --> CT[Teste de contrato no CI]
  CT -->|quebra se divergir| Z
```

| Mudança | Quebra o cliente? | Versão |
|---|---|---|
| campo novo opcional na resposta | não | mesma |
| campo novo obrigatório na entrada | sim | nova (v2) ou valor padrão |
| renomear ou remover campo | sim | nova, com prazo de depreciação |
| novo valor num enum de resposta | pode quebrar | avisar antes |

## Na prática

Trecho do contrato do TicketAtlas:

```yaml
openapi: 3.1.0
info: { title: TicketAtlas API, version: 1.0.0 }
paths:
  /tickets:
    post:
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/NewTicket" }
      responses:
        "201": { content: { application/json: { schema: { $ref: "#/components/schemas/Ticket" } } } }
        "400": { content: { application/json: { schema: { $ref: "#/components/schemas/Error" } } } }
components:
  schemas:
    NewTicket: { type: object, required: [title], properties: { title: { type: string, minLength: 1, maxLength: 80 } } }
    Ticket:
      type: object
      required: [id, title, status]
      properties:
        id: { type: integer }
        title: { type: string }
        status: { type: string, enum: [open, in_progress, closed] }
    Error: { type: object, required: [error], properties: { error: { type: string } } }
```

Gerar a partir do código (NestJS) e um cliente tipado para o front:

```sh
npm install @nestjs/swagger
npx openapi-typescript openapi.yaml -o web/src/api-types.ts
npx @redocly/cli lint openapi.yaml
```

1. Uma fonte da verdade: ou os schemas geram o OpenAPI, ou o OpenAPI gera os tipos. Nunca os dois à mão.
2. Documente os erros (400, 401, 403, 404, 409) com o mesmo formato.
3. Rode o lint do contrato e um teste de contrato no CI.
4. Mudança que quebra = nova versão e aviso de depreciação.

> [!DICA]
> Com o contrato pronto, o front do marco 5 pode começar com um mock server (`npx @stoplight/prism-cli mock openapi.yaml`) antes da API existir.

> [!ATENCAO]
> Um `openapi.yaml` escrito à mão e nunca testado mente na primeira mudança. Contrato sem verificação automática vira documentação velha.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-contratos-openapi/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-contratos-openapi
```

## Erros comuns

- Documentar só o caminho feliz.
- Erros com formatos diferentes em cada rota.
- Mudar campo da resposta sem versionar.
- Manter tipos do front copiados à mão.

## Teste-se

1. O que faz parte do contrato de uma API?
2. Quais mudanças quebram o cliente?
3. Como impedir que o contrato fique desatualizado?

## Para registrar no seu resumo

- Contrato = rotas, formatos, status e erros.
- OpenAPI gera docs, clientes, mocks e testes.
- Uma fonte da verdade, verificada no CI.

## Gabarito

1. Rotas, métodos, formato da entrada e da saída, códigos de status, formato dos erros e autenticação exigida.
2. Remover ou renomear campo, tornar obrigatório um campo de entrada que não era e mudar tipo ou significado de um campo.
3. Gerando o contrato a partir do código (ou o código a partir do contrato) e validando no CI com lint e teste de contrato.
