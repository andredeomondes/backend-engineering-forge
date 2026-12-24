---
id: project-13-notacerta
title: NotaCerta · leitura e conferência de notas fiscais
status: planned
trail: true
estimatedHours: 65
unlockAfter: null
---

# NotaCerta · leitura e conferência de notas fiscais

**Na trilha:** Depois da Etapa 4 · projeto grande recomendado. Cerca de 65 h com agentes de código ou 130 h à mão.

## Problema e usuário

O auxiliar de um escritório contábil recebe notas em PDF ou foto, digita os campos e
confere com o pedido de compra. É lento, e um número trocado só aparece no fechamento.

**Métrica de sucesso:** parte das notas lançada sem digitação, com erro de até 1% nos
campos aprovados automaticamente.

**O difícil não é ler a nota. É saber quando não confiar na leitura.**

## O que há de avançado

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
  G([Gestor]) --> M[Ver acerto, cobertura e custo]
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

### Arquitetura

```mermaid
flowchart LR
  WEB[React] --> API[API NestJS]
  API --> S3[(arquivos)]
  API --> PG[(PostgreSQL)]
  API --> Q[(BullMQ)]
  Q --> EX[Extrator FastAPI] --> VIS[modelo de visão]
  EX --> RG[regras fixas] --> DEC{decisão}
  DEC -->|segura| OUT[lançamento e outbox]
  DEC -->|dúvida| REV[fila de revisão]
```

### Banco de dados (ER)

```mermaid
erDiagram
  DOCUMENTS ||--o{ FIELDS : tem
  DOCUMENTS ||--o{ REVIEWS : recebe
  DOCUMENTS ||--o| POSTINGS : gera
  DOCUMENTS {
    uuid id PK
    text sha256 UK "impede lançar duas vezes"
    text status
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
├── apps/api/            NestJS: envio, revisão, lançamento
├── apps/web/            React: fila de revisão ao lado da imagem
├── services/extractor/  FastAPI: leitura, confiança e regras
├── data/generator/      cria notas fictícias com gabarito
├── evals/               conjunto separado, relatório e calibração
└── docs/                spec, ameaças, ADRs e custo
```

## Passo a passo

### Passo 1 · Spec e gerador

```sh
mkdir notacerta && cd notacerta && git init
mkdir -p apps/api apps/web services/extractor data/generator evals docs
```

Escreva a spec com 5 critérios. Depois crie o gerador: layouts variados, ruído, rotação,
sombra e baixa resolução. Separe um conjunto que você só usa para medir.

### Passo 2 · Marcos

| # | Marco | Pronto quando | Horas |
|---|---|---|---|
| 1 | Notas fictícias | 300 notas com gabarito, e a mesma semente gera o mesmo conjunto | 9 |
| 2 | Extração medida | relatório de acerto por campo no conjunto separado | 14 |
| 3 | Regras e revisão | soma errada ou CNPJ inválido nunca é lançado sozinho | 15 |
| 4 | Calibração | campos aprovados sozinhos erram até 1%, com a cobertura publicada | 14 |
| 5 | Produção e ataque | reenviar gera um só lançamento, e texto malicioso no PDF não muda a decisão | 13 |

### Passo 3 · Como calibrar

Agrupe os campos por faixa de confiança e compare com o acerto real de cada faixa.
Escolha o corte pelo erro que você aceita, não por parecer alto. Meça de novo a cada
troca de prompt ou de modelo.

## Quem escreve o quê

O projeto usa agentes de código no nível L4. O agente só escreve o que você já fez
sozinho e sabe reprovar.

- **Você, sem IA:** a spec, o conjunto de avaliação, as regras fixas, a escolha do corte e o lançamento único.
- **Agente, com seu plano aprovado:** telas, envio de arquivos, gerador de layouts, CRUD da revisão e scripts de relatório.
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

Roteiro completo para estudo e planejamento. Código e testes nascem no repositório
próprio do projeto, quando ele começar. Use a [rubrica do Forge](../README.md#rubrica-por-projeto).
