---
id: project-11-ticketatlas
title: TicketAtlas — gestão de chamados com agente de suporte
status: available
trail: true
estimatedHours: 160
unlockAfter: null
---

# TicketAtlas

> **Sistema de treino.** As aulas e os exercícios usam esta central de chamados como exemplo. O projeto final
> agora é a [plate.ia](../24-plateia/README.md) ([ADR 0012](../../docs/adr/0012-quatro-blocos-plateia.md)). Você não precisa construir este por inteiro.

Foi o projeto principal do [ADR 0011](../../docs/adr/0011-quatro-etapas-por-projetos.md).
É uma central de chamados com respostas baseadas em guias internos e um agente que
propõe ações. Ele cresce junto com as quatro etapas:

```mermaid
flowchart LR
  E1[Etapa 1 · API publicada] --> E2[Etapa 2 · Tela, fila e resumo por IA]
  E2 --> E3[Etapa 3 · Respostas com fonte e avaliação]
  E3 --> E4[Etapa 4 · Agente com aprovação, estornos e operação]
```

**Na trilha:** opcional, usado como treino · começa no `ts-09` (unidade 1.3) e termina no gate da Etapa 4.
As horas são estimativa e já contam a integração dos miniprojetos.

Um time precisa abrir, listar e acompanhar chamados, saber por que uma mudança
de status foi recusada e, depois, receber respostas sobre os guias internos
com fonte citada.

**Dados:** chamados, guias, pessoas e dinheiro são sempre fictícios. Assim você pode
publicar o repositório.

## Arquitetura completa

Este é o ponto de chegada. Na Etapa 1 existem só a API e o PostgreSQL.

```mermaid
flowchart LR
  U([Navegador]) --> W[Web · React · 2.3]
  W -->|HTTP| A[API · NestJS com Fastify · 1.5]
  A --> P[(PostgreSQL + pgvector)]
  A --> R[(Redis · limite e cache · 2.4)]
  A --> B[[BullMQ · resumos · 2.5]]
  B --> K[Worker TS]
  K --> L{{Provedor de LLM}}
  A -->|contrato HTTP| Y[Serviço de IA · FastAPI · 3.3]
  Y --> P
  Y --> L
  A --> Q[[RabbitMQ · guias · 3.9]]
  Q --> I[Indexador Python · 3.4]
  I --> P
  G[Agente · 4.1] -->|MCP| T[Tools da API · 4.2]
  T --> A
  A --> O[Outbox · 4.4]
```

| Peça | Por que existe | Sem ela |
|---|---|---|
| PostgreSQL | guarda tudo que não pode sumir, inclusive os vetores | não há produto |
| Redis | contador de limite dividido entre instâncias | o limite vale por processo |
| BullMQ | trabalho interno do Node fora da requisição | abrir chamado espera a IA |
| RabbitMQ | mensagem entre TypeScript e Python, com mais de um destino | a API chamaria cada destino |
| Serviço Python | busca, reranking e avaliação | reescrever essas bibliotecas em TS |
| Kafka | só no miniprojeto 7 e num ADR | neste volume, o PostgreSQL basta |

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
`ts-09` usa só `Ticket` e `Status`. As outras classes entram nas unidades indicadas.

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
  Ticket "1" --> "0..1" AiSummary : unidade 2.6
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

Cada camada conhece só a de baixo. A regra de negócio não importa NestJS nem SQL.

