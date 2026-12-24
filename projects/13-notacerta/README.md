---
id: project-13-notacerta
title: NotaCerta · contas a pagar com IA, do documento ao lançamento
status: planned
trail: true
estimatedHours: 150
unlockAfter: null
---

# NotaCerta · contas a pagar com IA, do documento ao lançamento

**Na trilha:** opcional, depois da plate.ia. Usa tudo o que os quatro blocos ensinam. Cerca de
150 h com agentes de código, em 3 versões. A primeira, com 60 h, já serve para mostrar em entrevista.

## Problema e usuário

O auxiliar de um escritório contábil recebe notas em PDF ou foto, digita os campos e
confere com o pedido de compra. É lento, e um número trocado só aparece no fechamento.

**Métrica de sucesso:** parte das notas lançada sem digitação, com erro de até 1% nos
campos aprovados automaticamente.

**O difícil não é ler a nota. É saber quando não confiar na leitura.**

## O que há de avançado

- Um aplicativo completo: telas, API, banco, filas, serviço de IA, avaliação e operação.
- Várias empresas no mesmo sistema, com papéis e isolamento conferido também pelo banco.

- Extração de imagem e PDF com modelo de visão.
- Confiança calibrada por campo: 95% de confiança precisa acertar perto de 95% das vezes.
- Abstenção: na dúvida, o campo vai para uma pessoa.
- Regras fixas acima do modelo: soma e dígito verificador não são opinião.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  A([Auxiliar]) --> U[Enviar nota]
  A --> R[Revisar campos em dúvida]
  A --> P[Comparar com o pedido]
  A --> Q[Perguntar às políticas e contratos]
  A --> I[Pedir ao agente que investigue uma divergência]
  G([Gestor]) --> M[Ver acerto, cobertura e custo]
  G --> AP[Aprovar o que o agente propôs]
  AD([Administrador]) --> US[Gerir pessoas, papéis e políticas]
  U --> E[Extração] --> D{Pode lançar sozinha?}
  D -- sim --> L[Lançamento]
  D -- não --> R --> L
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Document {
    +id: string
    +sha256: string
    +status: DocumentStatus
    +uploadedAt: Date
  }
  class DocumentStatus {
    <<enumeration>>
    received
    extracted
    in_review
    posted
    rejected
  }
  class Field {
    +name: string
    +value: string
    +confidence: number
    +source: string
    +decision: string
  }
  class RuleResult {
    <<value>>
    +rule: string
    +passed: boolean
    +detail: string
  }
  class Review {
    +field: string
    +before: string
    +after: string
    +reviewer: string
  }
  class Posting {
    +id: string
    +totalCents: number
    +postedAt: Date
  }
  class ExtractorClient {
    <<service>>
    +extract(document) Field[]
  }
  Document --> DocumentStatus
  Document "1" *-- "0..*" Field
  Document "1" *-- "0..*" RuleResult
  Document "1" *-- "0..*" Review
  Document "1" --> "0..1" Posting : gera no máximo um
  ExtractorClient ..> Field : produz
  style Document fill:#bbf7d0,stroke:#15803d,color:#052e16
  style DocumentStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style Field fill:#bbf7d0,stroke:#15803d,color:#052e16
  style RuleResult fill:#fef9c3,stroke:#a16207,color:#422006
  style Review fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Posting fill:#bbf7d0,stroke:#15803d,color:#052e16
  style ExtractorClient fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Telas

![Fila de revisão: a nota ao lado dos campos, com o motivo da dúvida](../../docs/telas/notacerta-revisao.png)

![Fila de notas](../../docs/telas/notacerta-lista.png)

![Perguntar às políticas](../../docs/telas/notacerta-pergunta.png)

![Aprovar proposta do agente](../../docs/telas/notacerta-aprovacao.png)

![Foto da nota](../../docs/telas/notacerta-celular.png)

| Tela | Quem usa | O que precisa mostrar |
|---|---|---|
| Entrar | todos | erro igual para e-mail inexistente e senha errada |
| Notas | auxiliar | envio, andamento e situação de cada nota |
| Revisão | auxiliar | imagem ao lado dos campos, com o motivo da dúvida |
| Perguntar | auxiliar | resposta aos poucos, fonte com trecho e "não encontrei" |
| Aprovações | gestor | proposta do agente, valores e o que vai mudar |
| Qualidade | gestor | acerto, cobertura, custo por nota e canário |
| Pessoas e políticas | administrador | papéis e documentos visíveis para cada papel |

Toda tela tem os estados carregando, vazio, erro e sem permissão.

### Arquitetura

