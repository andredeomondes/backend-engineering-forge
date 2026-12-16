---
id: ts-09
title: "TicketAtlas · primeira API em TypeScript"
estimatedHours: 6
prerequisites: []
---

# TicketAtlas em TypeScript

Construa o primeiro fluxo de chamados e use testes para saber o que mudou.
O laboratório usa Node.js e armazenamento em memória. A API tem o mesmo objetivo
do primeiro marco do [TicketAtlas](../../../projects/11-ticketatlas/README.md).
Se estiver chegando do JavaScript, comece pelos
[primeiros exercícios de TypeScript](../unit-01-anotacoes-inferencia-primitivos/README.md).

## Como praticar

1. Leia o contrato e escreva um resultado esperado para uma entrada concreta.
2. Rode o teste da missão. Compare o resultado real com o esperado.
3. Faça uma tentativa. Se travar, use uma pista da IA conforme a regra da missão.
4. Rode o teste de novo e explique qual evidência sustenta a correção.
5. Volte na sessão seguinte e faça uma variação com a IA fechada.

Use o botão **Rodar teste da missão** no ForgeOS. Pelo terminal, rode a suíte
com `npm run test:unit -- ts-09`. Os testes de exercício começam falhando
de propósito. O [contrato de mentoria](../../../LEARNING_CONTRACT.md) vale
durante toda a prática.

## Desenho da unidade

Tudo vive em `exercises.ts`, como funções soltas de um módulo. No projeto
completo, cada grupo vira uma pasta (veja o
[passo a passo do TicketAtlas](../../../projects/11-ticketatlas/README.md)).

```mermaid
classDiagram
  direction LR
  class Status {
    <<type>>
    open
    in_progress
    closed
  }
  class TicketDraft {
    <<type>>
    +title: string
  }
  class Ticket {
    <<type>>
    +id: number
    +title: string
    +status: Status
  }
  class SummaryProvider {
    <<type>>
    +call(ticket) Promise~unknown~
  }
  class exercises_ts {
    <<module>>
    +parseTicketInput(input: unknown) TicketDraft
    +listTickets(tickets, status?) Ticket[]
    +assertOpenTickets(list) void
    +summarizeTicket(ticket, generate) Promise~string~
    +canChangeStatus(from, to) boolean
    +handleTicketRequest(request, tickets) Promise~Response~
  }
  class server_ts {
    <<node:http>>
    -tickets: Ticket[]
    +readBody(request) string
  }
  TicketDraft <|-- Ticket : acrescenta id e status
  Ticket --> Status
  exercises_ts ..> Ticket : usa
  exercises_ts ..> SummaryProvider : missão 4
  server_ts --> exercises_ts : chama handleTicketRequest
  style Status fill:#fef9c3,stroke:#a16207,color:#422006
  style TicketDraft fill:#fef9c3,stroke:#a16207,color:#422006
  style Ticket fill:#fef9c3,stroke:#a16207,color:#422006
  style SummaryProvider fill:#fef9c3,stroke:#a16207,color:#422006
  style exercises_ts fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style server_ts fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

```text
unit-09-ticketatlas/
├── README.md            este enunciado
├── exercises.ts         onde você escreve as 6 missões (tipos + funções)
├── exercises.test.ts    contrato de cada missão (node:test)
├── server.ts            servidor node:http, sem framework, que chama handleTicketRequest
├── missions.json        objetivo, regras e exemplo de cada missão
├── examples.json        entradas e saídas tiradas dos testes (gerado)
└── hints.md             pistas por nível
```

| Missão | Vira no projeto | Camada |
|---|---|---|
| `parseTicketInput` | `src/http/parse.ts` | entrada HTTP |
| `listTickets` | `src/repositories/in-memory.ts` | repositório |
| `assertOpenTickets` | `tests/` | testes |
| `summarizeTicket` | `src/services/summary.ts` | serviço (marco 6) |
| `canChangeStatus` | `src/domain/ticket.ts` | domínio |
| `handleTicketRequest` | `src/http/routes.ts` | rotas |

O `server.ts` já é um servidor **sem framework**: lê o corpo como stream, monta
um `Request` e devolve o status. No LV2 você escreve o próprio roteador e a
autenticação do zero, antes de usar Express.

## Missões

1. **`parseTicketInput(input: unknown)`** — valide o JSON de entrada. Aceite um objeto com `title` textual de 1 a 80 caracteres após remover os espaços das pontas. Devolva apenas o título normalizado ou `null`.
2. **`listTickets(tickets, status?)`** — reproduza o bug do filtro e corrija. Sempre devolva uma nova lista na ordem original. Quando houver um estado, inclua exatamente os chamados daquele estado.
3. **`assertOpenTickets(list)`** — escreva um teste de regressão que aceite uma implementação correta e falhe diante de um filtro invertido, ausente ou que sempre devolve uma lista vazia.
4. **`summarizeTicket(ticket, generate)`** — revise uma proposta de código. Aceite apenas um objeto com `summary` textual e não vazio. Retorne o título do chamado se o provedor falhar ou a saída for inválida.
5. **`canChangeStatus(from, to)`** — faça uma variação sem IA. Permita somente `open → in_progress` e `in_progress → closed`.
6. **`handleTicketRequest(request, tickets)`** — reúna as partes na primeira API. Implemente `GET /tickets` e `POST /tickets` e valide ambos pelos resultados HTTP.

## Evidência de autonomia

Escolha um erro que encontrou e anote a entrada, o esperado, o resultado real,
a hipótese e o teste que passou após a correção. Na sessão seguinte, feche a IA,
adicione um caso para título com exatamente 80 caracteres e compare com 81.
Explique por que o caso de fronteira pertence à validação de entrada.
