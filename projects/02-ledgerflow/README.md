---
id: project-02-ledgerflow
title: LedgerFlow — carteira digital
unlockAfter: java-03
status: planned
estimatedHours: 300
prerequisites:
  - java-03
  - sql-04
---

# LedgerFlow — carteira digital

**Arquivo (opcional):** projeto em Java, fora da trilha principal desde o [ADR 0007](../../docs/adr/0007-ai-engineer-ts-python.md). Faça se quiser praticar Java e Spring em paralelo.

Projeto central do Forge (Fases 4–11). Um único sistema que cresce a cada fase:
começa como API Spring Boot com contas e transferências e termina como uma
plataforma financeira com front React, auditoria, mensageria e deploy GCP com
observabilidade. O consumidor NestJS é uma extensão. Automação e RAG são praticados no [TicketAtlas](../11-ticketatlas/README.md).

Por que este domínio: sistemas financeiros obrigam a resolver o que entrevistas
Java cobram — transações ACID, concorrência (duas transferências ao mesmo
tempo), idempotência (não cobrar duas vezes), auditoria e segurança.

> Este README é catálogo. Código, enunciados detalhados e testes de cada marco
> são criados quando a fase anterior estiver perto do fim. Nenhuma solução é
> fornecida antes da tentativa.

## Domínio

- **Cliente** — dono de uma ou mais contas.
- **Conta** — saldo em centavos (`long`), nunca negativo.
- **Transação** — depósito, saque ou transferência; imutável depois de criada.
- **Extrato** — histórico paginado por conta, com categoria.
- **Tarifa** — regra aplicada a operações (fixa ou percentual).

Invariantes que o sistema precisa garantir do M1 em diante:

1. Saldo nunca fica negativo.
2. Transferência é tudo-ou-nada: débito e crédito na mesma transação.
3. A mesma requisição repetida (mesma `Idempotency-Key`) não duplica o efeito.
4. Toda movimentação deixa registro auditável.

## Marcos

| Marco | Fase | Entrega | Gate |
|---|---|---|---|
| M1 | 4 | API Spring Boot: contas, depósito, saque, transferência e extrato paginado. JPA + Flyway + PostgreSQL. Erros com `ProblemDetail`. | Testes de integração com Testcontainers verdes; transferência concorrente não quebra o invariante 1. |
| M2 | 5 | Login com JWT, papéis (cliente/admin), senhas com BCrypt. Dockerfile multi-stage e Compose. Primeiro deploy. | Endpoint protegido recusa token inválido; `docker compose up` sobe tudo do zero. |
| M3 | 7 | Cache de saldo e rate limit com Redis; evento `TransferCompleted` publicado via outbox; consumidor idempotente. Kafka para o fluxo de eventos, RabbitMQ para tarefas. | Evento reprocessado não duplica efeito; queda do consumidor não perde mensagem. |
| M5 (extensão) | 9 | Microsserviço de notificações em NestJS consumindo eventos da fila. | Mesmo evento entregue duas vezes gera uma notificação só. |
| M6 | 10 | Pipeline GitHub Actions, deploy no GCP (Cloud Run + Cloud SQL), logs estruturados, métricas e traces. | Deploy automático a cada merge; um erro em produção é rastreável do log ao trace. |
| M7 | 11 | ADRs, diagramas C4, README de portfólio com demo e roteiro de apresentação para entrevista. | Explicar a arquitetura e defender três decisões sem consultar anotações. |

O front React (Fase 6) inclui: login, saldo, extrato com filtros e
tela de transferência.

## Telas

![Conta](../../docs/telas/ledgerflow-inicio.png)

