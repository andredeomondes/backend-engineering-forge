---
id: project-11-ticketatlas
title: TicketAtlas — gestão de chamados com agente de suporte
status: available
trail: true
estimatedHours: 130
unlockAfter: null
---

# TicketAtlas

Projeto que atravessa os níveis **LV1 a LV4** da trilha AI Engineer
([ADR 0007](../../docs/adr/0007-ai-engineer-ts-python.md)). Cada nível ensina o
que o próximo marco usa:

```mermaid
flowchart LR
  subgraph LV1[LV1 · JS, ambiente e TS]
    JS[JavaScript] --> ENV[Git, terminal, HTTP] --> TS[TypeScript]
  end
  subgraph LV2[LV2 · API]
    NODE[Node e HTTP do zero] --> SQL[SQL e Postgres] --> API[API: Express, auth, Docker]
  end
  subgraph LV3[LV3 · Interface]
    WEB[HTML, CSS, DOM] --> REACT[React com TS]
  end
  subgraph LV4[LV4 · IA]
    IA[Fundamentos de IA] --> PY[Python] --> RAG[RAG e agentes]
  end
  TS -->|marco 1 · ts-09| NODE
  NODE -->|marcos 1.5 e 3.0 · do zero| SQL
  API -->|marcos 2, 3, 4 e 7| WEB
  REACT -->|marco 5| IA
  RAG -->|marco 6 e Estação 2| FIM([TicketAtlas completo])
```
Um time precisa abrir, listar e acompanhar chamados, saber por que uma mudança
de status foi recusada e, depois, receber respostas sobre os guias internos
com fonte citada.

Use TypeScript para a API, as regras e a primeira integração com IA. Python
entra quando houver uma tarefa de avaliação, busca ou processamento que
justifique o segundo ambiente.

## Visão do produto

Quem usa e o que cada um faz:

```mermaid
flowchart LR
  S([Solicitante]) --> A[Abrir chamado]
  S --> L[Listar meus chamados]
  T([Atendente]) --> L2[Listar por status]
  T --> M[Mudar status]
  T --> R[Ver resumo sugerido pela IA]
  M -. recusa .-> E[Explicar por que a transição não vale]
```

O ciclo de vida de um chamado. Só duas transições são válidas:

```mermaid
stateDiagram-v2
  [*] --> open: POST /tickets
  open --> in_progress: atendente assume
  in_progress --> closed: resolvido
  closed --> [*]
  note right of open
    open → closed direto é recusado
    closed não volta
  end note
```

## Modelo de domínio (UML de classes)

O diagrama completo do produto, com atributos, métodos e multiplicidades. O
marco 1 (`ts-09`) usa só `Ticket` e `Status`. As outras classes entram nos
marcos indicados.

```mermaid
classDiagram
  direction TB
  class User {
    <<abstract>>
    +id: number
    +name: string
    +email: string
    -passwordHash: string
    +verifyPassword(plain) boolean
  }
  class Requester {
    +openTicket(title) Ticket
    +listOwnTickets() Ticket[]
  }
  class Agent {
    +teamId: string
    +assume(ticket) void
    +close(ticket) void
  }
  class Team {
    +id: string
    +name: string
    +members() Agent[]
  }
  class Ticket {
    +id: number
    +title: string
    +status: Status
    +createdAt: Date
    +canChangeTo(next) boolean
    +changeStatus(next, by) TicketEvent
  }
  class Status {
    <<enumeration>>
    open
    in_progress
    closed
  }
  class TicketEvent {
    +id: number
    +from: Status
    +to: Status
    +at: Date
  }
  class Comment {
    +id: number
    +body: string
    +at: Date
  }
  class Session {
    +id: string
    +expiresAt: Date
    +isValid(now) boolean
  }
  class AiSummary {
    +summary: string
    +priority: string
    +model: string
  }
  User <|-- Requester
  User <|-- Agent
  Team "1" o-- "0..*" Agent : agrega
  Requester "1" --> "0..*" Ticket : abre
  Agent "0..1" --> "0..*" Ticket : atende
  Ticket "1" *-- "0..*" TicketEvent : histórico
  Ticket "1" *-- "0..*" Comment : comentários
  Ticket --> Status
  User "1" --> "0..*" Session : sessões
  Ticket "1" --> "0..1" AiSummary : marco 6
  style User fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Requester fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Agent fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Team fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Ticket fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Status fill:#fef9c3,stroke:#a16207,color:#422006
  style TicketEvent fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Comment fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Session fill:#bbf7d0,stroke:#15803d,color:#052e16
  style AiSummary fill:#bbf7d0,stroke:#15803d,color:#052e16
```