```mermaid
flowchart TB
  C[Cliente: curl, teste ou React] -->|HTTP JSON| R[TicketsController]
  R -->|valida entrada| P[parseTicketInput num pipe]
  R --> S[TicketService · regras]
  S --> D[Domínio · canChangeStatus]
  S --> Repo[(TicketRepository)]
  Repo --> M[Memória · 1.3 a 1.5]
  Repo --> PG[(PostgreSQL · 1.7)]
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

### Classes da IA e dos estornos (Etapas 3 e 4)

```mermaid
classDiagram
  direction LR
  class Guide {
    +id: string
    +title: string
    +contentHash: string
    +allowedRoles: string[]
  }
  class Chunk {
    +id: string
    +position: number
    +text: string
    +embedding: number[]
  }
  class Answer {
    +text: string
    +abstained: boolean
  }
  class Citation {
    +chunkId: string
    +quote: string
  }
  class Proposal {
    +id: string
    +tool: string
    +args: object
    +status: ProposalStatus
    +expiresAt: Date
  }
  class ProposalStatus {
    <<enumeration>>
    pending
    approved
    rejected
    executed
  }
  class Approval {
    +approvedBy: number
    +argsHash: string
    +at: Date
  }
  class Refund {
    +id: string
    +ticketId: number
    +amountCents: number
    +idempotencyKey: string
  }
  Guide "1" *-- "1..*" Chunk : dividido em
  Answer "1" *-- "0..*" Citation
  Citation "0..*" --> "1" Chunk : aponta para
  Proposal --> ProposalStatus
  Proposal "1" --> "0..1" Approval : decisão humana
  Proposal "1" --> "0..1" Refund : executa
  style Guide fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Chunk fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Answer fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Citation fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Proposal fill:#bbf7d0,stroke:#15803d,color:#052e16
  style ProposalStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style Approval fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Refund fill:#bbf7d0,stroke:#15803d,color:#052e16
