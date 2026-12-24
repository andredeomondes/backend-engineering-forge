---
id: project-15-diariovivo
title: DiárioVivo · o que está valendo hoje
status: planned
trail: true
estimatedHours: 150
unlockAfter: null
---

# DiárioVivo · o que está valendo hoje

**Na trilha:** opcional, depois da plate.ia · alternativa ao NotaCerta, para vagas jurídicas ou públicas. Cerca de 150 h com agentes de código, com todas as partes.

## Problema e usuário

Um pequeno fornecedor quer saber qual regra ou edital vale hoje, o que mudou e desde
quando. Os textos ficam espalhados em edições de diários oficiais.

**Métrica de sucesso:** acertar o que valia em uma data, sempre com trecho e edição.

**O difícil:** o trecho mais parecido com a pergunta pode estar revogado.

## O que há de avançado

- Busca com vigência no tempo.
- Extração de relações, como "altera" e "revoga".
- Versões de um mesmo ato, sem apagar o passado.
- Avaliação separada: relações, busca e resposta final.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  F([Fornecedor]) --> Q[Perguntar o que vale na data]
  F --> S[Assinar um tema] --> AL[Receber alerta de mudança]
  C([Curador]) --> V[Confirmar relações em dúvida]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Edition {
    +id: string
    +source: string
    +publishedOn: Date
    +sha256: string
  }
  class Act {
    +id: string
    +kind: string
    +number: string
  }
  class ActVersion {
    +validFrom: Date
    +validTo: Date
    +text: string
  }
  class Relation {
    +type: RelationType
    +confidence: number
    +confirmed: boolean
  }
  class RelationType {
    <<enumeration>>
    altera
    revoga
    prorroga
  }
  class Chunk {
    +content: string
    +embedding: vector
  }
  class Subscription {
    +topic: string
    +email: string
  }
  Edition "1" *-- "0..*" Act : publica
  Act "1" *-- "1..*" ActVersion
  Relation --> RelationType
  Relation "0..*" --> "1" Act : origem
  Relation "0..*" --> "1" Act : alvo
  ActVersion "1" *-- "0..*" Chunk
  Subscription ..> Act : acompanha
  style Edition fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Act fill:#bbf7d0,stroke:#15803d,color:#052e16
  style ActVersion fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Relation fill:#bbf7d0,stroke:#15803d,color:#052e16
  style RelationType fill:#fef9c3,stroke:#a16207,color:#422006
  style Chunk fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Subscription fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Arquitetura

```mermaid
flowchart LR
  COL[Coletor Python] --> MQ[(RabbitMQ)] --> PR[Separador de atos]
  PR --> RL[Extrator de relações] --> PG[(PostgreSQL e pgvector)]
  API[API NestJS] --> BS[Busca híbrida com filtro de data] --> PG
  BS --> RSP[Resposta com trecho e edição]
  RL --> ALT[Alertas por outbox]
```

### Banco de dados (ER)

```mermaid
erDiagram
  EDITIONS ||--o{ ACTS : publica
  ACTS ||--o{ ACT_VERSIONS : tem
  ACTS ||--o{ RELATIONS : origem
  ACT_VERSIONS ||--o{ CHUNKS : divide
  EDITIONS {
    uuid id PK
    text sha256 UK "reimportar não duplica"
    date published_on
  }
  ACTS {
    uuid id PK
    uuid edition_id FK
    text number
  }
  ACT_VERSIONS {
    uuid id PK
    uuid act_id FK
    date valid_from
    date valid_to "null = vigente"
  }
  RELATIONS {
    uuid source_id FK
    uuid target_id FK
    text type
    boolean confirmed
  }
  CHUNKS {
    uuid version_id FK
    text content
    vector embedding
  }
```

### Estrutura de pastas

```text
diariovivo/
├── services/collector/   baixa e identifica edições
├── services/parser/      atos, relações e vigência
├── services/search/      busca híbrida por data
├── apps/api/             perguntas, assinaturas e alertas
├── evals/                40 pares de relações e 40 perguntas com data
└── docs/                 fontes, termos de uso e privacidade
```