**Como ler (a mesma notação do exemplo Bank/ATM):**

| Símbolo | Nome | No TicketAtlas |
|---|---|---|
| `+` / `-` | público / privado | `passwordHash` é privado: só `verifyPassword` usa |
| triângulo vazio `<\|--` | herança ("é um") | `Agent` é um `User` |
| losango vazio `o--` | agregação: a parte vive sem o todo | o `Agent` continua existindo se o `Team` for apagado |
| losango cheio `*--` | composição: a parte morre com o todo | apagou o `Ticket`, somem os eventos e comentários |
| seta `-->` | associação | `Requester` abre `Ticket` |
| `"1"`, `"*"`, `"0..1"` | multiplicidade | um chamado tem muitos eventos; tem 0 ou 1 atendente |

### Classes do código (camadas)

O diagrama acima é o **domínio** (o que existe no negócio). Este é o **código**:
que classe chama qual. O mesmo desenho vale da memória ao Postgres; só troca a
implementação do repositório.

```mermaid
classDiagram
  direction LR
  class TicketController {
    <<http>>
    +list(req) Response
    +create(req) Response
    +changeStatus(req) Response
  }
  class TicketService {
    -repo: TicketRepository
    -summarize: SummaryProvider
    +open(input: unknown) Result
    +list(status?) Ticket[]
    +changeStatus(id, to, user) Result
  }
  class TicketRepository {
    <<interface>>
    +create(draft) Ticket
    +list(status?) Ticket[]
    +findById(id) Ticket
    +updateStatus(id, status) Ticket
  }
  class InMemoryTicketRepository {
    -items: Ticket[]
  }
  class PostgresTicketRepository {
    -pool: Pool
  }
  class SummaryProvider {
    <<function>>
    +generate(ticket) Promise~unknown~
  }
  class FakeSummaryProvider
  TicketController --> TicketService : chama
  TicketService --> TicketRepository : depende da interface
  TicketRepository <|.. InMemoryTicketRepository : implementa
  TicketRepository <|.. PostgresTicketRepository : implementa
  TicketService ..> SummaryProvider : opcional
  SummaryProvider <|.. FakeSummaryProvider : testes
  style TicketController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style InMemoryTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style PostgresTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style SummaryProvider fill:#fef9c3,stroke:#a16207,color:#422006
  style FakeSummaryProvider fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

## Arquitetura em camadas

Cada camada conhece só a de baixo. A regra de negócio não importa Express nem SQL.

```mermaid
flowchart TB
  C[Cliente: curl, teste ou React] -->|HTTP JSON| R[Rotas · http/routes.ts]
  R -->|valida entrada| P[parseTicketInput]
  R --> S[TicketService · regras]
  S --> D[Domínio · canChangeStatus]
  S --> Repo[(TicketRepository)]
  Repo --> M[Memória · marco 1]
  Repo --> PG[(PostgreSQL · marco 2)]
```

## Sequência: abrir um chamado

```mermaid
sequenceDiagram
  autonumber
  actor U as Cliente
  participant R as Rota POST /tickets
  participant V as parseTicketInput
  participant S as TicketService
  participant DB as TicketRepository
  U->>R: POST /tickets {"title": "  Impressora parada "}
  R->>V: corpo JSON (unknown)
  alt título válido (1 a 80 caracteres após trim)
    V-->>R: { title: "Impressora parada" }
    R->>S: open(draft)
    S->>DB: create(draft) com status open
    DB-->>S: Ticket { id: 1, status: "open" }
    S-->>R: Ticket
    R-->>U: 201 Created + Ticket
  else título vazio, longo ou ausente
    V-->>R: null
    R-->>U: 400 Bad Request + mensagem
  end