```

## Passo a passo

Cada passo tem o número da unidade da trilha. Siga na ordem. Todo passo termina com
testes verdes, um commit e uma linha no `README.md` do projeto dizendo o que mudou.

### Marcos

As marcações antigas da aba **Projetos** continuam valendo.

| Marco | Unidade | Pronto quando |
|---|---|---|
| Comece aqui · API em HTTP puro | 1.3 | POST válido, POST recusado e listagem funcionam, com um bug explicado |
| Balcão Express | 1.4 | o contrato do `ts-09` passa em Express, e JSON inválido recebe 400 |
| API em NestJS com Fastify | 1.5 e 1.7 | o mesmo contrato passa com repositório falso e com o real |
| Dados em PostgreSQL | 1.6 | a migration roda do zero, e duas transações simultâneas respeitam a regra |
| Acesso por papel | 1.8 | testes de 401, 403 e de leitura do chamado de outra pessoa |
| API publicada | 1.9 | um comando sobe tudo, e o health check responde no endereço público |
| Formulário no navegador | 2.3 | abre um chamado e mostra uma falha visível |
| Interface React | 2.3 | carregando, lista vazia e erro aparecem |
| Resumo em segundo plano | 2.4 a 2.6 | sem o provedor, o chamado abre, e o resumo sai depois |
| Respostas com fonte | 3.4 a 3.7 | uma resposta com fonte, uma sem evidência e um guia proibido |
| Avaliação no CI | 3.8 | uma queda de métrica plantada reprova o PR |
| Agente com aprovação | 4.1 a 4.3 e 4.5 | ação sem aprovação é recusada pelo código |
| Estornos sem duplicar | 4.4 | dois pedidos iguais e simultâneos geram um estorno |
| Custo e recuperação | 4.6 e 4.8 | custo e p95 antes e depois, e um restore cronometrado |

### Testes de aceite

Cada etapa tem testes prontos em [`aceite/`](aceite/README.md). Eles chamam a sua API por HTTP e começam
todos falhando. São o exercício prático de cada item do TicketAtlas na trilha.

## Etapa 1 · A API

### 1.3 · Primeira fatia dentro do ForgeOS (`ts-09`)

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

### 1.4 e 1.5 · Balcão Express e Balcão Nest

Faça os dois miniprojetos: [Balcão Express](../17-mini-express/README.md) e
[Balcão Nest](../18-mini-nest/README.md). O segundo gera a pasta `tickets/`, que é o
primeiro módulo deste projeto.

O Express vem antes de propósito: nele você vê rota, middleware e tratamento de erro sem
nada escondido. O Nest organiza essas mesmas peças em módulos.

### 1.6 · Modelar o banco

Estude `sql-02` a `sql-08` e escreva o esquema da Etapa 1: `users`, `tickets` e
`ticket_events` (veja o [modelo de dados](#modelo-de-dados)). Decida e anote:

- Que regra vira `CHECK`, `UNIQUE` ou `NOT NULL`, e qual fica no código?
- Que consulta precisa de índice? Rode `EXPLAIN` antes e depois.
- Dois atendentes assumem o mesmo chamado ao mesmo tempo. Quem ganha, e o que o outro recebe?

Guarde os arquivos `.sql`: eles viram as migrations da unidade 1.7.

**Pronto quando:** um teste abre duas conexões, dispara as duas mudanças e só uma vale.

### 1.7 · Criar o repositório e a API

O TicketAtlas vira um repositório próprio, que entra no seu portfólio. Crie fora do
Forge, por exemplo em `~/dev`:

```sh
mkdir ticketatlas
cd ticketatlas
git init
mkdir -p apps docs/adr evals
npx @nestjs/cli new apps/api --package-manager npm --skip-git
cd apps/api
npm install @nestjs/platform-fastify @nestjs/config @nestjs/swagger pg zod
npm install -D @types/pg node-pg-migrate
npm uninstall @nestjs/platform-express
```

Aqui o projeto precisa de build. O Node 24 roda `.ts` direto, mas só remove os tipos, e o
Nest depende de decorators e dos metadados que o compilador gera.

Antes do primeiro commit, confira se `node_modules/`, `dist/`, `coverage/` e `.env` estão no
`.gitignore`. Crie um `.env.example` com os nomes das variáveis, sem valores reais.

**Ordem do trabalho:**

1. Traga o teste de contrato dos miniprojetos e faça-o falhar.
2. Traga `domain/` e o service. Eles não mudam: não conhecem HTTP nem banco.
3. Escreva `PostgresTicketRepository` com a mesma interface do repositório em memória.
4. Grave a mudança de status e o `ticket_events` na mesma transação.
5. Acrescente detalhe, comentários e paginação por cursor.
6. Publique o OpenAPI em `/docs`.

| Rota | Quem | Sucesso | Recusas |
|---|---|---|---|
| `POST /tickets` | solicitante | 201 | 400 título inválido |
| `GET /tickets?status=&cursor=` | os dois | 200 | 400 filtro ou cursor inválido |
| `GET /tickets/:id` | dono ou atendente | 200 | 404 |
| `PATCH /tickets/:id/status` | atendente | 200 | 403 papel, 404, 409 transição recusada |
| `POST /tickets/:id/comments` | dono ou atendente | 201 | 400, 404 |

**Pronto quando:** o mesmo arquivo de contrato passa com o repositório em memória e com o
PostgreSQL.

### 1.8 · Autenticação e autorização

Os papéis viram permissões (`ticket:update`, `refund:approve`), e a segurança por linha do PostgreSQL é a
segunda trava. O exercício `f42-rbac-rls` tem as duas partes. Para treinar mais de uma empresa, dê um
`tenant_id` às tabelas desde a primeira migration.

```sh
npm install argon2 jose
```

Escolha sessão em cookie ou JWT e escreva o porquê num ADR. Depois:

1. Cadastro e login com senha em hash. A mensagem de erro é igual para e-mail inexistente e
   senha errada.
2. Um guard lê a identidade, e outro confere o papel.
3. A regra "só o dono ou um atendente lê" fica na **consulta** ou no service, nunca só na tela.
4. Limite de tamanho do corpo, CORS com origem explícita e SQL sempre com parâmetros.

| Situação | Resposta | Por quê |
|---|---|---|
| sem login | 401 | a API não sabe quem é |
| logado sem o papel | 403 | sabe quem é e recusa |
| chamado de outra pessoa | 404 | 403 confirmaria que o chamado existe |

**Pronto quando:** existe um teste para cada linha da tabela, e o de acesso cruzado usa dois
usuários reais.

### 1.9 · Docker, CI e deploy

1. Dockerfile em dois estágios, rodando com usuário sem privilégio.
2. Compose com API e PostgreSQL. A API só sobe depois do health check do banco.
3. `GET /health` diz se o processo vive, e `GET /ready` diz se o banco responde.
4. Log em JSON com `requestId`, sem senha, token ou texto do chamado.
5. CI com lint, tipos, testes e build da imagem. Migration roda antes da versão nova.

```sh
docker compose up --build --wait
curl -i http://localhost:3000/health
```

**Pronto quando:** alguém clona, roda um comando e abre um chamado. A versão publicada
responde no endereço público.

**Gate da Etapa 1:** apague uma rota e refaça sem IA, com os testes passando. Explique em 5 minutos.

## Etapa 2 · A primeira IA

### 2.3 · Interface

```sh
npm create vite@latest apps/web -- --template react-ts
cd apps/web
npm install @tanstack/react-query react-router zod
```

![Lista de chamados, com filtro, situação e estados](../../docs/telas/ticketatlas-lista.png)

![Detalhe do chamado, com resumo da IA e histórico](../../docs/telas/ticketatlas-detalhe.png)

As outras telas estão em [Telas do front](../../docs/telas/README.md).

Primeiro um formulário em HTML com `fetch`, para ver o que o React resolve. Depois três telas:
lista, detalhe e abertura. Todas mostram carregando, vazio e erro. Desabilite o botão enquanto
envia, porque dois cliques não podem abrir dois chamados.

### 2.4 · Redis: limite e cache

Faça o [Limitador Redis](../19-mini-redis/README.md) e traga-o como guard. Use limite por usuário
nas rotas de IA e no login (aqui, por conta e por endereço). Coloque em cache só a contagem por status.

**Pronto quando:** o limite vale com duas instâncias da API, e a API responde com o Redis parado.
Escreva o que acontece com o limite nesse caso e teste.

### 2.5 e 2.6 · Fila e resumo por IA

Faça a [Fila de resumos](../20-mini-bullmq/README.md) e traga o worker.

```mermaid
sequenceDiagram
  autonumber
  actor U as Solicitante
  participant A as API
  participant DB as PostgreSQL
  participant Q as BullMQ
  participant W as Worker
  participant L as Provedor de LLM
  U->>A: POST /tickets
  A->>DB: INSERT ticket com summary_status pending
  A-->>U: 201 (não espera a IA)
  A->>Q: job só com ticketId
  Q->>W: entrega o job
  W->>L: título e texto, com tempo limite
  alt resposta válida no schema
    W->>DB: grava resumo, prioridade, modelo e versão do prompt
  else inválida ou provedor fora
    W-->>Q: falha e tenta de novo com espera
  end