## O aplicativo completo

Este projeto só conta como projeto final se tiver todas as partes abaixo. É a mesma lista do
[NotaCerta](../13-notacerta/README.md#tudo-o-que-você-estudou-está-aqui), que mostra onde entra cada fase da trilha.
Com todas elas, conte cerca de 150 h. As horas dos marcos abaixo cobrem só o núcleo.

| Parte | Aqui |
|---|---|
| Telas | pergunta com data, linha do tempo do ato, curadoria e alertas |
| Empresas e papéis | fornecedor, curador e administrador, com temas por empresa |
| RAG com fonte | é o centro do produto: busca híbrida com filtro de vigência |
| Agente e aprovação | propõe a relação entre atos; o curador confirma |
| Guardrails e dados | nomes de pessoas nos diários tratados com finalidade e prazo |
| Avaliação | relações, busca e resposta medidas em separado, no CI |
| Observabilidade e custo | trace por pergunta e custo por edição importada |
| Filas e eventos | RabbitMQ na coleta, outbox nos alertas |
| Operação | reimportação segura, alerta de fonte fora do ar e restore |

![Tela principal](../../docs/telas/diariovivo-pergunta.png)

![Alertas](../../docs/telas/diariovivo-alertas.png)

![Confirmar relações](../../docs/telas/diariovivo-relacoes.png)

## Passo a passo

### Passo 0 · Núcleo com testes

Comece por [`comece/`](comece/): vigência em uma data e leitura de relações. Os testes estão prontos e falhando.

```sh
node --test projects/15-diariovivo/comece/vigencia.test.ts
```

### Passo 1 · Escolher a fonte

```sh
mkdir diariovivo && cd diariovivo && git init
mkdir -p services/collector services/parser services/search apps/api evals docs
```

Comece por um único diário e um tema. Leia os termos de uso e o ritmo permitido de acesso.

### Passo 2 · Marcos

| # | Marco | Pronto quando | Horas |
|---|---|---|---|
| 1 | Coleta | reimportar 200 edições não duplica nada | 14 |
| 2 | Relações | precisão e recall medidos em 40 pares anotados por você | 18 |
| 3 | Vigência | acerta 85% de 40 perguntas do tipo "o que valia em tal data?" | 18 |
| 4 | Resposta | cita trecho e data ou diz que não encontrou | 11 |
| 5 | Alertas | uma mudança gera um único alerta por assinante | 14 |

### Passo 3 · Comparar com o RAG comum

Rode as mesmas 40 perguntas sem o filtro de data. A diferença entre os dois números é a
história do projeto.

## Quem escreve o quê

O projeto usa agentes de código no nível L4. O agente só escreve o que você já fez
sozinho e sabe reprovar.

- **Você, sem IA:** a anotação dos 40 pares, as regras de vigência, as perguntas de avaliação e a política de privacidade.
- **Claude Code, Codex ou ChatGPT, com seu plano aprovado:** coletor, telas, envio de alertas e testes extras.
- **Todo marco termina** com uma mudança pequena feita sem IA e uma explicação de 5 minutos.

## O que você reaproveita

| Aprendido em | Onde aparece aqui |
|---|---|
| API e banco | modelagem, datas e transações |
| Filas e tela | filas e streaming |
| RAG e evals | todo o RAG, RabbitMQ e evals |
| Agente e operação | outbox, rastreamento e injection |

## Dados, limites e riscos

- Diários trazem nomes e CPFs. Mascare e não ofereça busca por pessoa.
- Respeite os termos de cada fonte.
- Não é consultoria jurídica, e a tela deve dizer isso.
- Relação com baixa confiança vai para confirmação humana.

## Entrevista e portfólio

- **Frase central:** "meu RAG errava com alta similaridade; mostro a correção por vigência".
- **Pergunta provável:** por que guardar relações em SQL, e não só em um grafo ou no prompt?
- **Mostre:** a mesma pergunta em duas datas, com duas respostas certas.

O núcleo em `comece/` já tem testes. O resto do código nasce no repositório próprio do projeto. Use a [rubrica do Forge](../README.md#rubrica-por-projeto).
