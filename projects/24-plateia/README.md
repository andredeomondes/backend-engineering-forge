---
id: project-24-plateia
title: Plateia · ingressos com mapa de lugares e assistente de IA
status: available
trail: true
estimatedHours: 65
unlockAfter: null
---

# Plateia · ingressos com mapa de lugares e assistente de IA

**Na trilha:** projeto final, do Bloco 1 ao Bloco 4 ([ADR 0012](../../docs/adr/0012-quatro-blocos-plateia.md)).
Cerca de 65 h com agentes de código, em 4 versões. A v1 já serve para se candidatar. O nome é provisório.

## Problema e usuário

Grupos de teatro, cineclubes e atléticas vendem lugar por mensagem e anotam numa planilha. O mesmo
lugar sai duas vezes, a conferência na porta atrasa o evento, e as mesmas dúvidas chegam o dia todo.

**Métrica de sucesso:** nenhum lugar duplicado e menos tempo na porta, medidos em eventos de verdade.

**O difícil não é vender o ingresso. É duas pessoas quererem a mesma cadeira ao mesmo tempo, e um
assistente que ajuda sem nunca comprar sozinho.**

**Dados:** no repositório público, pessoas, eventos e pagamentos são sempre fictícios.

## As quatro versões

```mermaid
flowchart LR
  V1["v1 · reserva no ar<br/>mapa, prazo, ingresso"] --> V2["v2 · assistente<br/>RAG, agente, MCP, evals"]
  V2 --> V3["v3 · operação<br/>pagamento de teste, carga, painel"]
  V3 --> V4["v4 · memória<br/>Mem0, cache semântico, Telegram"]
```

| Versão | Bloco | Horas | Pronta quando |
|---|---|---|---|
| Escopo | 1 | 4 | uma pessoa que organiza eventos leu a página e concordou |
| v1 | 2 | 23 | 200 pessoas disputam 50 lugares, e nenhum sai duas vezes |
| v2 | 3 | 18 | uma piora plantada reprova o PR, e nenhum ataque segura lugar |
| v3 | 4 | 10 | o aviso de pagamento repetido 20 vezes confirma uma vez |
| v4 | 4 | 10 | a memória ganha da versão simples, ou sai |

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  V([Visitante]) --> B[Buscar evento]
  C([Comprador]) --> L[Escolher lugares]
  C --> I[Ver ingresso e QR code]
  C --> A[Conversar com o assistente]
  O([Organizador]) --> E[Criar evento e montar a sala]
  O --> P[Importar planilha]
  O --> S[Ver vendas e participantes]
  F([Portaria]) --> Q[Ler QR code na entrada]
  D([Admin]) --> R[Gerir pessoas e papéis]
  D --> M[Ver qualidade e custo da IA]
  A -. propõe lugares .-> L
```

| Papel | Pode | Não pode |
|---|---|---|
| visitante | ver evento publicado e mapa | segurar lugar |
| comprador | segurar, confirmar e ver os **próprios** ingressos | ver pedido de outra pessoa |
| portaria | ler ingressos do evento em que foi escalada | ver vendas |
| organizador | tudo dos **próprios** eventos | ver evento de outro organizador |
| admin | pessoas, papéis e painel de IA | comprar no lugar de alguém |

### Arquitetura

O ponto de chegada. A v1 tem só web, API, worker, PostgreSQL e Redis.

```mermaid
flowchart TB
  N([Navegador]) --> W[Web · React]
  T([Telegram · v4]) --> A
  X([Cliente MCP · v2]) --> MC[Servidor MCP · Python]
  W -->|HTTP| A[API · NestJS]
  A --> P[(PostgreSQL + pgvector)]
  A --> R[(Redis: limite e cache)]
  A -->|hora marcada| BQ[[BullMQ]] --> K[Worker Node]
  K --> P
  A -->|outbox| RQ[[RabbitMQ: aconteceu]]
  RQ --> K
  RQ --> IX[Indexador Python · v2]
  IX --> P
  A -->|contrato HTTP| IA[Assistente · FastAPI + LangGraph · v2]
  IA -->|tools, com o papel da pessoa| A
  IA --> P
  IA --> L{{Provedor de LLM}}
  MC --> P
  PG([Pagamento de teste · v3]) -->|webhook assinado| A