```

- O chamado é gravado antes do job. Se a fila estiver fora, uma varredura acha os `pending` e enfileira.
- A saída passa por um schema. Prioridade fora da lista é falha, não texto na tela.
- A IA **sugere** a prioridade. O atendente confirma, e o sistema guarda os dois valores.
- Guarde modelo, versão do prompt, tokens e tempo de cada chamada.
- Nos testes, use sempre um provedor falso.

**Pronto quando:** com o provedor desligado, abrir chamado responde 201. Ao religar, o resumo
pendente sai sem ninguém reenviar.

**Gate da Etapa 2:** repita essa demonstração em vídeo curto. Depois, publique o README do portfólio.

## Etapa 3 · Respostas com fonte

### 3.3 · Serviço Python e contrato

```sh
uv init services/ai
cd services/ai
uv add fastapi uvicorn pydantic httpx "psycopg[binary]" pgvector
uv add --dev pytest ruff
```

Defina o contrato antes do código: pedido com `question`, `requestId` e papel do usuário;
resposta com `answer`, `citations` e `abstained`. O papel vem da API, nunca do navegador, e o
serviço não fica exposto à internet. A API usa tempo limite e trata resposta fora do contrato.

### 3.4 · Ingestão

Escreva de 20 a 30 guias fictícios em Markdown, alguns só para atendentes. O caminho é: ler,
limpar, dividir, gerar embedding e gravar. Use o hash do conteúdo para saber se algo mudou.

**Pronto quando:** rodar duas vezes não duplica nada, e apagar um trecho do guia apaga o chunk.

### 3.5 a 3.7 · Buscar, ordenar e responder

```mermaid
flowchart LR
  Q[Pergunta e papel] --> F{Filtro de permissão no SQL}
  F --> V[Busca vetorial]
  F --> T[Busca de texto]
  V --> M[Fusão dos rankings]
  T --> M
  M --> R[Reranking]
  R --> E{Há evidência?}
  E -->|sim| A[Resposta com citações]
  E -->|não| N[Não encontrei nos guias]
