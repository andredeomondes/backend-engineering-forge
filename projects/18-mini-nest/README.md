---
id: project-18-mini-nest
title: Balcão Nest
status: planned
trail: true
estimatedHours: 5
unlockAfter: null
---

# Balcão Nest

**Na trilha:** Bloco 2 · sem IA, depois do Balcão Express.

## O que você vai construir

A mesma API, com o mesmo contrato, em NestJS sobre Fastify. **Única novidade:**
módulos e injeção de dependência. Se um teste de contrato precisar mudar, algo saiu errado.

## Tela opcional

O mini é de backend e não pede tela. Se quiser ver a ideia funcionando, siga este desenho.

![Tela opcional](../../docs/telas/mini-nest.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  S([Solicitante]) --> A[Abrir e listar chamados]
  T([Atendente]) --> M[Mudar status]
  D([Você]) --> F[Trocar o repositório no teste]
```

### Classes do código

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
  class TicketsController {
    <<controller>>
    +create(dto) Ticket
    +list(status) Ticket[]
    +changeStatus(id, dto) Ticket
  }
  class TicketsService {
    <<service>>
    -repository: TicketRepository
    +open(title) Ticket
    +changeStatus(id, next) Ticket
  }
  class TicketRepository {
    <<interface>>
    +create(title) Ticket
    +list(status) Ticket[]
    +find(id) Ticket
  }
  class InMemoryTicketRepository
  class FakeTicketRepository
  Ticket --> Status
  TicketsController "1" --> "1" TicketsService : recebe pelo construtor
  TicketsService "1" --> "1" TicketRepository : recebe pelo token
  TicketRepository <|.. InMemoryTicketRepository
  TicketRepository <|.. FakeTicketRepository : só no teste
  style Ticket fill:#fef9c3,stroke:#a16207,color:#422006
  style Status fill:#fef9c3,stroke:#a16207,color:#422006
  style TicketsController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style InMemoryTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style FakeTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Quem cria o quê

```mermaid
flowchart TB
  M[TicketsModule] -->|declara| C[TicketsController]
  M -->|fornece| S[TicketsService]
  M -->|TICKET_REPOSITORY| R[InMemoryTicketRepository]
  R --> S --> C
  T[Teste] -. overrideProvider .-> R
```

### Do Express para o Nest

| No Balcão Express | Aqui |
|---|---|
| `Router` e handler | controller com decorators |
| `new Store()` à mão | provider registrado no módulo |
| validação manual | DTO e `ValidationPipe` |
| middleware de erro | exception filter |

O Nest usa Fastify por baixo, então os middlewares do Express não são reaproveitados.
O que você leva é o conceito.

### Estrutura de pastas

```text
18-mini-nest/
├── src/tickets/tickets.module.ts
├── src/tickets/tickets.controller.ts
├── src/tickets/tickets.service.ts
├── src/tickets/ticket.repository.ts   interface, token e versão em memória
├── src/tickets/dto/
├── src/common/error.filter.ts         mantém { "error": "mensagem" }
├── src/app.ts                         validação, filtro e limite, para main e testes
├── src/main.ts
├── tests/contract.test.ts             o mesmo do Balcão Express
└── tests/fake.test.ts                 troca o repositório por um falso
```

## Passo a passo

### Passo 1 · Criar (30 min)

```sh
cd exercises/20-pratica && npm install
cd ../../projects/18-mini-nest && npm install
npm test
```

A primeira linha instala o que entende os decorators nos testes. O adaptador do Fastify já
está em `src/app.ts`: leia e explique por que ele não fica só em `main.ts`.

### Passo 2 · Contrato (30 min)

O teste de contrato é o mesmo arquivo do Balcão Express, e falha contra o app novo. Só o
`tests/start.ts` mudou.

### Passo 3 · Módulo, service e controller (120 min)

A interface TypeScript não existe em tempo de execução. Por isso o repositório precisa
de um token, como `TICKET_REPOSITORY`, e de `@Inject` no construtor.

### Passo 4 · Erros (50 min)

O corpo de erro padrão do Nest é diferente do contrato. Compare o corpo inteiro no
teste, não só o status, e ajuste com um exception filter.

### Passo 5 · Trocar a dependência (70 min)

`tests/fake.test.ts` injeta um repositório que falha de propósito. Faça a API responder 500 sem
mostrar detalhes e acrescente um caso seu com `find`.

## Pronto quando

- [ ] O mesmo arquivo de contrato passa sem edição.
- [ ] Um teste injeta `FakeTicketRepository` com `overrideProvider`.
- [ ] Nenhum `new TicketsService()` aparece fora dos testes de unidade.
- [ ] Você explica a injeção de dependência com um exemplo sem Nest.

## Como trabalhar

- Todo o código é seu: neste miniprojeto a IA não escreve código. Ela pode explicar um conceito depois da sua tentativa.
- Tente 25 minutos antes de pedir uma pista. As dicas têm 3 níveis: pergunta, direção e exemplo parecido.
- Passou de 1,5 vez o tempo previsto? Reduza o escopo ao critério principal e feche.
- Só abra o próximo miniprojeto depois de fazer a parte "Leve para o TicketAtlas".

## Dicas

1. Quem chama o construtor do service?
2. Imprima o corpo de um 400 padrão antes de escrever o filtro.
3. Procure `Test.createTestingModule(...).overrideProvider(...)`.

## Leve para o TicketAtlas

- A pasta `tickets/` vira o primeiro módulo do TicketAtlas.
- O token do repositório permite trocar a memória pelo banco sem mexer no service.

## Pergunta de entrevista

"O que a injeção de dependência resolve que um `import` não resolve?"

O código inicial e os testes já estão na pasta, e os testes começam falhando.
Só este roteiro já pode ser estudado e desenhado antes de a unidade chegar.