```

| Peça | Por que existe | Sem ela |
|---|---|---|
| PostgreSQL | decide quem fica com o lugar; guarda também os vetores | venda dupla |
| Redis | limite de uso dividido entre cópias da API, cache e base do BullMQ | cada cópia tem o seu limite |
| BullMQ | tarefa com hora marcada dentro do Node: soltar lugar, lembrar do evento | lugar preso para sempre |
| RabbitMQ | um acontecimento avisa vários serviços, em Node e em Python | a API chamaria cada um e cairia junto |
| Serviço Python | busca, agente e avaliação | reescrever essas bibliotecas em TypeScript |
| Mem0 (v4) | lembra do que ninguém previu | a tabela simples continua valendo |

**Escalar** aqui é subir mais cópias da API e do worker, porque nenhum dos dois guarda estado. Não é
dividir em microsserviços. Kafka fica de fora: o volume é pequeno, e ninguém precisa reler o histórico.

### Um pedido confirmado

```mermaid
sequenceDiagram
  autonumber
  actor C as Comprador
  participant A as API
  participant DB as PostgreSQL
  participant Q as RabbitMQ
  participant K as Worker Node
  participant Y as Serviço Python
  C->>A: POST /holds/7/confirm
  A->>DB: BEGIN, lugares vendidos, pedido e outbox
  A->>DB: COMMIT
  A-->>C: 201 com os ingressos
  A->>Q: pedido.confirmado (relay da outbox)
  par avisos
    Q->>K: enviar e-mail com o ingresso
  and vendas
    Q->>K: atualizar os totais do organizador
  and assistente
    Q->>Y: atualizar o que o assistente sabe
  end
```

### Grafo do agente

```mermaid
stateDiagram-v2
  [*] --> entender
  entender --> responder: dúvida
  entender --> procurar: quer lugar
  entender --> recusar: fora do assunto ou ataque
  responder --> [*]: com fonte ou "não encontrei"
  procurar --> sugerir: API devolve lugares livres
  sugerir --> confirmar: mostra evento, lugares e prazo
  confirmar --> segurar: a pessoa clicou em confirmar
  confirmar --> procurar: a pessoa mudou de ideia
  segurar --> [*]: lugar segurado ou já ocupado
  recusar --> [*]
  note right of confirmar
    o grafo para aqui e salva o estado
    texto na conversa não é confirmação
  end note
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class User {
    +id: number
    +name: string
    -passwordHash: string
  }
  class Event {
    +id: number
    +title: string
    +startsAt: Date
    +published: boolean
    +rulesVersion: number
    +publish() void
  }
  class Seat {
    +id: number
    +label: string
    +accessible: boolean
    +canBeHeldBy(user, now) boolean
  }
  class Hold {
    +id: number
    +expiresAt: Date
    +isExpired(now) boolean
  }
  class Order {
    +id: number
    +totalCents: number
    +refundableCents() number
  }
  class Ticket {
    +id: number
    +code: string
    +checkedInAt: Date
    +checkIn(now) void
  }
  User "1" --> "0..*" Event : organiza
  Event "1" *-- "1..*" Seat : tem
  User "1" --> "0..*" Hold : segura
  Hold "1" --> "1..6" Seat : prende
  Hold "1" --> "0..1" Order : vira
  Order "1" *-- "1..6" Ticket : gera
  Ticket "1" --> "1" Seat : vale para
  style User fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Event fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Seat fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Hold fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Order fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Ticket fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Banco de dados

**Este você desenha primeiro.** Abra a aba Mapa mental de `f53-reserva-lugar`: o quadro já tem as perguntas.
Só depois peça revisão. É o desenho que você vai defender na entrevista.

O seu diagrama precisa responder:

- Que regra impede dois ingressos para o mesmo lugar, mesmo com um erro no código?
- Onde fica o prazo da reserva, e quem confere se venceu?
- Como o banco separa os dados de dois organizadores?
- Que coluna guarda dinheiro, e em que unidade?
- Que índice cada tela precisa? Prove com `EXPLAIN`.

A parte da IA já vem pronta, porque depende das bibliotecas:

```mermaid
erDiagram
  EVENTS ||--o{ RULE_CHUNKS : "regras divididas em"
  USERS ||--o{ CONVERSATIONS : abre
  CONVERSATIONS ||--o{ PROPOSALS : gera
  USERS ||--o{ CONSENTS : autoriza
  USERS ||--o{ MEMORIES : tem
  RULE_CHUNKS {
    uuid id PK
    int event_id FK
    int rules_version
    text body
    tsvector search
    vector embedding
    text embedding_model
  }
  CONVERSATIONS {
    uuid id PK
    int user_id FK
    text channel "site ou telegram"
  }
  PROPOSALS {
    uuid id PK
    uuid conversation_id FK
    text action "hold_seats"
    jsonb args
    text args_hash
    text status "pending, executed, expired"
    timestamptz expires_at
  }
  CONSENTS {
    int user_id FK
    text kind "comum ou sensivel"
    timestamptz at
  }
  MEMORIES {
    int user_id FK
    text key
    text value
    timestamptz expires_at
  }
```

