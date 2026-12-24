---
id: project-09-realtime-logistics
title: Logística em Tempo Real
status: planned
trail: true
estimatedHours: 95
unlockAfter: null
---

# Logística em Tempo Real

**Na trilha:** Pausado. O desenho foi substituído pelo [RotaViva](../16-rotaviva/README.md), que fica depois da Etapa 4.

## Negócio e problema

Uma operação de entregas precisa encontrar entregadores próximos e acompanhar status.

## Stack

NestJS em TypeScript, Kafka, Redis GEO e WebSocket; React opcional para visualizar a operação.

## Requisitos

- Funcionais — Receber localização, buscar proximidade e transmitir mudanças de status.
- Não funcionais — Definir limites de atraso, desconexão e volume de conexões a partir de um perfil de carga.
- História e tarefa técnica — Como despachante, quero ver posições recentes; modele timestamps e reconexão.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  E([Entregador]) --> L[Enviar localização a cada 5 s]
  D([Despachante]) --> M[Ver posições no mapa em tempo real]
  D --> P[Buscar entregadores num raio]
  D --> A[Atribuir entrega]
  E --> S[Atualizar status da entrega]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Courier {
    +id: string
    +name: string
    +status: CourierStatus
  }
  class CourierStatus {
    <<enumeration>>
    offline
    available
    busy
  }
  class LocationPing {
    <<type>>
    +courierId: string
    +lat: number
    +lon: number
    +measuredAt: Date
    +receivedAt: Date
  }
  class Delivery {
    +id: string
    +status: DeliveryStatus
    +address: string
    +assign(courier) void
    +advance(next) void
  }
  class DeliveryStatus {
    <<enumeration>>
    created
    assigned
    picked_up
    delivered
  }
  class GeoProjection {
    +update(ping) void
    +nearby(lat, lon, radiusKm) Courier[]
  }
  class Subscription {
    +socketId: string
    +region: string
    +lastSeen: Date
  }
  Courier --> CourierStatus
  Courier "1" --> "0..*" LocationPing : envia
  Delivery "0..*" --> "0..1" Courier : atribuída a
  Delivery --> DeliveryStatus
  GeoProjection ..> LocationPing : consome
  Subscription ..> GeoProjection : recebe mudanças
  style Courier fill:#bbf7d0,stroke:#15803d,color:#052e16
  style CourierStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style LocationPing fill:#fef9c3,stroke:#a16207,color:#422006
  style Delivery fill:#bbf7d0,stroke:#15803d,color:#052e16
  style DeliveryStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style GeoProjection fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style Subscription fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Arquitetura

```mermaid
flowchart LR
  APP[App do entregador] -->|HTTP| ING[ingestion · NestJS]
  ING -->|valida e carimba receivedAt| K[(Kafka · locations)]
  K --> PRJ[projection · worker Node]
  PRJ --> R[(Redis GEO · GEOADD e GEOSEARCH)]
  PRJ -->|Redis pub/sub| GW[gateway · WebSocket]
  GW --> PAINEL[Painel React com mapa]
  PAINEL -. reconecta com lastSeen .-> GW
```

### Estrutura de pastas

```text
realtime-logistics/
├── apps/ingestion/    NestJS: recebe pings, valida com Zod, publica no Kafka
├── apps/projection/   consome, atualiza Redis GEO, publica mudanças
├── apps/gateway/      WebSocket (NestJS @WebSocketGateway), assinaturas por região
├── apps/panel/        React + Vite com mapa (Leaflet)
├── load/              scripts k6 com o perfil de carga
└── docs/              limites de atraso, reconexão e capacidade
```

## Passo a passo

### Passo 1 · Infra e projetos

```sh
mkdir realtime-logistics && cd realtime-logistics && git init
npm init -y && npm pkg set private=true workspaces[0]="apps/*"
npx @nestjs/cli new apps/ingestion --package-manager npm --skip-git
npx @nestjs/cli new apps/gateway --package-manager npm --skip-git
npm install @nestjs/websockets @nestjs/platform-socket.io ioredis --workspace apps/gateway
docker run -d --name redis -p 6379:6379 redis:7
redis-cli GEOADD couriers -38.50 -12.97 c1
redis-cli GEOSEARCH couriers FROMLONLAT -38.50 -12.97 BYRADIUS 2 km WITHDIST
```

### Passo 2 · Marcos

| Marco | Faça | Pronto quando |
|---|---|---|
| Ingestão e projeção | pings no Kafka, Redis GEO atualizado | busca por raio devolve os mais próximos |
| Ordem e atraso | descartar ping mais velho que o último | ping atrasado não volta o entregador no mapa |
| Tempo real | gateway WebSocket por região | painel recebe a mudança em menos de 1 s localmente |
| Reconexão | cliente reenvia `lastSeen` e recebe o estado atual | derrubar a rede não deixa o painel errado |
| Carga | k6 com N entregadores | limites medidos e registrados |

## Marcos

Ingestão/projeção → reconexão → instrumentação → teste de carga; separar processos com justificativa.

Entregue cada marco em um PR com um caso de aceitação executável. Demonstre a
mudança e registre uma decisão antes de iniciar o próximo marco.

## Desafio e casos de erro

- Desafio individual — Compare Redis Pub/Sub com Streams para consumidores desconectados.
- Casos a verificar — GPS fora de ordem, posição expirada, conexão lenta e partição indisponível.

## Testes, segurança e ambiente local

- Testes — Testar reconexão, posição obsoleta, k6 e propagação de trace.
- Segurança — Autorizar assinatura por entrega, usar posições sintéticas e definir retenção.
- Execução local — Compose com broker, Redis, serviços e gerador de eventos.

## Aceitação e conclusão

- [ ] Cliente reconectado recupera estado coerente; mensagens antigas não revertem posições; relatório mede atraso.
- [ ] Um ambiente limpo reproduz a execução e os testes documentados.
- [ ] Os casos de erro têm evidência e o estudante defendeu uma decisão sem IA.
- [ ] Artefatos de portfólio foram revisados e a rubrica preenchida.

Use a [rubrica do Forge](../README.md#rubrica-por-projeto) com os requisitos e
critérios acima.

## Entrevista, extensão e portfólio

- Entrevista — O que muda quando a entrega de localização é mais rápida que o consumo?
- Extensão opcional — Comparar backpressure por descarte e por buffer limitado.
- Portfólio — Diagrama temporal, demo sintética e relatório de carga.

Brief de catálogo. Código inicial, exercícios e testes serão materializados
perto da prática.