```

## Passo a passo

### Passo 0 · Primeira fatia dentro do ForgeOS (`ts-09`)

Antes de criar o repositório do projeto, faça a unidade
[`ts-09`](../../exercises/02-typescript-core/unit-09-ticketatlas/README.md).
Ela tem o contrato de `POST /tickets` e `GET /tickets`, armazenamento em
memória, um bug reproduzível e testes por missão. Com tudo verde, rode:

```sh
node exercises/02-typescript-core/unit-09-ticketatlas/server.ts
```

Em outro terminal, demonstre um POST válido, um recusado e o GET seguinte:

```sh
curl -i -X POST http://127.0.0.1:4325/tickets -H "Content-Type: application/json" -d "{\"title\":\"Impressora parada\"}"
curl -i -X POST http://127.0.0.1:4325/tickets -H "Content-Type: application/json" -d "{\"title\":\"\"}"
curl -i http://127.0.0.1:4325/tickets
```

Para depurar, rode com `node --inspect` e coloque um breakpoint na rota.

**Pronto quando:** as 6 missões passam e você explica um bug com entrada,
esperado, obtido, hipótese e teste de regressão.

### Passo 1 · Criar o projeto no terminal (`init`)

O TicketAtlas vira um repositório próprio, que entra no seu portfólio.
Crie fora do Forge (por exemplo em `~/dev`):

```sh
mkdir ticketatlas
cd ticketatlas
git init
npm init -y
npm pkg set type=module
npm pkg set engines.node=">=24"
npm install -D typescript @types/node
npx tsc --init
mkdir src tests docs
```

O Node 24 roda `.ts` direto (remove os tipos ao carregar), então não precisa
de `tsx` nem de build para desenvolver. O `tsc` fica só para checar tipos.
Troque o `tsconfig.json` gerado por este:

```json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "strict": true,
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "skipLibCheck": true
  },
  "include": ["src", "tests"]
}
```

Scripts no `package.json`:

```sh
npm pkg set scripts.dev="node --watch src/server.ts"
npm pkg set scripts.test="node --test tests/"
npm pkg set scripts.typecheck="tsc --noEmit"
```

E o `.gitignore`:

```text
node_modules/
.env
coverage/
```

Primeiro commit:

```sh
git add .
git commit -m "chore: inicia o TicketAtlas em TypeScript"
```

### Passo 2 · Estrutura de pastas

```text
ticketatlas/
├── src/
│   ├── domain/ticket.ts            tipos (Status, Ticket) e canChangeStatus
│   ├── http/parse.ts               parseTicketInput (entrada unknown → draft ou null)
│   ├── http/routes.ts              GET e POST /tickets, PATCH /tickets/:id/status
│   ├── repositories/ticket-repository.ts   interface TicketRepository
│   ├── repositories/in-memory.ts   implementação em memória
│   ├── services/ticket-service.ts  regras: abrir, listar, mudar status
│   └── server.ts                   cria o servidor e liga as rotas
├── tests/
│   ├── domain.test.ts              transições válidas e recusadas
│   ├── parse.test.ts               fronteiras: 0, 1, 80 e 81 caracteres
│   └── http.test.ts                contrato HTTP de ponta a ponta
├── docs/produto.md                 problema, métrica de sucesso, quando não usar LLM
├── package.json  tsconfig.json  .gitignore  README.md
```

Traga do `ts-09` o que você já escreveu: os tipos, `parseTicketInput`,
`listTickets` e `canChangeStatus` viram os arquivos de `domain/` e `http/`.
Os testes da unidade são o ponto de partida de `tests/`.

**O que vai em cada pasta e por quê:**

| Pasta | Responsabilidade | Pode importar | Não pode importar |
|---|---|---|---|
| `domain/` | Tipos e regras puras (`Status`, `canChangeStatus`). Funções sem efeito colateral. | nada do projeto | HTTP, banco, framework |
| `services/` | Casos de uso: "abrir chamado", "mudar status". Orquestra domínio e repositório. | `domain/`, interfaces de `repositories/` | Express, SQL direto |
| `repositories/` | Guardar e buscar dados. Uma interface e várias implementações. | `domain/` (tipos) | `services/`, HTTP |
| `http/` | Traduz HTTP ↔ serviço: lê a requisição, valida, escolhe o status. | `services/`, `domain/` | SQL direto |
| `server.ts` | Monta tudo (composição): cria o repositório, o serviço e as rotas e abre a porta. | tudo | — |
| `tests/` | Um arquivo por camada; o `http.test.ts` é o contrato. | tudo | — |

A regra é que as dependências apontam **para dentro**: o domínio não conhece
ninguém, e o HTTP conhece o serviço. Assim você troca a memória pelo Postgres,
ou o `node:http` pelo Express, sem tocar nas regras.

```mermaid
flowchart LR
  server[server.ts · monta tudo] --> http[http/]
  server --> repos[repositories/]
  http --> services[services/]
  services --> domain[domain/]
  services -. interface .-> repos
  repos --> domain
  tests[tests/] -.-> http & services & domain