### Fluxo da reserva

**Este também é seu.** Desenhe a sequência de duas pessoas clicando na mesma cadeira, com a transação
visível, e o caso do prazo que vence no meio. A aula `f53-reserva-lugar` tem a animação e o exercício.

## Telas

As 26 telas estão em [docs/telas](../../docs/telas/README.md), com os estados de erro. Siga o conteúdo e
os estados; o estilo pode mudar.

![Página inicial](../../docs/telas/plateia-landing.png)

![Mapa de lugares](../../docs/telas/plateia-lugares.png)

![Painel do organizador](../../docs/telas/plateia-painel.png)

| Área | Telas | Versão |
|---|---|---|
| Público | inicial, inicial no celular, busca, evento, entrar, criar conta, recuperar senha | v1 |
| Compra | lugares, resumo, confirmado, meus ingressos, ingresso com QR code | v1 |
| Organizador | painel, novo evento, montar sala, importar planilha, participantes, portaria | v1 |
| Assistente | conversa, com fonte e cartão de confirmação | v2 |
| Operação | pagamento, pessoas e papéis, qualidade da IA, registro de ações | v3 |
| Pessoa | preferências e memória | v4 |
| Todas | estados: carregando, vazio, erro e sem permissão; cores e medidas | v1 |

## Passo a passo

Cada passo termina com testes verdes, um commit e uma linha no README do **seu** repositório.

### 0 · Escopo (Bloco 1)

1. Converse 30 minutos com quem organiza eventos (`f54-descoberta`).
2. Leve 2 ou 3 opções e uma recomendação (`f54-opcoes`).
3. Escreva `docs/escopo.md` em uma página (`f54-escopo`) e meça o "antes".
4. Desenhe o banco e a reserva.

### 1 · v1 no ar (Bloco 2)

Crie o repositório fora do Forge, por exemplo em `~/dev`:

```sh
mkdir plateia && cd plateia && git init
mkdir -p apps services docs/adr evals
npx @nestjs/cli new apps/api --package-manager npm --skip-git
npm create vite@latest apps/web -- --template react-ts
```

1. Contrato primeiro: rode `aceite/v1.test.ts` e veja tudo falhar.
2. Migration com as tabelas do seu desenho. Login, papéis e isolamento entre organizadores.
3. **Reserva à mão**, na ordem da aula. Depois, o job que solta o lugar (`f46-reserva-expira`).
4. Confirmar, gerar ingresso com código impossível de adivinhar e ler na portaria uma vez só.
5. Importar planilha (`f54-planilha`) e as telas da v1.
6. Docker, CI e deploy. `GET /health` e `GET /ready`.

| Rota | Quem | Sucesso | Recusas |
|---|---|---|---|
| `POST /events` com `{ title, startsAt, rows, seatsPerRow }` | organizador | 201 `{ id, title, published: false }` | 400, 401, 403 |
| `POST /events/:id/publish` | dono do evento | 200 | 404 |
| `GET /events` | todos | 200 `{ items, nextCursor }`, só publicados | 400 |
| `GET /events/:id/seats` | todos | 200 `[{ id, label, status }]`: `free`, `held` ou `sold` | 404 |
| `POST /events/:id/holds` com `{ seatIds }` | comprador | 201 `{ id, seatIds, expiresAt }` | 400, 401, 409 |
| `POST /holds/:id/confirm` | quem segurou | 201 `{ orderId, tickets: [{ id, code, seatId }] }` | 404, 409, 410 vencida |
| `DELETE /holds/:id` | quem segurou | 204 | 404 |
| `GET /me/tickets` | logado | 200, só os próprios | 401 |
| `POST /checkins` com `{ code }` | portaria do evento | 200 `{ seat }` | 403, 404, 409 já usado |
| `GET /events/:id/sales` | dono do evento | 200 `{ sold, capacity, totalCents }` | 404 |

Lugar, evento ou reserva de outra pessoa responde **404**, e não 403: 403 confirmaria que existe.

**Pronta quando:** `aceite/v1.test.ts` passa contra o endereço público, com duas cópias da API no ar.

### 2 · v2 com assistente (Bloco 3)

```sh
uv init services/ai && cd services/ai
uv add fastapi uvicorn pydantic langgraph langchain "psycopg[binary]" pgvector pika
uv add --dev pytest ruff
```