```mermaid
flowchart LR
  WEB[React] --> API[API NestJS com Fastify]
  API --> PG[(PostgreSQL com RLS e pgvector)]
  API --> S3[(arquivos em S3)]
  API --> RD[(Redis: limite e cache)]
  API --> BQ[[BullMQ: avisos e relatórios]]
  API --> OB[outbox] --> RQ[[RabbitMQ]]
  RQ --> EX[Extrator em Python] --> GW
  RQ --> IX[Indexador de políticas] --> PG
  API -->|contrato HTTP| AI[Serviço de IA · FastAPI]
  AI --> RAG[busca híbrida e reranking] --> PG
  AI --> AG[agente com LangGraph] -->|MCP| TL[tools da API] --> API
  AI --> GR[guardrails e dados pessoais] --> GW[gateway de modelos]
  GW --> P1{{provedor principal}}
  GW --> P2{{provedor reserva ou modelo local}}
  OB --> KF[[Kafka: histórico para auditoria]]
  API -. traces .-> OT[OpenTelemetry e Langfuse]
  AI -. traces .-> OT
```

### Banco de dados (ER)

```mermaid
erDiagram
  TENANTS ||--o{ USERS : tem
  TENANTS ||--o{ DOCUMENTS : possui
  TENANTS ||--o{ POLICIES : define
  POLICIES ||--|{ CHUNKS : "dividida em"
  DOCUMENTS ||--o{ PROPOSALS : motiva
  PROPOSALS ||--o| APPROVALS : recebe
  DOCUMENTS ||--o{ FIELDS : tem
  DOCUMENTS ||--o{ REVIEWS : recebe
  DOCUMENTS ||--o| POSTINGS : gera
  DOCUMENTS {
    uuid id PK
    uuid tenant_id FK "toda tabela tem, com RLS"
    text sha256 "único por empresa"
    text status
  }
  USERS {
    uuid id PK
    uuid tenant_id FK
    text role "clerk | manager | admin"
  }
  CHUNKS {
    uuid id PK
    uuid policy_id FK
    text body
    vector embedding
  }
  PROPOSALS {
    uuid id PK
    text tool
    jsonb args
    text args_hash
    text status
  }
  APPROVALS {
    uuid proposal_id PK
    uuid approved_by FK
  }
  FIELDS {
    uuid document_id FK
    text name
    text value
    numeric confidence
    text decision "auto | review"
  }
  REVIEWS {
    uuid document_id FK
    text field
    text before
    text after
  }
  POSTINGS {
    uuid id PK
    uuid document_id FK
    bigint total_cents
  }
```

### Estrutura de pastas

```text
notacerta/
├── apps/api/            NestJS: empresas, notas, revisão, aprovações, outbox
├── apps/web/            React: as sete telas
├── apps/mcp/            tools de leitura e de proposta
├── services/ai/         FastAPI: extração, busca, agente, guardrails e gateway
├── data/generator/      cria notas e políticas fictícias com gabarito
├── evals/               conjuntos separados, relatórios e calibração
├── infra/               compose, CI, AWS e alertas
└── docs/                spec, ameaças, ADRs, custo e runbook
```

## Tudo o que você estudou está aqui

Cada linha é uma fase da trilha. No fim do projeto, troque a última coluna pelo link do arquivo que prova.

| Fase da trilha | Onde aparece | Como provar |
|---|---|---|
| `f01` JavaScript | regras puras de soma e calibração | `comece/nota.test.ts` verde |
| `f00` Ambiente e Web | repositório, lint, variáveis, HTTP | clonar e subir com um comando |
| `f06` TypeScript | tipos e validação em todas as entradas | `tsc` sem erro e sem `any` nas bordas |
| `f45` HTTP e Express | contrato e tratamento de erro | teste de contrato; um webhook de teste em Express |
| `f44` NestJS e Fastify | módulos, guards e injeção | troca de repositório em teste |
| `f03` SQL | esquema, índices e transações | `EXPLAIN` antes e depois |
| `f26` API do TicketAtlas | login, papéis e Docker | 401, 403 e 404 testados |
| `f42` Design e arquitetura | camadas, contrato, RBAC e RLS | duas empresas, zero vazamento |
| `f53` Prática 1 | publicação e desenho | endereço público no ar |
| `f08` Fundamentos de IA | extração com visão, saída com schema, custo | relatório de acerto por campo |
| `f28` HTML e DOM | formulário de envio acessível | uso só com teclado |
| `f43` React | as sete telas e o chat | testes de tela e captura no README |
| `f46` Redis e BullMQ | limite de uso, cache, avisos | limite vale com 2 instâncias |
| `f47` Prática 2 | provedor fora do ar | envio de nota continua funcionando |
| `f34` Python | serviço de IA e gerador | pytest no CI |
| `f40` Matemática e ML | calibração e escolha do corte | gráfico de confiança contra acerto |
| `f35` RAG | perguntas às políticas e aos contratos | resposta com fonte e abstenção |
| `f49` Avaliação | extração, busca, agente e canário | uma piora plantada reprova o PR |
| `f07` RabbitMQ | nota enviada dispara a extração em Python | matar o extrator não perde nem duplica |
| `f50` Prática 3 | permissão na busca | política de outra empresa nunca aparece |
| `f41` Agentes e segurança | agente que investiga divergência, MCP, guardrails | 10 ataques viram testes |
| `f48` Transação, outbox e Kafka | lançamento único e histórico para auditoria | reler o histórico dá o mesmo total |
| `f10` AWS, CI e observabilidade | deploy, traces, métricas e alertas | um `traceId` da tela ao provedor |
| `f51` Prática 4 | custo, canário, volta e restore | restore cronometrado |