```

No marco 5, o front entra numa pasta irmã, `web/`, com a mesma ideia:

```text
web/src/
├── api.ts              uma função por rota da API
├── schemas.ts          Zod: validação e tipos (Ticket, NewTicket)
├── components/         TicketItem, TicketList, StatusBadge (só visual, recebem props)
├── pages/              TicketsPage, NewTicketPage, TicketDetailPage (buscam dados)
├── hooks/              useTickets, useCreateTicket (TanStack Query)
└── main.tsx            providers e rotas
```

### Passo 3 · Teste primeiro, depois o código

Escreva o teste do comportamento antes da implementação. Exemplo de forma (o
conteúdo das regras é seu):

```ts
// tests/domain.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { canChangeStatus } from "../src/domain/ticket.ts";

test("open só vai para in_progress", () => {
  assert.equal(canChangeStatus("open", "in_progress"), true);
  assert.equal(canChangeStatus("open", "closed"), false);
});
```

```sh
npm test          # deve falhar primeiro
npm run typecheck
npm run dev       # sobe a API e recarrega ao salvar
```

### Passo 4 · Qual servidor usar: `node:http`, Express, Fastify ou NestJS

Os quatro resolvem o mesmo problema: receber uma requisição HTTP e devolver uma
resposta. Eles diferem em **quanto fazem por você** e **quanto impõem de
estrutura**.

```mermaid
flowchart LR
  A["node:http\nnada pronto\nvocê faz tudo"] --> B["Express\nroteador + middlewares\nmínimo e flexível"]
  B --> C["Fastify\nroteador + schema JSON\nrápido, plugins, tipos"]
  C --> D["NestJS\nframework completo\nmódulos, DI, decorators"]
```

| Critério | `node:http` | Express | Fastify | NestJS |
|---|---|---|---|---|
| O que é | módulo do Node | biblioteca minimalista | framework enxuto | framework opinativo (roda sobre Express ou Fastify) |
| Roteamento | você escreve (`if` por método e caminho) | `app.get("/tickets/:id")` | `app.get(...)` com schema por rota | `@Get(":id")` num controller |
| Ler o corpo JSON | você lê o stream e faz `JSON.parse` | `express.json()` | embutido | embutido |
| Validação | manual ou Zod | manual ou Zod | JSON Schema embutido (e TypeBox/Zod) | `ValidationPipe` com DTOs |
| Tratamento de erro | `try/catch` em tudo | middleware de erro | `setErrorHandler` | exception filters |
| Injeção de dependência | à mão | à mão | à mão (ou decorators de plugin) | embutida |
| TypeScript | tipos do Node | `@types/express`, tipagem fraca do `req` | tipos fortes por rota | nativo |
| Desempenho | o mais rápido (não faz nada) | mais lento dos três | muito rápido | o do adaptador escolhido |
| Curva de aprendizado | baixa API, alto esforço | a mais baixa | baixa a média | alta (muitos conceitos) |
| Mercado | base de tudo | o mais usado e ensinado | crescendo, APIs de alto volume | comum em empresas e times grandes |
| Quando usar | aprender e ferramentas pequenas | APIs pequenas e médias, protótipos | APIs com muito tráfego e contrato rígido | sistemas grandes, vários módulos e times |

**A sequência do TicketAtlas, e por quê:**

1. **`node:http` (marco 1, `ts-09`):** você vê o que todo framework esconde: stream do corpo, status, headers, roteamento e erro. Sem isso, Express parece mágica.
2. **Do zero (marcos 1.5 e 3.0, abaixo):** roteador e autenticação feitos à mão, para entender o que vai substituir depois.
3. **Express (marco 2):** o padrão do mercado e o mais fácil de achar exemplo. Você troca seu roteador por `app.get` e mantém o resto.
4. **Fastify (comparação, depois do marco 4):** reescreva só as rotas de chamados em Fastify com schema e meça com `autocannon`. Anote diferenças de código e de desempenho.
5. **NestJS (extensão):** um módulo `tickets` em Nest, com o mesmo teste de contrato passando.

Como o domínio e o serviço não importam framework, cada troca mexe só em
`http/` e `server.ts`. Essa é a prova de que as camadas estão certas.

### Passo 5 · Do zero, sem framework

Sim: o projeto tem duas etapas para construir à mão o que os frameworks e as
bibliotecas fazem. O objetivo é entender, não substituir em produção.

**Marco 1.5 · Roteador HTTP próprio** (depois do `ts-09`, junto com a unidade
[`node-06`](../../exercises/03-node-core/unit-06-http-nativo-url-crypto/README.md)):

- `matchPath("/tickets/:id", "/tickets/7")` → `{ id: "7" }` ou `null`.
- Tabela de rotas `{ method, path, handler }` e resposta `404`/`405` corretas.
- Leitura do corpo com limite de tamanho (`413`) e `400` para JSON inválido.
- Middleware em cadeia: log com `requestId`, tempo de resposta e captura de erro (`500` sem vazar stack).
- **Pronto quando:** o `http.test.ts` do marco 1 passa sobre o seu roteador.

**Marco 3.0 · Autenticação do zero** (antes de usar `bcrypt` e `jsonwebtoken`):

```mermaid
sequenceDiagram
  actor U as Usuário
  participant API as API (node:http)
  participant C as node:crypto
  participant S as Sessões (Map → Redis)
  U->>API: POST /users {email, senha}
  API->>C: scrypt(senha, sal aleatório)
  API-->>U: 201 (guarda sal + hash)
  U->>API: POST /sessions {email, senha}
  API->>C: scrypt de novo + timingSafeEqual
  API->>S: cria sessão (id = randomBytes(32))
  API-->>U: Set-Cookie sid = id.hmac · HttpOnly · SameSite=Lax
  U->>API: PATCH /tickets/7/status (cookie)
  API->>C: confere o HMAC do cookie
  API->>S: sessão existe e não expirou?
  API-->>U: 200, 401 ou 403