1. Regras do evento viram trechos, com `event_id` e `rules_version`. O RabbitMQ avisa o indexador.
2. Busca vetorial, medida. Depois texto, depois híbrida, depois rerank. **Cada peça fica se a nota subir.**
3. Resposta com fonte ou "não encontrei".
4. Agente em LangGraph, com o grafo acima. As tools chamam a **sua API**, com o papel da pessoa.
5. Proposta e confirmação: o botão confirma o `argsHash` que a tela mostrou.
6. Servidor MCP só de consulta (`f50-mcp-rag`).
7. Evals nas quatro camadas (`f49-camadas`), no CI.

| Tool do agente | Efeito | Confirmação |
|---|---|---|
| `buscar_eventos`, `buscar_regras`, `ver_lugares` | leitura | não |
| `propor_reserva` | cria proposta, sem segurar nada | sim, por botão |

| Rota | Sucesso | Recusas |
|---|---|---|
| `POST /assistant/messages` com `{ conversationId?, eventId?, text }` | 200 `{ conversationId, reply, citations: [{ source, quote }], abstained, proposal }` | 400, 401 |
| `POST /assistant/proposals/:id/confirm` com `{ argsHash }` | 201 com a reserva | 404, 409 |

`proposal` é `null` ou `{ id, action, args: { eventId, seatIds }, argsHash, expiresAt }`.

**Pronta quando:** `aceite/v2.test.ts` passa, e desligar o provedor de IA não atrapalha a compra.

### 3 · v3 em operação (Bloco 4)

1. Pagamento em **modo de teste**. O aviso do provedor chega por webhook assinado, repetido e fora de ordem.
2. Reembolso com limite por papel, chave de idempotência e auditoria (`f48-idempotencia-concorrencia`).
3. Um `traceId` da tela ao provedor de IA. Painel com nota, custo e p95.
4. Teste de carga publicado: 200 pessoas, 50 lugares, zero venda dupla.
5. Backup, restauração cronometrada e volta de versão. `docs/ameacas.md` com 10 ataques testados.

| Rota | Sucesso | Recusas |
|---|---|---|
| `POST /webhooks/payments` com `{ id, orderId, status }` e `x-signature` (HMAC SHA-256 do corpo, em hexadecimal) | 200, também quando repetido | 401 |
| `GET /orders/:id` | 200 `{ status, totalCents, refundedCents }` | 404 |
| `POST /orders/:id/refunds` com `{ amountCents }` e `Idempotency-Key` | 201 | 400, 403, 409 |

A partir da v3, evento pago nasce com `priceCents`, e confirmar a reserva cria o pedido `pending`. Os
ingressos saem quando o pagamento vira `paid`.

### 4 · v4 com memória e Telegram (Bloco 4)

1. Memória simples no PostgreSQL, com consentimento e tela para ver e apagar (`f55-memoria`).
2. Mem0 por trás da mesma interface, comparado com 20 conversas (`f55-mem0`). Fica se ganhar.
3. Cache exato e semântico só para dúvida pública (`f55-cache-semantico`).
4. Telegram com conta ligada por código (`f55-telegram`), usando o mesmo assistente.

| Rota | Sucesso | Recusas |
|---|---|---|
| `PUT /me/consents` com `{ comum, sensivel }` | 200 | 401 |
| `GET /me/memories` | 200 `[{ key, value }]` | 401 |
| `DELETE /me/memories` | 204 | 401 |

### 5 · Resultado

Escreva a página de resultado com antes, depois e limites (`f54-resultado`). É a primeira história da sua entrevista.

## O que você escreve e o que o agente escreve

IA liberada neste projeto. A regra é por parte:

| Você escreve à mão | Claude Code ou Codex escreve |
|---|---|
| escopo, especificação e decisões | telas, formulários e estilos |
| reserva do lugar e transação | cadastros e listagens |
| papéis e isolamento entre organizadores | Docker, CI e dados de exemplo |
| confirmação de pagamento sem repetir efeito | testes extras, depois dos seus |
| perguntas de avaliação e nota esperada | scripts, relatórios e documentação |
| limites e grafo do agente | refatorações pequenas |

Para tudo que o agente escreve: teste antes, mudança de até 200 linhas e você explica sem olhar. Guarde no
repositório o `docs/escopo.md`, o `AGENTS.md` e a pasta `evals/`: há vaga que pede para ver isso.

## Estrutura de pastas

