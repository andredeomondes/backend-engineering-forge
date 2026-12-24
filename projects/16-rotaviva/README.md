---
id: project-16-rotaviva
title: RotaViva · replanejamento de entregas
status: planned
trail: true
estimatedHours: 150
unlockAfter: null
---

# RotaViva · replanejamento de entregas

**Na trilha:** opcional, depois da plate.ia · alternativa, se as vagas pedirem tempo real. Cerca de 150 h com agentes de código, com todas as partes. Substitui o desenho da Logística (09).

## Problema e usuário

O despachante de uma pequena transportadora refaz a rota à mão quando algo atrasa. Ele
escreve "a Ana só pode receber depois das 14h" e espera um plano novo.

**Métrica de sucesso:** plano válido em segundos, melhor que uma regra simples, sempre
com aprovação do despachante.

**A ideia central:** o modelo de linguagem só traduz o pedido em restrição. Quem decide
a rota é um otimizador.

## O que há de avançado

- Eventos fora de ordem e repetidos.
- Otimização com capacidade e horário.
- Fronteira clara entre modelo de linguagem e algoritmo.
- Simulador para medir sem depender do mundo real.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  D([Despachante]) --> T[Escrever uma mudança]
  T --> R[Conferir a restrição entendida]
  R --> P[Receber plano novo] --> A[Aprovar]
  S([Simulador]) --> E[Enviar posição e atraso]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Vehicle {
    +id: string
    +capacity: number
  }
  class Delivery {
    +id: string
    +demand: number
    +windowStart: Date
    +windowEnd: Date
    +status: DeliveryStatus
  }
  class DeliveryStatus {
    <<enumeration>>
    pending
    en_route
    delivered
    late
  }
  class FleetEvent {
    <<type>>
    +eventId: string
    +vehicleId: string
    +type: string
    +occurredAt: Date
    +receivedAt: Date
  }
  class Constraint {
    <<value>>
    +kind: string
    +target: string
    +value: string
  }
  class Plan {
    +version: number
    +approved: boolean
    +totalMinutes: number
  }
  class Stop {
    +order: number
    +eta: Date
  }
  class Optimizer {
    <<service>>
    +solve(deliveries, vehicles, constraints) Plan
  }
  Delivery --> DeliveryStatus
  Plan "1" *-- "0..*" Stop
  Stop "1" --> "1" Delivery
  Plan "1" --> "0..*" Vehicle
  Optimizer ..> Constraint : respeita
  Optimizer ..> Plan : propõe
  FleetEvent "0..*" --> "1" Vehicle
  style Vehicle fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Delivery fill:#bbf7d0,stroke:#15803d,color:#052e16
  style DeliveryStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style FleetEvent fill:#fef9c3,stroke:#a16207,color:#422006
  style Constraint fill:#fef9c3,stroke:#a16207,color:#422006
  style Plan fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Stop fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Optimizer fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Arquitetura

```mermaid
flowchart LR
  SIM[Simulador] --> K[(Kafka por veículo)] --> ST[Estado da frota]
  ST --> RG[(Redis GEO)]
  MSG[Pedido em português] --> LLM[Tradução para restrição] --> VAL{Schema válido?}
  VAL -- sim --> OPT[OR-Tools]
  VAL -- não --> ASK[Perguntar de novo]
  ST --> OPT --> PROP[Proposta] --> APR[Aprovação]
```

### Banco de dados (ER)

```mermaid
erDiagram
  VEHICLES ||--o{ PLAN_STOPS : percorre
  PLANS ||--|{ PLAN_STOPS : contem
  DELIVERIES ||--o{ PLAN_STOPS : atendida
  VEHICLES {
    text id PK
    int capacity
  }
  DELIVERIES {
    uuid id PK
    int demand
    timestamptz window_start
    timestamptz window_end
  }
  PLANS {
    uuid id PK
    int version
    boolean approved
  }
  PLAN_STOPS {
    uuid plan_id FK
    uuid delivery_id FK
    int position
  }
```

Use PostgreSQL para planos e entregas, e Redis só para a posição atual.

### Estrutura de pastas

```text
rotaviva/
├── apps/api/            NestJS: planos, aprovação e painel
├── apps/web/            React: mapa e comparação de planos
├── services/optimizer/  Python com OR-Tools
├── services/state/      consome eventos e monta o estado
├── simulator/           eventos com atraso, repetição e ordem trocada
└── evals/               30 cenários e 40 pedidos em português
```

