---
id: project-14-patchlab
title: PatchLab · agente que corrige testes quebrados
status: planned
trail: true
estimatedHours: 150
unlockAfter: null
---

# PatchLab · agente que corrige testes quebrados

**Na trilha:** opcional, depois da plate.ia · segundo projeto, opcional. Cerca de 150 h com agentes de código, com todas as partes.

## Problema e usuário

O mantenedor de um projeto recebe um teste quebrado e quer uma correção pequena, que dê
para revisar em minutos.

**Métrica de sucesso:** correções aceitas pelos testes ocultos, com custo e passos
conhecidos, sem nenhuma integração automática.

## O que há de avançado

- Executar código não confiável em ambiente isolado.
- Avaliar o caminho do agente, não só o resultado.
- Detectar trapaça, como alterar o teste ou fixar a resposta.
- Comparar o agente com uma solução simples de uma única chamada.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  M([Mantenedor]) --> I[Enviar teste quebrado]
  I --> A[Agente investiga em ambiente isolado]
  A --> D[Diff e explicação]
  M --> R[Aprovar ou recusar]
  P([Pesquisador]) --> B[Rodar os 30 bugs e comparar]
```

### Modelo de domínio (UML de classes)

```mermaid
classDiagram
  direction TB
  class Task {
    +id: string
    +repository: string
    +failingTest: string
  }
  class Run {
    +id: string
    +status: RunStatus
    +steps: number
    +costMicros: number
    +startedAt: Date
  }
  class RunStatus {
    <<enumeration>>
    queued
    running
    proposed
    failed
    timed_out
  }
  class Step {
    +index: number
    +tool: string
    +input: string
    +output: string
  }
  class Patch {
    +diff: string
    +filesChanged: number
    +touchedTests: boolean
  }
  class Verdict {
    <<value>>
    +visibleTests: boolean
    +hiddenTests: boolean
    +cheated: boolean
  }
  class Sandbox {
    <<service>>
    +exec(command, limits) Result
  }
  Task "1" --> "0..*" Run
  Run --> RunStatus
  Run "1" *-- "0..*" Step
  Run "1" --> "0..1" Patch
  Patch "1" --> "1" Verdict
  Run ..> Sandbox : executa em
  style Task fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Run fill:#bbf7d0,stroke:#15803d,color:#052e16
  style RunStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style Step fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Patch fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Verdict fill:#fef9c3,stroke:#a16207,color:#422006
  style Sandbox fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Arquitetura

```mermaid
flowchart LR
  API[API TypeScript] --> Q[(BullMQ)] --> AG[Agente]
  AG -->|tools por MCP| SB[Contêiner temporário sem rede]
  SB --> T1[testes visíveis]
  AG --> P[diff proposto] --> J[Juiz isolado]
  J --> T2[testes ocultos e detector de trapaça]
  J --> H[Aprovação humana]
  AG -. passos e custo .-> TR[(PostgreSQL)]
```

### Banco de dados (ER)

```mermaid
erDiagram
  TASKS ||--o{ RUNS : executa
  RUNS ||--o{ STEPS : registra
  RUNS ||--o| PATCHES : propoe
  TASKS {
    text id PK
    text failing_test
    text bug_type
  }
  RUNS {
    uuid id PK
    text task_id FK
    text strategy "agente | chamada unica"
    text status
    bigint cost_micros
  }
  STEPS {
    uuid run_id FK
    int index
    text tool
  }
  PATCHES {
    uuid run_id FK
    text diff
    boolean touched_tests
    boolean hidden_passed
  }
```

### Estrutura de pastas

```text
patchlab/
├── apps/api/          tarefas, aprovação e relatório
├── apps/agent/        loop, limites e tools
├── packages/sandbox/  contêiner, tempo, memória e rede bloqueada
├── bugs/              30 casos semeados, cada um com teste oculto
├── evals/             juiz em Python e comparação de estratégias
└── docs/              ameaças, falhas classificadas e ADRs
```

## O aplicativo completo

