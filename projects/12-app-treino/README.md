---
id: project-12-app-treino
title: App de treino — agente pessoal ponta a ponta
status: planned
trail: true
estimatedHours: 120
unlockAfter: null
---

# App de treino

Projeto **pausado** desde o [ADR 0011](../../docs/adr/0011-quatro-etapas-por-projetos.md): MCP e aprovação já estão no TicketAtlas.
Um usuário conversa com um agente que conhece os treinos dele, lembra do
histórico e consulta as regras do treino por MCP. Junta TS e Python num
sistema só e é o projeto de system design do portfólio. Repositório público
próprio (`app-treino`), criado no início da estação.

```
Frontend (Next.js)        app do usuário: login, chat do agente, painel
   ↓
API (TS)                  expõe o agente
   ↓
Agente (Python)  ──────── Redis (memória curta) · Mem0 (memória longa)
   ↓
MCP server (TS)           tools sobre as regras
   ↓
API de regras (NestJS)    regras do treino
   ↓
PostgreSQL                treinos · usuários
```

## Telas

![Hoje](../../docs/telas/treino-inicio.png)

![Agente](../../docs/telas/treino-agente.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  A([Atleta]) --> L[Entrar e ver o painel]
  A --> C[Conversar com o agente]
  A --> R[Registrar treino feito]
  A --> P[Pedir plano da semana]
  A --> E[Pedir para esquecer uma preferência]
  C --> T{{Agente consulta regras por MCP}}
  Adm([Treinador]) --> RG[Cadastrar regras e exercícios]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Tenant {
    +id: String
    +name: String
    +plan: Plan
  }
  class User {
    <<abstract>>
    +id: String
    +email: String
    +name: String
    +createdAt: Date
  }
  class Athlete {
    +goal: Goal
    +level: Level
    +weeklySessions: int
  }
  class Coach {
    +specialties: String[]
  }
  class Exercise {
    +id: String
    +name: String
    +muscle: MuscleGroup
    +equipment: Equipment[]
  }
  class WorkoutPlan {
    +id: String
    +weekStart: Date
    +String: generatedBy
  }
  class Session {
    +id: String
    +date: Date
    +durationMin: int
    +rpe: int
  }
  class SetEntry {
    +reps: int
    +loadKg: float
    +restSec: int
  }
  class Rule {
    +id: String
    +description: String
    +check(plan) Violation[]
  }
  class Conversation {
    +id: String
    +shortMemory: Message[]
  }
  class Preference {
    +key: String
    +value: String
    +rememberedAt: Date
  }
  User <|-- Athlete
  User <|-- Coach
  Tenant "1" *-- "0..*" User : isolamento
  Coach "1" --> "0..*" Rule : define
  Athlete "1" --> "0..*" WorkoutPlan : recebe
  WorkoutPlan "1" *-- "0..*" Session : contém
  Session "1" *-- "0..*" SetEntry : séries
  SetEntry "0..*" --> "1" Exercise : de
  Athlete "1" --> "0..*" Conversation : conversa
  Athlete "1" --> "0..*" Preference : memória longa
  Rule ..> WorkoutPlan : valida
  style Tenant fill:#bbf7d0,stroke:#15803d,color:#052e16
  style User fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Athlete fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Coach fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Exercise fill:#bbf7d0,stroke:#15803d,color:#052e16
  style WorkoutPlan fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Session fill:#bbf7d0,stroke:#15803d,color:#052e16
  style SetEntry fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Rule fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Conversation fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Preference fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Arquitetura

```mermaid
flowchart TB
  W[Next.js · login, chat, painel] -->|HTTPS| API[API TS · BFF]
  API --> AG[Agente Python · LangGraph]
  AG --> RD[(Redis · memória curta)]
  AG --> M0[(Mem0 · memória longa)]
  AG -->|tools| MCP[Servidor MCP · TS]
  MCP --> RULES[API de regras · NestJS]
  RULES --> PG[(PostgreSQL · treinos e usuários)]
  AG --> GW[AI Gateway · fallback, cache, orçamento]
  GW --> LLM1[Provedor A]
  GW --> LLM2[Provedor B]
```

### Fluxo principal: pedir o plano da semana

```mermaid
sequenceDiagram
  autonumber
  actor A as Atleta
  participant W as Next.js
  participant API as API TS
  participant AG as Agente
  participant MCP as MCP server
  participant R as API de regras
  A->>W: "monta meu treino da semana"
  W->>API: POST /chat (sessão)
  API->>AG: mensagem + tenant + userId
  AG->>AG: lê memória curta (Redis) e longa (Mem0)
  AG->>MCP: tool list_exercises(goal, equipment)
  MCP->>R: GET /exercises?...
  R-->>MCP: exercícios
  AG->>MCP: tool validate_plan(plan)
  MCP->>R: POST /plans/validate
  R-->>MCP: violações
  AG-->>API: plano + explicação + fontes
  API-->>W: stream da resposta
```

### Banco de dados (ER)

```mermaid
erDiagram
  TENANTS ||--o{ USERS : isola
  USERS ||--o{ WORKOUT_PLANS : recebe
  WORKOUT_PLANS ||--|{ SESSIONS : contem
  SESSIONS ||--|{ SET_ENTRIES : series
  EXERCISES ||--o{ SET_ENTRIES : de
  USERS ||--o{ RULES : define
  USERS ||--o{ PREFERENCES : memoria
  TENANTS {
    uuid id PK
    text name
    text plan
  }
  USERS {
    uuid id PK
    uuid tenant_id FK
    text email UK
    text kind "athlete | coach"
    text goal
  }
  EXERCISES {
    uuid id PK
    uuid tenant_id FK
    text name
    text muscle_group
  }
  WORKOUT_PLANS {
    uuid id PK
    uuid tenant_id FK
    uuid athlete_id FK
    date week_start
  }
  SESSIONS {
    uuid id PK
    uuid plan_id FK
    date date
    int duration_min
    int rpe "1 a 10"
  }
  SET_ENTRIES {
    uuid session_id FK
    uuid exercise_id FK
    int reps
    numeric load_kg
  }
  RULES {
    uuid id PK
    uuid coach_id FK
    text description
  }
  PREFERENCES {
    uuid id PK
    uuid user_id FK
    text key
    text value
    timestamptz remembered_at
  }
```

### Estrutura de pastas (monorepo)

```text
app-treino/
├── apps/
│   ├── web/              Next.js (App Router): login, chat e painel
│   ├── api/              BFF em TS: autenticação, sessão e proxy para o agente
│   ├── rules/            NestJS: regras, exercícios, planos (PostgreSQL)
│   └── mcp/              servidor MCP em TS: tools que chamam a API de regras
├── agent/                Python: LangGraph, memória, AI Gateway, evals (pytest)
├── packages/contracts/   tipos e schemas Zod compartilhados (TS) + JSON Schema para o Python
├── infra/                Terraform (AWS), docker-compose.yml para o ambiente local
└── docs/                 ADRs, system design, LGPD
```

| Pasta | Responsabilidade | Não faz |
|---|---|---|
| `apps/rules` | dono dos dados de treino e das regras | conversar com LLM |
| `apps/mcp` | expõe regras como tools validadas | guardar estado |
| `agent/` | raciocínio, memória e escolha de tools | acessar o banco direto |
| `apps/api` | sessão, tenant e limites de uso | regra de treino |
| `packages/contracts` | contrato único entre TS e Python | lógica |

## Passo a passo

### Passo 1 · Criar o monorepo

```sh
mkdir app-treino
cd app-treino
git init
npm init -y
npm pkg set private=true workspaces[0]="apps/*" workspaces[1]="packages/*"
npx create-next-app@latest apps/web --ts --eslint --app --src-dir --no-tailwind
npm install -g @nestjs/cli
nest new apps/rules --package-manager npm --skip-git
mkdir -p apps/api apps/mcp packages/contracts agent infra docs
```

Python do agente, com ambiente isolado:

```sh
cd agent
python -m venv .venv
.venv\Scripts\activate          # Linux/Mac: source .venv/bin/activate
pip install langgraph langchain-openai redis mem0ai pytest
pip freeze > requirements.txt
cd ..
```

Banco e Redis locais:

```yaml
# infra/docker-compose.yml
services:
  db: { image: postgres:17, environment: { POSTGRES_PASSWORD: dev }, ports: ["5432:5432"] }
  redis: { image: redis:7, ports: ["6379:6379"] }
```

```sh
docker compose -f infra/docker-compose.yml up -d
git add . && git commit -m "chore: inicia o monorepo do app de treino"
```

### Passo 2 · Contratos primeiro

Escreva em `packages/contracts` os schemas Zod de `Exercise`, `WorkoutPlan`,
`Session` e `Violation`. Gere JSON Schema deles (`zod-to-json-schema`) para o
Python validar as mesmas formas. **Pronto quando:** um teste em TS e um em
Python validam o mesmo JSON de exemplo.

### Passo 3 · Marco 1 · API de regras (NestJS)

1. `nest g resource exercises` e `nest g resource plans`.
2. Migrations do schema (exercícios, planos, sessões, séries, regras) com `tenant_id` em toda tabela.
3. Regra de exemplo: "no máximo 2 dias seguidos do mesmo grupo muscular".
4. `POST /plans/validate` devolve a lista de violações.
5. **Pronto quando:** testes de regra (unidade) e de contrato (HTTP) passam.

### Passo 4 · Marco 2 · Servidor MCP

1. `npm install @modelcontextprotocol/sdk zod` em `apps/mcp`.
2. Tools: `list_exercises`, `validate_plan`, `log_session`, cada uma com schema de entrada.
3. Cada tool chama a API de regras; nenhuma lógica de treino aqui.
4. **Pronto quando:** um cliente MCP de teste chama cada tool e recebe erro claro para argumento inválido.

### Passo 5 · Marco 3 · Agente e memória (Python)

1. Grafo LangGraph: entender pedido → buscar memória → chamar tools → montar resposta.
2. Redis guarda as últimas mensagens da conversa; Mem0 guarda preferências ("não tenho barra").
3. "Esqueça que tenho dor no joelho" apaga a memória correspondente.
4. **Pronto quando:** teste prova que a preferência volta em outra sessão e some após o pedido.

### Passo 6 · Marcos 4 a 6

| Marco | Faça | Pronto quando |
|---|---|---|
| 4 · Roteador e agentes longos | roteador de skills; checkpoint com aprovação humana | execução interrompida retoma do checkpoint |
| 5 · AI Gateway | fallback entre provedores, cache semântico, orçamento por usuário | teste derruba o provedor A e a resposta vem do B |
| 6 · Produção | Terraform na AWS, multi-tenant, retenção e exclusão (LGPD) | teste prova que um tenant nunca lê dado de outro |

## Marcos

| Marco | Entrega | Evidência |
|---|---|---|
| 1 · Regras e dados | API de regras em NestJS sobre PostgreSQL | Testes de regra e de contrato |
| 2 · MCP | Servidor MCP em TS expondo as regras como tools com argumentos validados | Cliente MCP de teste chama cada tool |
| 3 · Agente e memória | LangGraph em Python, Redis para a conversa, Mem0 para o longo prazo | O agente lembra uma preferência entre sessões e esquece quando pedido |
| 4 · Roteador e agentes longos | Roteador de skills; workflow durável com retomada e aprovação humana | Execução interrompida retoma do checkpoint |
| 5 · AI Gateway | Fallback entre provedores, cache semântico, roteamento de modelos, orçamento de tokens e latência | Painel de custo e latência; teste de fallback |
| 6 · Produção e governança | Terraform na AWS, multi-tenant, LGPD (retenção, exclusão, auditoria) | Um tenant nunca vê dado de outro; doc de system design com ADRs |