## O aplicativo completo

Este projeto só conta como projeto final se tiver todas as partes abaixo. É a mesma lista do
[NotaCerta](../13-notacerta/README.md#tudo-o-que-você-estudou-está-aqui), que mostra onde entra cada fase da trilha.
Com todas elas, conte cerca de 150 h. As horas dos marcos abaixo cobrem só o núcleo.

| Parte | Aqui |
|---|---|
| Telas | mapa simples, plano antes e depois, restrição entendida e aprovação |
| Empresas e papéis | despachante, motorista e gestor, por transportadora |
| RAG com fonte | regras de entrega e contratos dos clientes, citadas no plano |
| Agente e aprovação | traduz o pedido em restrição e propõe; o otimizador decide, e a pessoa aprova |
| Guardrails e dados | endereço e telefone mascarados antes do provedor |
| Avaliação | 40 pedidos com a restrição certa e 30 cenários de rota |
| Observabilidade e custo | tempo do replanejamento e custo por pedido |
| Filas e eventos | é o centro do produto: posições repetidas e fora de ordem |
| Operação | teste de carga, alerta de atraso e volta de versão |

![Tela principal](../../docs/telas/rotaviva-plano.png)

![Rota no mapa](../../docs/telas/rotaviva-mapa.png)

![Tela do motorista](../../docs/telas/rotaviva-motorista.png)

## Passo a passo

### Passo 0 · Núcleo com testes

Comece por [`comece/`](comece/): estado da frota e conferência do plano. Os testes estão prontos e falhando.

```sh
node --test projects/16-rotaviva/comece/frota.test.ts
```

### Passo 1 · Simulador e regra simples

```sh
mkdir rotaviva && cd rotaviva && git init
mkdir -p apps/api apps/web services/optimizer services/state simulator evals
```

Antes do otimizador, escreva a regra "vá sempre à entrega mais próxima". Ela é a base de
comparação.

### Passo 2 · Marcos

| # | Marco | Pronto quando | Horas |
|---|---|---|---|
| 1 | Estado da frota | eventos embaralhados produzem o mesmo estado final | 18 |
| 2 | Plano válido | nenhum plano viola capacidade ou horário | 16 |
| 3 | Plano melhor | supera a regra simples, em média, em 30 cenários | 14 |
| 4 | Pedido em português | 90% de 40 pedidos viram a restrição correta | 14 |
| 5 | Operação | replaneja 50 entregas em até 10 s e só muda com aprovação | 18 |

### Passo 3 · Tempo do evento

Guarde quando aconteceu e quando chegou. O estado usa o primeiro. O segundo mostra o atraso
da rede.

## Quem escreve o quê

O projeto usa agentes de código no nível L4. O agente só escreve o que você já fez
sozinho e sabe reprovar.

- **Você, sem IA:** o tratamento de ordem, as restrições do otimizador, os cenários e os pedidos de avaliação.
- **Claude Code, Codex ou ChatGPT, com seu plano aprovado:** mapa, telas, simulador básico e gráficos.
- **Todo marco termina** com uma mudança pequena feita sem IA e uma explicação de 5 minutos.

## O que você reaproveita

| Aprendido em | Onde aparece aqui |
|---|---|
| API e banco | API, tempo e banco |
| Filas e tela | Redis, React e saída estruturada |
| RAG e evals | serviço Python e evals |
| Agente e operação | Kafka, aprovação e observabilidade |

## Dados, limites e riscos

- Localização de motorista é dado pessoal. Use só o simulador.
- Use instâncias acadêmicas de roteamento e confira a licença.
- O modelo nunca altera a rota diretamente.
- Quando não existir plano possível, o sistema explica qual restrição impede.

## Entrevista e portfólio

- **Frase central:** "sei quando não usar um LLM".
- **Pergunta provável:** o que acontece se a posição das 10h05 chegar depois da das 10h10?
- **Mostre:** o mesmo dia simulado com a regra simples e com o otimizador.

O núcleo em `comece/` já tem testes. O resto do código nasce no repositório próprio do projeto. Use a [rubrica do Forge](../README.md#rubrica-por-projeto).