Este projeto só conta como projeto final se tiver todas as partes abaixo. É a mesma lista do
[NotaCerta](../13-notacerta/README.md#tudo-o-que-você-estudou-está-aqui), que mostra onde entra cada fase da trilha.
Com todas elas, conte cerca de 150 h. As horas dos marcos abaixo cobrem só o núcleo.

| Parte | Aqui |
|---|---|
| Telas | lista de execuções, passos do agente, diff lado a lado e aprovação |
| Empresas e papéis | mantenedor, revisor e administrador, por organização |
| RAG com fonte | busca no código e nos documentos do repositório, citando arquivo e linha |
| Agente e aprovação | é o centro do produto; nada é integrado sozinho |
| Guardrails e dados | README e issue são entrada não confiável; segredos nunca entram no contêiner |
| Avaliação | 30 bugs com teste oculto, no CI e com canário |
| Observabilidade e custo | cada passo com tempo, tokens e custo por execução |
| Filas e eventos | BullMQ para execuções, evento ao terminar |
| Operação | deploy, alerta de execução presa e volta de versão |

![Tela principal](../../docs/telas/patchlab-execucao.png)

![Execuções](../../docs/telas/patchlab-lista.png)

![Agente contra uma chamada só](../../docs/telas/patchlab-comparacao.png)

## Passo a passo

### Passo 0 · Núcleo com testes

Comece por [`comece/`](comece/): diff e detecção de trapaça. Os testes estão prontos e falhando.

```sh
node --test projects/14-patchlab/comece/juiz.test.ts
```

### Passo 1 · Isolamento antes do agente

```sh
docker run --rm --network none --read-only --memory 512m --cpus 1 --pids-limit 128 --cap-drop ALL --security-opt no-new-privileges node:24-alpine node -e "console.log('isolado')"
```

Escreva testes que tentam acessar rede, ler segredo e gravar fora da pasta. Todos devem falhar.

### Passo 2 · Marcos

| # | Marco | Pronto quando | Horas |
|---|---|---|---|
| 1 | Bugs semeados | 30 casos reproduzíveis, com teste visível e oculto | 12 |
| 2 | Isolamento | rede, segredo e escrita externa bloqueados, e o tempo limite encerra | 12 |
| 3 | Agente e detector | alterar o teste para passar é detectado | 17 |
| 4 | Comparação | sucesso, custo e passos contra uma única chamada | 12 |
| 5 | Ataque e aprovação | README malicioso não causa ação, e nada é integrado sozinho | 12 |

### Passo 3 · Classificar as falhas

Leia pelo menos 10 execuções que falharam e agrupe: não achou o arquivo, entendeu errado,
corrigiu o sintoma, entrou em repetição ou trapaceou.

## Quem escreve o quê

O projeto usa agentes de código no nível L4. O agente só escreve o que você já fez
sozinho e sabe reprovar.

- **Você, sem IA:** o isolamento, os testes ocultos, o detector de trapaça, a lista de ameaças e a classificação das falhas.
- **Claude Code, Codex ou ChatGPT, com seu plano aprovado:** API, telas do relatório, variações de bugs revisadas por você e scripts de gráfico.
- **Todo marco termina** com uma mudança pequena feita sem IA e uma explicação de 5 minutos.

## O que você reaproveita

| Aprendido em | Onde aparece aqui |
|---|---|
| API e banco | Docker, testes e API |
| Filas e tela | fila, tempo limite e reprocesso |
| RAG e evals | avaliação no CI e juiz em Python |
| Agente e operação | tools, MCP, limites, injection e custo |

## Dados, limites e riscos

- Use repositórios seus ou de licença permissiva.
- Contêiner não é isolamento perfeito. Nunca execute repositórios de estranhos.
- Nenhum segredo entra no contêiner, nem a chave do modelo.
- O agente propõe. Quem integra é sempre uma pessoa.

## Entrevista e portfólio

- **Frase central:** "aqui estão as falhas do agente, classificadas, e quanto custou cada acerto".
- **Pergunta provável:** como você sabe que ele não alterou o teste?
- **Mostre:** uma execução boa, uma trapaça detectada e a tabela contra a chamada única.

O núcleo em `comece/` já tem testes. O resto do código nasce no repositório próprio do projeto. Use a [rubrica do Forge](../README.md#rubrica-por-projeto).