Kafka e modelo local entram porque você estudou os dois, não porque este volume exige. Diga isso na
entrevista: saber quando **não** usar também conta.

## Passo a passo

### Passo 1 · Spec, gerador e núcleo

Comece por [`comece/`](comece/): CNPJ, corte de confiança e decisão de lançar. Os testes estão prontos.

```sh
node --test projects/13-notacerta/comece/nota.test.ts
mkdir notacerta && cd notacerta && git init
mkdir -p apps/api apps/web apps/mcp services/ai data/generator evals infra docs
```

Escreva a spec com 5 critérios. Depois crie o gerador: layouts variados, ruído, rotação,
sombra e baixa resolução. Separe um conjunto que você só usa para medir.

### Passo 2 · Marcos

| # | Marco | Pronto quando | Horas |
|---|---|---|---|
| | **Versão 1 · lê e revisa** | **dá para mostrar em entrevista** | **60** |
| 1 | Notas fictícias | 300 notas com gabarito, e a mesma semente gera o mesmo conjunto | 8 |
| 2 | Base com empresas e papéis | duas empresas, três papéis, RLS e CI bloqueando o merge | 14 |
| 3 | Extração medida | relatório de acerto por campo, com custo por nota | 14 |
| 4 | Regras, revisão e telas | soma errada ou CNPJ inválido nunca é lançado sozinho | 16 |
| 5 | Calibração | campos aprovados sozinhos erram até 1%, com a cobertura publicada | 8 |
| | **Versão 2 · responde e investiga** | **IA com fonte, agente e aprovação** | **50** |
| 6 | Perguntas às políticas | resposta com fonte, abstenção e permissão, com recall@5 e MRR | 18 |
| 7 | Agente de divergência | propõe, não executa; quem propõe não aprova | 18 |
| 8 | Guardrails e dados pessoais | 10 ataques viram testes, e nenhum CPF chega ao provedor ou ao log | 14 |
| | **Versão 3 · opera** | **alguém confiaria em produção** | **40** |
| 9 | Eventos | reenviar gera um só lançamento, e o histórico pode ser relido | 10 |
| 10 | Observabilidade e custo | um trace da tela ao provedor, painel, alerta e orçamento por empresa | 12 |
| 11 | Avaliação contínua | canário com regra de volta escrita antes, e caso ruim vira teste | 8 |
| 12 | Publicação | AWS, volta de versão, restore cronometrado e vídeo de 3 minutos | 10 |

Com 5 h por semana, a versão 1 leva cerca de 12 semanas, e o projeto inteiro, cerca de 30. Publique a
cada versão e comece a se candidatar na primeira.

### Passo 3 · Como calibrar

Agrupe os campos por faixa de confiança e compare com o acerto real de cada faixa.
Escolha o corte pelo erro que você aceita, não por parecer alto. Meça de novo a cada
troca de prompt ou de modelo.

## Quem escreve o quê

O projeto usa agentes de código no nível L4. O agente só escreve o que você já fez
sozinho e sabe reprovar.

- **Você, sem IA:** a spec, o conjunto de avaliação, as regras fixas, a escolha do corte, o RLS e os papéis, o lançamento único, a aprovação e a lista de ameaças.
- **Claude Code, Codex ou ChatGPT, com seu plano aprovado:** telas, envio de arquivos, gerador, CRUD, scripts, infraestrutura e testes extras. Cerca de 70 a 80% do código.
- **Um escreve, o outro revisa.** Em dinheiro, permissão e concorrência, o segundo agente recebe a spec e o diff, não a conversa.
- **Todo marco termina** com uma mudança pequena feita sem IA e uma explicação de 5 minutos.

## O que você reaproveita

| Aprendido em | Onde aparece aqui |
|---|---|
| Etapa 1 | API, autenticação, transação e chave única |
| Etapa 2 | fila, nova tentativa, saída estruturada e React |
| Etapa 3 | avaliação, análise de erros e serviço Python |
| Etapa 4 | aprovação humana, outbox, custo e defesa contra injection |

## Dados, limites e riscos

- Use só notas fictícias. Nunca notas de clientes, da família ou da faculdade.
- O projeto não calcula nem promete apuração de imposto.
- PDF é entrada não confiável: limite tamanho e páginas e trate o texto como dado.
- Guarde o mínimo e defina quando apagar os arquivos.

## Entrevista e portfólio

- **Frase central:** "automatizei X% com erro Y; o resto foi para revisão, a este custo por nota".
- **Pergunta provável:** por que não aprovar tudo que o modelo diz ter 90% de confiança?
- **Mostre:** o gráfico de calibração, três erros reais e a fila de revisão funcionando.

O núcleo em `comece/` já tem testes. O resto do código nasce no repositório próprio do projeto. Use a [rubrica do Forge](../README.md#rubrica-por-projeto).