```

| Peça | Faça com | Por que importa |
|---|---|---|
| Hash de senha | `crypto.scrypt` + sal de `randomBytes(16)` | senha nunca guardada; força bruta cara |
| Comparação | `crypto.timingSafeEqual` | evita ataque por tempo de resposta |
| Id de sessão | `randomBytes(32).toString("base64url")` | impossível de adivinhar |
| Cookie assinado | `createHmac("sha256", segredo)` | o cliente não consegue forjar |
| Expiração | `expiresAt` na sessão e limpeza periódica | sessão roubada para de valer |
| Token sem estado (opcional) | JWT feito à mão: `base64url(header).base64url(payload).hmac` | entender o que a lib `jsonwebtoken` faz |
| Autorização | `requireRole("agent")` antes do handler | 401 vs 403 |

**Pronto quando:** testes provam cadastro, login, senha errada (401), cookie
adulterado (401), sessão expirada (401), papel errado (403) e logout. Depois
troque `scrypt` por `bcrypt` e o JWT manual por `jsonwebtoken` e veja os mesmos
testes passarem.

> **Segurança:** em produção, use bibliotecas mantidas (`bcrypt`/`argon2`,
> `jose`) e um provedor de identidade quando fizer sentido. O "do zero" é para
> aprender o mecanismo.

### Passo 6 · Marcos

Siga os marcos na ordem. Cada um termina com testes verdes, um commit e uma
linha no `README.md` do projeto dizendo o que mudou.

| Marco (nível) | O que fazer | Comandos e ferramentas | Pronto quando |
|---|---|---|---|
| 1 · Primeiro fluxo (LV1) | API em memória com o contrato do `ts-09` | `node:test`, `curl` | POST válido, POST recusado e GET passam no `http.test.ts` |
| 1.5 · Roteador do zero (LV2) | Rotas, corpo, erros e middlewares com `node:http` | `node:http`, `node:crypto` (`randomUUID`) | O mesmo `http.test.ts` passa no seu roteador |
| 3.0 · Auth do zero (LV2) | Senha com `scrypt`, sessão e cookie assinado | `node:crypto` | Testes de 401 e 403 passam sem bibliotecas |
| 2 · Persistência (LV2) | Express + PostgreSQL; repositório Postgres implementa a mesma interface | `npm i express pg`, `npm i -D @types/express @types/pg` | O mesmo `http.test.ts` passa contra o banco |
| 3 · Autenticação (LV2) | Senha com hash, JWT ou sessão, autorização por papel | `npm i bcrypt jsonwebtoken` | Testes de acesso negado (401/403) |
| 4 · Desempenho (LV2) | Índices, `EXPLAIN`, transação na mudança de status | `psql`, `EXPLAIN ANALYZE` | Comparação antes e depois registrada |
| 5 · Interface (LV3) | React + TypeScript: lista e formulário | `npm create vite@latest web -- --template react-ts` | Carregando, erro e vazio aparecem na tela |
| 6 · IA integrada (LV4) | Resumo e prioridade sugeridos por um LLM, validados | provedor simulado nos testes | Abrir chamado funciona com o provedor fora do ar |
| 7 · Empacotamento (LV2) | Dockerfile, Compose, logs e health check | `docker compose up` | Ambiente limpo sobe tudo com um comando |

### Banco de dados (marco 2)

```mermaid
erDiagram
  USERS ||--o{ TICKETS : abre
  TICKETS ||--o{ TICKET_EVENTS : registra
  USERS {
    int id PK
    text email UK
    text password_hash
    text role "requester | agent"
  }
  TICKETS {
    int id PK
    text title "1 a 80 caracteres"
    text status "open | in_progress | closed"
    int requester_id FK
    timestamptz created_at
  }
  TICKET_EVENTS {
    int id PK
    int ticket_id FK
    text from_status
    text to_status
    timestamptz at
  }
```

A regra das transições também vira restrição: um `CHECK` no `status` e a
mudança feita dentro de uma transação que grava o evento.

### Como tudo sobe junto (marco 7)

```mermaid
flowchart LR
  subgraph compose[docker compose]
    W[web · React] -->|/api| A[api · Node + Express]
    A --> P[(postgres)]
    A --> RD[(redis · rate limit)]
  end
  U([Navegador]) --> W
  A -. health check .-> H{{GET /health}}
```

## Estação 1 · O produto (TypeScript)

| Marco | Entrega | Evidência |
|---|---|---|
| 1 · Primeiro fluxo | `ts-09`: abrir e listar em TypeScript com armazenamento em memória | Testes de aceitação e um bug explicado com hipótese, observação e regressão |
| 2 · Persistência e transições | Levar a API para Express e salvar em PostgreSQL | Reexecutar o contrato HTTP e testar uma regra de integridade no banco |
| 3 · Autenticação e autorização | JWT, senha com bcrypt, autorização por recurso, CORS e rate limit | Testes de acesso negado e de limite atingido |
| 4 · Desempenho e consistência | Índices com `EXPLAIN`, transações e investigação de N+1 | Comparação antes e depois e teste de concorrência |
| 5 · Interface | Lista e formulário em React e TypeScript | Estados de erro e carregamento visíveis e um teste de ponta a ponta |
| 6 · IA integrada | Validar o resumo e a prioridade sugerida pelo LLM | Provedor simulado nos testes e abertura de chamado disponível mesmo com falha do provedor |
| 7 · Empacotamento | Docker Compose, logs estruturados e health check | Ambiente limpo sobe tudo com um comando |

## Estação 2 · O cérebro de IA (Python)

| Marco | Entrega | Evidência |
|---|---|---|
| 1 · Ingestão | Parsing de PDF/Markdown, OCR, chunking, pipeline idempotente | Reprocessar o mesmo documento não duplica trechos |
| 2 · RAG | Embeddings, pgvector, busca híbrida, citação de fonte, "não tenho evidência" | Pergunta coberta, não coberta e de guia sem permissão |
| 3 · Agente | ReAct feito à mão, depois LangGraph, com tools e limite de passos | Trace de uma execução e teste do limite |
| 4 · Guardrails | Entrada e saída: prompt injection direta e escondida em documento, PII | Casos adversariais nos evals |
| 5 · Medição | Langfuse, OpenTelemetry atravessando TS → Python, evals com pytest e DeepEval no CI | PR que piora a qualidade falha no CI |
| 6 · Produção | Contrato TS↔Python, deploy na AWS (ECS, RDS, S3), alarme de gasto | Dois serviços no ar; respostas com fonte e medidas |

Cada estação abre com um doc curto de produto: problema, métrica de sucesso,
custo e "quando não usar LLM".

## Extensões opcionais

- **NestJS:** evolução de um módulo e comparação com Express (entra na Estação 3).
- **MuleSoft e Salesforce:** enviar um chamado como Case, com reenvio idempotente
  e substituto local da API externa nos testes.