```

1. Comece só com a busca vetorial e meça. Cada peça nova entra se a métrica melhorar.
2. O filtro de permissão fica **dentro** da consulta. Filtrar depois ainda leva texto proibido ao modelo.
3. O código confere se cada citação aponta para um trecho que foi mesmo recuperado.
4. Sem evidência suficiente, responda que não encontrou.
5. Na tela, a resposta aparece aos poucos, mostra a fonte e aceita "não ajudou" (`f43-chat-ia`).

![Pergunta aos guias, com fonte, e o caso sem evidência](../../docs/telas/ticketatlas-respostas.png)

### 3.8 · Avaliação

Escreva de 30 a 50 perguntas com a resposta esperada e o trecho certo. Inclua perguntas sem
resposta e perguntas sobre guias proibidos. Separe um conjunto que você não olha ao ajustar.

| Métrica | Pergunta que responde |
|---|---|
| recall@5 | o trecho certo está entre os 5 primeiros? |
| MRR | em que posição ele aparece? |
| fidelidade | a resposta diz só o que está no trecho? |
| abstenção correta | ela se cala quando deve? |
| vazamento | algum guia proibido apareceu? O limite é zero |

Se usar um modelo como juiz, compare com pelo menos 30 notas suas antes de confiar nele.

**Pronto quando:** você planta uma piora, e o CI reprova o PR.

### 3.9 · RabbitMQ na ingestão

Faça o [Guias com RabbitMQ](../22-mini-rabbitmq/README.md) e troque a chamada direta por mensagem.
Escreva um ADR: por que RabbitMQ aqui e BullMQ nos resumos.

**Gate da Etapa 3:** escolha um erro real do RAG, explique a causa e corrija com números, sem IA.

## Etapa 4 · Agente em produção

### 4.1 e 4.2 · Loop, tools e MCP

Escreva o loop à mão antes de qualquer framework: o modelo pede uma tool, o código valida os
argumentos, executa e devolve o resultado. Limite passos, tempo e custo por execução.

| Tool | Efeito | Precisa de aprovação? |
|---|---|---|
| `search_guides` | leitura | não |
| `get_ticket` | leitura, com a permissão do usuário | não |
| `propose_status_change` | cria proposta | sim |
| `propose_refund` | cria proposta | sim |

Depois exponha as tools de leitura num servidor MCP em TypeScript. O agente age com a permissão
de quem pediu, nunca com uma conta que pode tudo.

Com o laço à mão funcionando, refaça em LangChain e LangGraph (`f41-langchain`) e escreva um ADR: o que
o framework tirou de você e o que passou a esconder.

### 4.3 · Aprovação

```mermaid
sequenceDiagram
  autonumber
  participant G as Agente
  participant A as API
  participant DB as PostgreSQL
  actor H as Atendente
  G->>A: propose_refund(ticketId, valor)
  A->>DB: proposta pending com hash dos argumentos
  A-->>G: proposalId (nada foi executado)
  H->>A: aprova a proposta que está vendo
  A->>DB: BEGIN e trava a proposta
  A->>A: confere hash, prazo, papel e limite
  A->>DB: estorno, auditoria e outbox
  A->>DB: COMMIT
  A-->>H: estorno registrado
