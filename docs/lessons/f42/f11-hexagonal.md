# Arquitetura hexagonal (ports and adapters)

> **Pergunta central:** como deixo a regra de negócio no centro, sem saber se quem chama é HTTP, fila ou teste, nem se os dados estão em Postgres ou na memória?

## Ideia central

Na arquitetura hexagonal, o **núcleo** (domínio e casos de uso) não importa nada de fora. Ele define **portas**: interfaces do que precisa (`TicketRepository`, `Notifier`) e do que oferece (`OpenTicket`). Do lado de fora ficam os **adaptadores**: os de **entrada** (rota HTTP, consumidor de fila, CLI) chamam as portas de entrada; os de **saída** (Postgres, SMTP, LLM) implementam as portas de saída. Trocar Express por Nest ou Postgres por memória vira trocar um adaptador.

## Modelo mental

```mermaid
flowchart LR
  subgraph entrada[Adaptadores de entrada]
    HTTP[Rota HTTP]
    Q[Consumidor de fila]
    T[Teste]
  end
  subgraph nucleo[Núcleo]
    UC[Casos de uso: OpenTicket, ChangeStatus]
    DOM[Domínio: Ticket, regras]
  end
  subgraph saida[Adaptadores de saída]
    PG[(Postgres)]
    MEM[(Memória)]
    MAIL[E-mail]
  end
  HTTP --> UC
  Q --> UC
  T --> UC
  UC --> DOM
  UC -->|porta TicketRepository| PG
  UC -->|porta TicketRepository| MEM
  UC -->|porta Notifier| MAIL
```

```mermaid
classDiagram
  direction LR
  class OpenTicket {
    <<interface>>
    +execute(input) Ticket
  }
  class OpenTicketUseCase {
    -repo: TicketRepository
    -notifier: Notifier
    +execute(input) Ticket
  }
  class TicketRepository {
    <<interface>>
    +create(draft) Ticket
  }
  class Notifier {
    <<interface>>
    +notify(event) void
  }
  class HttpTicketController {
    <<controller>>
    -openTicket: OpenTicket
    +post(req) Response
  }
  class PostgresTicketRepository {
    -pool: Pool
  }
  OpenTicket <|.. OpenTicketUseCase
  HttpTicketController "1" --> "1" OpenTicket : porta de entrada
  OpenTicketUseCase "1" --> "1" TicketRepository : porta de saída
  OpenTicketUseCase "1" --> "1" Notifier : porta de saída
  TicketRepository <|.. PostgresTicketRepository : adaptador
  style OpenTicket fill:#e5e7eb,stroke:#4b5563,color:#111827
  style OpenTicketUseCase fill:#bbf7d0,stroke:#15803d,color:#052e16
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Notifier fill:#e5e7eb,stroke:#4b5563,color:#111827
  style HttpTicketController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style PostgresTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

## Na prática

```text
src/
├── core/
│   ├── domain/ticket.ts           entidades e regras puras
│   ├── ports/ticket-repository.ts interfaces de saída
│   └── use-cases/open-ticket.ts   casos de uso (portas de entrada)
├── adapters/
│   ├── in/http/tickets-routes.ts
│   ├── in/queue/summary-consumer.ts
│   └── out/postgres/ticket-repository.ts
└── main.ts                        composição: liga adaptadores às portas
```

Regra verificável: nada em `core/` importa de `adapters/`, de `express` ou de `pg`.

```sh
npx depcruise src --include-only "^src" --validate .dependency-cruiser.cjs
```

1. Comece pelo caso de uso e pelo teste dele, com adaptadores em memória.
2. Escreva os adaptadores reais depois.
3. Configure uma regra automática (dependency-cruiser ou eslint `no-restricted-imports`) para o núcleo não importar infraestrutura.

> [!DICA]
> O TicketAtlas já está quase hexagonal: `domain/` e `services/` são o núcleo, `http/` e `repositories/` são adaptadores. Falta só tornar a regra de importação automática.

> [!ATENCAO]
> Para um CRUD simples, hexagonal completa é exagero. Use quando houver regra de negócio de verdade ou mais de uma forma de entrada e saída.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f11-hexagonal/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f11-hexagonal
```

## Erros comuns

- Núcleo importando tipos do ORM ou do framework.
- Porta com o formato do banco em vez do formato do domínio.
- Adaptador com regra de negócio.
- Camadas demais para um problema pequeno.

## Teste-se

1. Qual a diferença entre porta de entrada e porta de saída?
2. Onde fica a regra "só `open → in_progress`"?
3. Como verificar automaticamente que o núcleo está isolado?

## Para registrar no seu resumo

- Núcleo define portas; o mundo de fora pluga adaptadores.
- Entrada chama casos de uso; saída implementa interfaces.
- Dependências apontam para dentro, verificadas por ferramenta.

## Gabarito

1. A de entrada é o que o núcleo oferece (casos de uso chamados por HTTP, fila, testes); a de saída é o que o núcleo precisa (repositório, notificador), implementado por adaptadores.
2. No domínio, dentro do núcleo, sem depender de HTTP ou banco.
3. Com uma regra automática de dependências (dependency-cruiser ou `no-restricted-imports`) que falha se o núcleo importar adaptadores ou frameworks.