![Transferir](../../docs/telas/ledgerflow-transferir.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  C([Cliente]) --> DP[Depositar]
  C --> SQ[Sacar]
  C --> TR[Transferir]
  C --> EX[Ver extrato paginado]
  TR --> K{Saldo suficiente?}
  K -- não --> RJ[422 e nada muda]
  A([Admin]) --> TF[Configurar tarifas]
  A --> AU[Consultar auditoria]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Customer {
    -id: UUID
    -name: String
    -email: String
    -passwordHash: String
    -role: Role
  }
  class Account {
    -id: UUID
    -balanceCents: long
    -version: long
    +debit(long cents) void
    +credit(long cents) void
  }
  class Transaction {
    <<abstract>>
    -id: UUID
    -amountCents: long
    -at: Instant
    -idempotencyKey: String
  }
  class Deposit
  class Withdrawal
  class Transfer {
    -fromAccount: UUID
    -toAccount: UUID
  }
  class Fee {
    <<interface>>
    +apply(Transaction t) long
  }
  class FixedFee {
    -cents: long
  }
  class PercentFee {
    -rate: BigDecimal
  }
  class AuditLog {
    -actor: String
    -action: String
    -at: Instant
  }
  Customer "1" --> "1..*" Account : possui
  Account "1" --> "0..*" Transaction : movimentações
  Transaction <|-- Deposit
  Transaction <|-- Withdrawal
  Transaction <|-- Transfer
  Fee <|.. FixedFee
  Fee <|.. PercentFee
  Transaction ..> Fee : tarifa
  Transaction "1" --> "1" AuditLog : registra
  style Customer fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Account fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Transaction fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Deposit fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Withdrawal fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Transfer fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Fee fill:#e5e7eb,stroke:#4b5563,color:#111827
  style FixedFee fill:#bbf7d0,stroke:#15803d,color:#052e16
  style PercentFee fill:#bbf7d0,stroke:#15803d,color:#052e16
  style AuditLog fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Transferência tudo-ou-nada

```mermaid
sequenceDiagram
  autonumber
  actor C as Cliente
  participant API as TransferController
  participant S as TransferService (@Transactional)
  participant DB as PostgreSQL
  C->>API: POST /transfers + Idempotency-Key
  API->>S: transfer(from, to, cents, key)
  S->>DB: chave já usada?
  alt repetida
    S-->>API: resposta original
  else nova
    S->>DB: SELECT contas FOR UPDATE (ordem por id, evita deadlock)
    S->>S: from.debit(cents) e to.credit(cents)
    S->>DB: UPDATE contas, INSERT transaction, INSERT audit, INSERT outbox
    S-->>API: 201
  end
  API-->>C: resposta
```

### Banco de dados (ER)

```mermaid
erDiagram
  CUSTOMERS ||--o{ ACCOUNTS : possui
  ACCOUNTS ||--o{ TRANSACTIONS : origem
  ACCOUNTS |o--o{ TRANSACTIONS : destino
  TRANSACTIONS ||--|| AUDIT_LOG : registra
  FEES |o--o{ TRANSACTIONS : tarifa
  CUSTOMERS {
    uuid id PK
    text email UK
    text password_hash "obrigatório"
    text role "customer | admin"
  }
  ACCOUNTS {
    uuid id PK
    uuid customer_id FK
    bigint balance_cents "CHECK >= 0"
    bigint version "lock otimista"
  }
  TRANSACTIONS {
    uuid id PK
    text type "deposit | withdrawal | transfer"
    uuid from_account FK
    uuid to_account FK
    bigint amount_cents "CHECK > 0"
    text idempotency_key UK
    timestamptz at
  }
  FEES {
    int id PK
    text kind "fixed | percent"
    numeric value
  }
  AUDIT_LOG {
    bigint id PK
    uuid transaction_id FK
    text actor
    text action
    timestamptz at
  }
```

### Estrutura de pastas

```text
ledgerflow/
├── api/src/main/java/dev/forge/ledger/
│   ├── accounts/       Account, depósito, saque, extrato
│   ├── transfers/      Transfer, idempotência, serviço transacional
│   ├── fees/           Fee e implementações
│   ├── security/       login, JWT, papéis
│   ├── audit/          AuditLog
│   └── shared/         ProblemDetail, config, outbox
├── api/src/main/resources/db/migration/   Flyway
├── web/                React + TypeScript + Vite
├── notifier/           extensão NestJS (consumidor de eventos)
└── compose.yaml
```

## Passo a passo

### Passo 1 · Criar a API

```sh
mkdir ledgerflow && cd ledgerflow && git init
curl https://start.spring.io/starter.zip -d javaVersion=21 -d groupId=dev.forge -d artifactId=api -d dependencies=web,data-jpa,validation,postgresql,flyway,security,actuator,testcontainers -o api.zip
tar -xf api.zip -C api
```

### Passo 2 · M1 em detalhe

1. `V1__accounts.sql` com `CHECK (balance_cents >= 0)`.
2. Teste de integração: duas transferências concorrentes da mesma conta, saldo final correto.
3. `Idempotency-Key` com tabela própria e índice único.
4. Erros como `ProblemDetail` (422 saldo insuficiente, 409 chave reutilizada com corpo diferente).
5. **Pronto quando:** Testcontainers verde e invariante 1 preservado sob concorrência.

Os marcos M2 a M7 seguem a tabela de marcos acima.

## Stack-alvo

Java 21+, Spring Boot 3, Spring Data JPA, Spring Security, PostgreSQL, Flyway,
JUnit 5, Mockito, Testcontainers, Redis, Kafka, RabbitMQ,
React + TypeScript + Vite, NestJS, Docker, GitHub Actions, GCP.

## Problema, requisitos e execução

Um usuário precisa movimentar fundos sintéticos, consultar extrato e entender
o resultado de uma tentativa repetida. Use Java 21+, Spring Boot, JPA,
PostgreSQL e Flyway para praticar limites transacionais e schema versionado.
React oferece uma segunda demonstração fullstack. Os pré-requisitos acima são
recomendações para começar no nível 1; a evolução financeira chega ao nível 3.

- **História e tarefa técnica** — como titular, quero transferir com recibo
  auditável. Modele a chave idempotente por solicitante e teste a atomicidade.
- **Requisitos não funcionais** — valores exatos em centavos, trilha auditável
  e latência medida sob concorrência com perfil documentado.
- **Modelo inicial** — Cliente 1:N Conta. Transferência tem lançamentos
  correlacionados; cada lançamento pertence a uma conta.

```mermaid
flowchart LR
  UI[React] --> API[Spring Boot]
  API --> DB[(PostgreSQL: contas, lançamentos e outbox)]
  DB --> Consumer[Publicação e consumo assíncrono]
```

- **Casos de erro** — saldo insuficiente, conta indisponível, mesma chave
  com payload diferente, requisições simultâneas e falha após persistência.
- **Testes** — JUnit para invariantes e Testcontainers para constraints,
  isolamento, rollback, idempotência e reconciliação. Exercite o fluxo React.
- **Segurança** — autorização por titular, dados sintéticos, menor privilégio
  e logs sem token ou dado financeiro sensível.
- **Execução local** — o marco M2 deve documentar Compose para API e banco,
  configuração e migrations; acrescente a UI e o broker nos marcos que os usam.

## Desafio e aceitação

- [ ] Concorrência preserva saldo, débito/crédito conciliam e replay tem efeito único.
- [ ] Uma falha entre etapas deixa evidência rastreável e recuperação testada.
- [ ] Compose e testes funcionam em ambiente limpo.
- [ ] README em inglês inclui OpenAPI, diagrama, ADRs, demo e relatório de carga.
- [ ] A [rubrica](../README.md#rubrica-por-projeto) tem evidência por eixo e
  uma defesa de decisões sem IA.

Desafio individual: reconcilie o estado após interrupção da publicação e
defenda o limite entre o ledger local e um efeito externo. Em entrevista,
explique por que a idempotência do endpoint difere da do consumidor. Como
melhoria opcional, compare compensação por Saga para um efeito externo com
a transação local do ledger e documente quando a complexidade compensa.

## Primeiras entregas

Comece Java no dia 68. Pratique rollback e concorrência antes de publicar.
Nos dias 237–246, use Jenkins para validar testes Maven, gerar uma imagem por
commit e ensaiar rollback local. Nos dias 260–266, compare Spring AI com o
RAG do TicketAtlas em um laboratório com guias sintéticos e experimente um
job de reconciliação. Calcule os valores no Java e use IA para redigir o resumo.
Consulte a [matriz de cursos](../../docs/curriculum/course-matrix.md).

## Laboratórios do núcleo anual

Spring Security local e OIDC com Keycloak nos dias 335–355. Avalie a extração
de um consumidor NestJS e teste autorização por serviço, contratos e falhas
nos dias 356–390. Integre GitHub Actions e operação GCP nos dias 391–404.
[Critérios e dependências](../../docs/curriculum/professional-year.md#laboratórios-planejados).