```

Quem recusa é o código, não o prompt. O agente não tem uma tool que executa. Se os argumentos
mudarem depois da aprovação, o hash não bate, e a API recusa.

![Cartão de aprovação: o que muda, quem pediu e o prazo](../../docs/telas/ticketatlas-aprovacao.png)

### 4.4 · Estornos

Dinheiro **simulado**, em centavos inteiros. Regras: a soma dos estornos nunca passa do valor do
pedido, cada papel tem um limite, e quem propõe não aprova.

- `UNIQUE` na chave de idempotência. A mesma chave com valor diferente recebe 409.
- A linha do pedido é travada antes de somar os estornos anteriores.
- O evento vai para a `outbox` na mesma transação. Um relay publica depois.

**Pronto quando:** 20 pedidos iguais e simultâneos geram um estorno. Dois pedidos diferentes, que
juntos passam do valor, geram só um.

### 4.5 · Segurança de IA

Escreva `docs/ameacas.md` e tente 10 ataques: instrução escondida num guia, num chamado e num
comentário; pedido para revelar chamado alheio; argumento fora do limite; aprovação falsa no texto;
dado pessoal na resposta, entre outros. Cada um vira teste. Antes de chegar ao provedor, e-mail e CPF viram
etiquetas (`f41-dados-pessoais`).

### 4.6 · Custo e observabilidade

Um só `traceId` atravessa API, worker, Python e provedor. Meça custo por resposta e p95, faça
**uma** mudança (cache de prompt, modelo menor numa parte ou menos contexto) e rode as mesmas
avaliações. Só fica se a qualidade não cair além do limite que você definiu antes.

Toda chamada a modelo passa por uma porta única, com provedor reserva e orçamento (`f51-gateway-modelos`).
Em produção, avalie uma amostra e solte versões por canário (`f49-evals-producao`).

### 4.7 · Kafka

Faça o [Histórico com Kafka](../23-mini-kafka/README.md) e escreva o ADR. Não é preciso colocá-lo no
produto. É o primeiro corte se faltar tempo.

### 4.8 · Operação

Defina um SLO, um alerta que alguém atende e um limite de gasto. Faça backup, restaure num banco
novo e cronometre. Publique uma versão com defeito e volte à anterior. A nuvem é a AWS; confira o
preço antes e apague o que não usar.

**Gate da Etapa 4:** defenda a arquitetura e investigue um incidente simulado sem IA. Escreva um
postmortem de uma página.

## Estrutura de pastas

```text
ticketatlas/
├── apps/
│   ├── api/                        NestJS com Fastify
│   │   ├── src/
│   │   │   ├── tickets/
│   │   │   │   ├── domain/         tipos e canChangeStatus, sem framework
│   │   │   │   ├── tickets.service.ts
│   │   │   │   ├── tickets.controller.ts
│   │   │   │   ├── ticket.repository.ts     interface e token
│   │   │   │   ├── postgres-ticket.repository.ts
│   │   │   │   └── tickets.module.ts
│   │   │   ├── auth/               login e guards (1.8)
│   │   │   ├── summaries/          fila, worker e provedor (2.5)
│   │   │   ├── answers/            cliente do serviço Python (3.3)
│   │   │   ├── proposals/          propostas e aprovações (4.3)
│   │   │   ├── refunds/            estornos e outbox (4.4)
│   │   │   ├── main.ts             processo da API
│   │   │   └── worker.ts           processo do worker
│   │   ├── migrations/
│   │   └── test/                   contrato HTTP e concorrência
│   ├── web/                        React com Vite (2.3)
│   └── mcp/                        servidor MCP (4.2)
├── services/ai/                    FastAPI: ingestão, busca e resposta (3.3)
├── guides/                         guias fictícios
├── evals/                          perguntas, rubricas e relatórios (3.8)
├── docs/                           adr/, ameacas.md, custos.md e runbook.md
├── compose.yaml  .env.example  README.md  README.en.md
```

Crie cada pasta só quando chegar à unidade dela.

| Pasta | Pode importar | Não pode importar |
|---|---|---|
| `domain/` | nada do projeto | NestJS, banco, HTTP |
| `*.service.ts` | `domain/` e a interface do repositório | `pg`, objetos de requisição |
| `*.repository.ts` | `domain/` e `pg` | service e controller |
| `*.controller.ts` | service | SQL |

As dependências apontam para dentro. Por isso o service não muda quando a memória vira PostgreSQL.

## Modelo de dados

```mermaid
erDiagram
  USERS ||--o{ TICKETS : abre
  TICKETS ||--o{ TICKET_EVENTS : registra
  TICKETS ||--o{ COMMENTS : recebe
  TICKETS ||--o| AI_SUMMARIES : tem
  GUIDES ||--|{ CHUNKS : "dividido em"
  TICKETS ||--o{ PROPOSALS : motiva
  PROPOSALS ||--o| APPROVALS : recebe
  ORDERS ||--o{ TICKETS : "assunto de"
  ORDERS ||--o{ REFUNDS : estorna
  PROPOSALS ||--o| REFUNDS : executa
  USERS {
    int id PK
    text email UK
    text password_hash
    text role "requester | agent | manager"
  }
  TICKETS {
    int id PK
    text title "1 a 80 caracteres"
    text status "open | in_progress | closed"
    int requester_id FK
    int agent_id FK "null = sem atendente"
    int order_id FK "null = sem pedido"
    timestamptz created_at
  }
  TICKET_EVENTS {
    int id PK
    int ticket_id FK
    text from_status
    text to_status
    int changed_by FK
    timestamptz at
  }
  COMMENTS {
    int id PK
    int ticket_id FK
    int author_id FK
    text body
  }
  AI_SUMMARIES {
    int ticket_id PK
    text status "pending | done | failed"
    text summary
    text suggested_priority
    text model
    text prompt_version
  }
  GUIDES {
    uuid id PK
    text title
    text content_hash
    text allowed_roles "lista"
  }
  CHUNKS {
    uuid id PK
    uuid guide_id FK
    int position
    text body
    vector embedding
  }
  PROPOSALS {
    uuid id PK
    int ticket_id FK
    text tool
    jsonb args
    text args_hash
    text status
    timestamptz expires_at
  }
  APPROVALS {
    uuid proposal_id PK
    int approved_by FK
    timestamptz at
  }
  ORDERS {
    int id PK
    int total_cents
  }
  REFUNDS {
    uuid id PK
    int order_id FK
    uuid proposal_id FK
    int amount_cents "maior que zero"
    text idempotency_key UK
  }
  OUTBOX {
    uuid id PK
    text type
    jsonb payload
    timestamptz published_at "null = pendente"
  }
```

Cada tabela nasce na migration da unidade que a usa. Não crie tudo na Etapa 1.

## O que escrever à mão

| Etapa | À mão | O agente pode ajudar |
|---|---|---|
| 1 | rotas, SQL, autenticação e testes | explicar, dar pista e revisar depois; no fim, uma tarefa repetida |
| 2 | primeiro limitador, primeira fila e primeira saída validada | telas e CRUD que você já domina |
| 3 | chunking, métricas e gabarito das avaliações | scripts, código repetitivo e CI |
| 4 | permissões, transação, outbox e lista de ameaças | o restante, em tarefas pequenas |

Conceito novo é sempre manual. Os níveis L1 a L4 e seus critérios estão em
[Programar com agentes](../../docs/plano-reorg/03-agentes.md).

## O que o repositório final mostra

- [ ] README em português e em inglês, com diagrama e uma demo curta.
- [ ] ADRs: sessão ou JWT, BullMQ e RabbitMQ, Kafka, workflow ou agente.
- [ ] OpenAPI publicado e contrato entre TypeScript e Python testado nos dois lados.
- [ ] Relatório de avaliação com data, conjunto usado e limites conhecidos.
- [ ] Relatório de custo, lista de ameaças e runbook com o tempo do restore.
- [ ] Nenhum segredo no histórico do Git.

## Opcional, fora do caminho

Nada daqui é exigido. Faça se quiser ver o mecanismo por dentro.

### Comparar servidores: `node:http`, Express, Fastify e NestJS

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

**No caminho principal:** `node:http` no `ts-09`, Express no miniprojeto 1 e NestJS sobre
Fastify daí em diante. O Fastify puro é a comparação opcional: reescreva só as rotas de
chamados, rode o mesmo contrato e meça com `autocannon`. Compare o código também, não só a velocidade.

### Construir do zero, sem framework

São dois exercícios para construir à mão o que os frameworks e as bibliotecas fazem. O objetivo é entender, não substituir em produção.

**Roteador HTTP próprio** (depois do `ts-09`, junto com a unidade
[`node-06`](../../exercises/03-node-core/unit-06-http-nativo-url-crypto/README.md)):

- `matchPath("/tickets/:id", "/tickets/7")` → `{ id: "7" }` ou `null`.
- Tabela de rotas `{ method, path, handler }` e resposta `404`/`405` corretas.
- Leitura do corpo com limite de tamanho (`413`) e `400` para JSON inválido.
- Middleware em cadeia: log com `requestId`, tempo de resposta e captura de erro (`500` sem vazar stack).
- **Pronto quando:** o contrato do `ts-09` passa sobre o seu roteador.

**Autenticação do zero** (antes de usar `bcrypt` e `jsonwebtoken`):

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

### Extensões

- **MuleSoft e Salesforce:** enviar um chamado como Case, com reenvio idempotente
  e substituto local da API externa nos testes.
