---
id: project-17-mini-express
title: Balcão Express
status: planned
trail: true
estimatedHours: 5
unlockAfter: ts-09
---

# Balcão Express

**Na trilha:** Bloco 1 · sem IA, logo depois do `ts-09`.

## O que você vai construir

A mesma API do `ts-09`, agora em Express e ainda em memória. **Única novidade:**
rota, middleware e tratamento de erro. As regras de chamado você já escreveu, então
copie-as do `ts-09` sem mudar.

## Tela opcional

O mini é de backend e não pede tela. Se quiser ver a ideia funcionando, siga este desenho.

![Tela opcional](../../docs/telas/mini-express.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  S([Solicitante]) --> A[Abrir chamado]
  S --> L[Listar por status]
  S --> V[Ver um chamado]
  T([Atendente]) --> M[Mudar status]
```

### Modelo e classes do código

```mermaid
classDiagram
  direction LR
  class Ticket {
    <<type>>
    +id: number
    +title: string
    +status: Status
  }
  class Status {
    <<enumeration>>
    open
    in_progress
    closed
  }
  class TicketRoutes {
    <<http>>
    +create(req, res, next) void
    +list(req, res, next) void
    +changeStatus(req, res, next) void
  }
  class ErrorHandler {
    <<http>>
    +handle(error, req, res, next) void
  }
  class TicketStore {
    <<interface>>
    +create(title) Ticket
    +list(status) Ticket[]
    +find(id) Ticket
  }
  Ticket --> Status
  TicketRoutes "1" --> "1" TicketStore : usa
  TicketRoutes ..> ErrorHandler : next(error)
  style Ticket fill:#fef9c3,stroke:#a16207,color:#422006
  style Status fill:#fef9c3,stroke:#a16207,color:#422006
  style TicketRoutes fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style ErrorHandler fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketStore fill:#e5e7eb,stroke:#4b5563,color:#111827
```

### O caminho de uma requisição

```mermaid
flowchart LR
  R[Requisição] --> J[express.json com limite] --> I[requestId e log] --> H[rota]
  H --> OK[Resposta]
  J -. JSON inválido ou grande .-> E[tratamento de erro]
  H -. erro .-> E
  E --> X[4xx ou 500 sem stack]
```

### Contrato

| Rota | Sucesso | Falhas |
|---|---|---|
| `POST /tickets` | 201 | 400 título inválido ou JSON malformado, 413 corpo grande |
| `GET /tickets?status=` | 200 | 400 status desconhecido |
| `GET /tickets/:id` | 200 | 404 |
| `PATCH /tickets/:id/status` | 200 | 400, 404, 409 transição recusada |

Todo erro responde `{ "error": "mensagem" }`.

### Estrutura de pastas

```text
17-mini-express/
├── src/domain/ticket.ts     regras copiadas do ts-09
├── src/http/routes.ts       rotas, sem regra de negócio
├── src/http/errors.ts       middleware de erro
├── src/app.ts               monta o app e não abre porta
├── src/server.ts            abre a porta
├── tests/start.ts           sobe o app numa porta livre
└── tests/contract.test.ts   o contrato, chamado por HTTP
```

## Passo a passo

### Passo 1 · Preparar (20 min)

```sh
cd projects/17-mini-express
npm install
npm test
```

### Passo 2 · Contrato primeiro (60 min)

Os 7 testes de `tests/contract.test.ts` já estão escritos e falham. Ligue cada um a uma
linha da tabela. Depois escreva **o seu**: um erro inesperado responde 500 sem stack.

### Passo 3 · Rotas (90 min)

Faça uma rota por vez: `GET` lista, `POST`, `GET` por id, `PATCH`. Rode o teste a cada uma.

### Passo 4 · Erros (70 min)

Escreva o middleware de erro com 4 parâmetros. Respeite o status que o erro já traz:
`express.json` marca JSON inválido com 400 e corpo grande com 413. Só o que for
desconhecido vira 500, e a resposta nunca mostra o stack.

### Passo 5 · Explicar (60 min)

Desenhe o caminho da requisição sem olhar o diagrama e troque a ordem de dois
middlewares para ver o que quebra.

## Pronto quando

- [ ] O contrato do `ts-09` passa em Express.
- [ ] JSON malformado responde 400 e corpo acima do limite responde 413.
- [ ] Um erro inesperado responde 500 sem stack, e o log tem o `requestId`.
- [ ] Você explica o que acontece quando um middleware não chama `next()`.

## Como trabalhar

- Todo o código é seu: neste miniprojeto a IA não escreve código. Ela pode explicar um conceito depois da sua tentativa.
- Tente 25 minutos antes de pedir uma pista. As dicas têm 3 níveis: pergunta, direção e exemplo parecido.
- Passou de 1,5 vez o tempo previsto? Reduza o escopo ao critério principal e feche.
- Só abra o próximo miniprojeto depois de fazer a parte "Leve para o TicketAtlas".

## Dicas

1. O que o Express faz quando você chama `next(error)` em vez de `next()`?
2. Separe criar o app de abrir a porta. Isso facilita qual parte do teste?
3. Procure por `error.status` na documentação de `express.json`.

## Leve para o TicketAtlas

- Copie `contract.test.ts`: ele será o mesmo teste do Balcão Nest e do TicketAtlas.
- Guarde a tabela de status HTTP em `docs/contrato.md` do TicketAtlas.

## Pergunta de entrevista

"Por que o middleware de erro precisa vir por último e ter quatro parâmetros?"

O código inicial e os testes já estão na pasta, e os testes começam falhando.
Só este roteiro já pode ser estudado e desenhado antes de a unidade chegar.