```text
plateia/
├── apps/
│   ├── api/                      NestJS
│   │   ├── src/
│   │   │   ├── events/           evento, sala e publicação
│   │   │   ├── seats/
│   │   │   │   ├── domain/       canBeHeldBy e prazo, sem framework
│   │   │   │   ├── holds.service.ts
│   │   │   │   ├── holds.repository.ts      interface e token
│   │   │   │   ├── postgres-holds.repository.ts
│   │   │   │   └── holds.controller.ts
│   │   │   ├── orders/           pedido, ingresso, reembolso
│   │   │   ├── checkin/          portaria
│   │   │   ├── auth/             login, papéis e isolamento
│   │   │   ├── assistant/        cliente do serviço Python e propostas (v2)
│   │   │   ├── payments/         webhook assinado (v3)
│   │   │   ├── messaging/        outbox, RabbitMQ e BullMQ
│   │   │   ├── main.ts           processo da API
│   │   │   └── worker.ts         processo do worker
│   │   ├── migrations/
│   │   └── test/                 contrato e concorrência
│   └── web/                      React com Vite
│       └── src/
│           ├── pages/            uma pasta por área da tabela de telas
│           ├── components/       botão, campo, assento, cartão
│           ├── api/              cliente tipado
│           └── styles/tokens.css cores, letras e medidas
├── services/
│   ├── ai/                       FastAPI (v2)
│   │   ├── busca/                vetorial, texto, fusão e rerank
│   │   ├── agente/               grafo, tools e guardrails
│   │   ├── memoria/              interface, tabela e Mem0 (v4)
│   │   └── consumidor.py         RabbitMQ
│   └── mcp/                      servidor MCP de consulta (v2)
├── contracts/                    esquemas usados pelos dois lados
├── evals/                        casos, camadas e relatórios
├── docs/                         escopo.md, resultado.md, ameacas.md, runbook.md, adr/
├── compose.yaml  .env.example  AGENTS.md  README.md  README.en.md
```

Crie cada pasta só quando precisar. As dependências apontam para dentro: `domain/` não importa NestJS, banco nem HTTP.

## Onde cada fase da trilha aparece

| Fase | Parte da Plateia | Prova |
|---|---|---|
| `f01` JavaScript | regras de prazo e de lugar | testes de domínio verdes |
| `f00` Ambiente e Web | repositório, lint e variáveis | clonar e subir com um comando |
| `f06` TypeScript | tipos e validação nas entradas | `tsc` limpo e sem `any` nas bordas |
| `f45` HTTP e Express | contrato e erro | testes de aceite da v1 |
| `f03` SQL | esquema, índices e transação | `EXPLAIN` antes e depois |
| `f34` Python | serviço de IA | pytest no CI |
| `f54` Descoberta | escopo de uma página | organizador concordou |
| `f44` NestJS | módulos, guards e injeção | troca de repositório em teste |
| `f26` API completa | login, papéis e Docker | 401, 403 e 404 testados |
| `f42` Design e testes | camadas, RBAC e RLS | dois organizadores, zero vazamento |
| `f46` Redis e BullMQ | limite, cache e lugar que expira | lugar volta sozinho |
| `f28` HTML e DOM | formulários acessíveis | uso só com teclado |
| `f43` React | as telas | testes de tela |
| `f53` v1 | reserva, planilha e deploy | 200 pessoas, zero venda dupla |
| `f08` LLMs | chat com streaming e saída validada | saída fora do schema é recusada |
| `f47` IA no produto | descrição de evento sugerida | provedor fora, compra funciona |
| `f07` RabbitMQ | pedido confirmado avisa quatro consumidores | derrubar o Python não perde nada |
| `f40` Matemática | similaridade e escolha do limite | gráfico no ADR |
| `f35` Busca e RAG | regras do evento com fonte | tabela de recall por estratégia |
| `f49` Evals | quatro camadas no CI | piora plantada reprova o PR |
| `f41` Agentes e MCP | grafo, tools, MCP e guardrails | 10 ataques viram testes |
| `f50` v2 | assistente completo | aceite da v2 |
| `f48` Pagamento | webhook, reembolso e outbox | 20 avisos, um efeito |
| `f10` AWS e observabilidade | deploy, traces e alertas | um `traceId` de ponta a ponta |
| `f51` v3 | custo, painel e restauração | restore cronometrado |
| `f55` v4 | memória, cache e Telegram | comparação publicada |

## O que o repositório final mostra

- [ ] README em português e em inglês, com vídeo curto e link no ar.
- [ ] `docs/resultado.md` com antes, depois e limites.
- [ ] Teste de carga: pessoas, lugares, p95 e zero venda dupla.
- [ ] Relatório de evals por camada, com os erros à mostra.
- [ ] ADRs: BullMQ e RabbitMQ, pgvector e Qdrant, memória simples e Mem0.
- [ ] Nenhum segredo no histórico do Git.
