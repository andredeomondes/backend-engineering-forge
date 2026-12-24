---
id: project-06-booking-saas
title: SaaS de Agendamentos
status: planned
trail: true
estimatedHours: 105
unlockAfter: null
---

# SaaS de Agendamentos

**Na trilha:** Pausado · aprofundamento opcional. Não faz parte das quatro etapas.

## Negócio e problema

Um prestador de serviços precisa receber reservas e evitar sobreposição entre atendimentos.

## Stack

NestJS, PostgreSQL e Next.js, tudo em TypeScript, para integrar um fluxo comercial de ponta a ponta.

## Requisitos

- Funcionais — Publicar disponibilidade, agendar, cancelar e administrar a agenda.
- Não funcionais — Fuso horário explícito, isolamento por organização e interface funcional no celular.
- História e tarefa técnica — Como cliente, quero reservar um horário; como administrador, quero limitar acesso à minha agenda.

## Telas

![Escolher horário](../../docs/telas/agendamentos-inicio.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  P([Prestador]) --> D[Publicar disponibilidade]
  P --> G[Ver e gerenciar agenda]
  C([Cliente]) --> H[Ver horários livres]
  C --> R[Reservar horário]
  R --> X{Horário ainda livre?}
  X -- não --> N[Recusa: outra pessoa reservou]
  C --> CA[Cancelar reserva]
  A([Admin da organização]) --> U[Convidar membros e limitar acesso]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Organization {
    +id: string
    +name: string
    +timezone: string
  }
  class Member {
    +id: string
    +email: string
    +role: Role
  }
  class Resource {
    +id: string
    +name: string
    +slotMinutes: number
  }
  class Availability {
    +weekday: number
    +start: string
    +end: string
  }
  class Booking {
    +id: string
    +startsAt: Date
    +endsAt: Date
    +status: BookingStatus
    +customerEmail: string
    +overlaps(other) boolean
    +cancel() void
  }
  class BookingStatus {
    <<enumeration>>
    confirmed
    cancelled
  }
  class Role {
    <<enumeration>>
    owner
    staff
  }
  Organization "1" *-- "0..*" Member
  Organization "1" *-- "0..*" Resource
  Resource "1" *-- "0..*" Availability : janelas
  Resource "1" --> "0..*" Booking : reservas
  Booking --> BookingStatus
  Member --> Role
  style Organization fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Member fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Resource fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Availability fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Booking fill:#bbf7d0,stroke:#15803d,color:#052e16
  style BookingStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style Role fill:#fef9c3,stroke:#a16207,color:#422006
```

### Evitar reserva sobreposta

A regra fica no banco com uma **exclusion constraint**: duas reservas
confirmadas do mesmo recurso não podem ter intervalos que se cruzam.

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;
ALTER TABLE bookings ADD CONSTRAINT no_overlap
  EXCLUDE USING gist (resource_id WITH =, tstzrange(starts_at, ends_at) WITH &&)
  WHERE (status = 'confirmed');
```

```mermaid
sequenceDiagram
  actor A as Cliente A
  actor B as Cliente B
  participant API as API NestJS
  participant DB as PostgreSQL
  A->>API: POST /bookings 10:00
  B->>API: POST /bookings 10:00
  API->>DB: INSERT (A)
  API->>DB: INSERT (B)
  DB-->>API: A ok
  DB-->>API: B viola no_overlap
  API-->>A: 201
  API-->>B: 409 horário indisponível
```

### Banco de dados (ER)

```mermaid
erDiagram
  ORGANIZATIONS ||--o{ MEMBERS : tem
  ORGANIZATIONS ||--o{ RESOURCES : oferece
  RESOURCES ||--o{ AVAILABILITY : janelas
  RESOURCES ||--o{ BOOKINGS : reservas
  ORGANIZATIONS {
    uuid id PK
    text name
    text timezone "ex.: America/Bahia"
  }
  MEMBERS {
    uuid id PK
    uuid organization_id FK
    text email
    text role "owner | staff"
  }
  RESOURCES {
    uuid id PK
    uuid organization_id FK
    text name
    int slot_minutes
  }
  AVAILABILITY {
    uuid resource_id FK
    int weekday "0 a 6"
    time start_time
    time end_time
  }
  BOOKINGS {
    uuid id PK
    uuid resource_id FK
    timestamptz starts_at
    timestamptz ends_at
    text status "confirmed | cancelled"
    text customer_email
  }
```

### Estrutura de pastas

```text
booking-saas/
├── api/                  NestJS
│   └── src/
│       ├── organizations/   tenant, membros, papéis (guard por organização)
│       ├── resources/       recursos e disponibilidade
│       ├── bookings/        reservas, regra de sobreposição, horários livres
│       └── common/          fuso horário, erros, config
├── web/                  Next.js: página pública de reserva e painel do prestador
├── packages/contracts/   schemas Zod usados pela API e pelo front
└── compose.yaml          postgres
```

## Passo a passo

### Passo 1 · Criar API e front

```sh
mkdir booking-saas && cd booking-saas && git init
npm init -y && npm pkg set private=true workspaces[0]="api" workspaces[1]="web" workspaces[2]="packages/*"
npx @nestjs/cli new api --package-manager npm --skip-git
npx create-next-app@latest web --ts --app --eslint
mkdir -p packages/contracts
```

### Passo 2 · Marcos

| Marco | Faça | Pronto quando |
|---|---|---|
| Agenda | organização, recurso, disponibilidade e horários livres calculados no fuso da organização | teste com horário de verão e fuso diferente do servidor |
| Reserva concorrente | exclusion constraint + 409 | teste com duas reservas paralelas: só uma passa |
| Painel | Next.js com login e agenda da semana | prestador vê só a própria organização |
| Deploy | Compose, variáveis de ambiente e seed | ambiente limpo sobe e reserva funciona |

Guarde todo horário em UTC (`timestamptz`) e converta só na borda (API e tela).

## Marcos

Agenda → reserva concorrente → painel → deploy e entrega ao cliente.

Entregue cada marco em um PR com um caso de aceitação executável. Demonstre a
mudança e registre uma decisão antes de iniciar o próximo marco.

## Desafio e casos de erro

- Desafio individual — Remarcar uma reserva sob concorrência.
- Casos a verificar — Horário ambíguo, cancelamento repetido e duas reservas sobrepostas.

## Testes, segurança e ambiente local

- Testes — Testcontainers com concorrência e teste ponta a ponta do fluxo com React.
- Segurança — Verificar autorização entre organizações, proteger credenciais e limitar dados pessoais.
- Execução local — Compose para API, banco e UI; demo na AWS quando viável.

## Aceitação e conclusão

- [ ] Duas reservas incompatíveis produzem um único sucesso; usuário de outra organização perde acesso ao recurso.
- [ ] Um ambiente limpo reproduz a execução e os testes documentados.
- [ ] Os casos de erro têm evidência e o estudante defendeu uma decisão sem IA.
- [ ] Artefatos de portfólio foram revisados e a rubrica preenchida.

Use a [rubrica do Forge](../README.md#rubrica-por-projeto) com os requisitos e
critérios acima.

## Entrevista, extensão e portfólio

- Entrevista — Como garantir exclusão mútua sem travar a agenda inteira?
- Extensão opcional — Lembretes e exportação de calendário.
- Portfólio — README em inglês, demo, roteiro de entrega e vídeo curto do fluxo.

Brief de catálogo. Código inicial, exercícios e testes serão materializados
perto da prática.
