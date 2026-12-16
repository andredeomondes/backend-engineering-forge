---
id: project-10-production-capstone
title: Production Engineering Capstone
status: planned
trail: true
estimatedHours: 160
unlockAfter: null
---

# Production Engineering Capstone

**Na trilha:** LV5 · depois de Linux, CI/CD, IaC, observabilidade e performance. Leva o TicketAtlas para produção antes do App de treino.

## Negócio e problema

Um time precisa operar um sistema com metas de confiabilidade e recuperação verificáveis.

## Stack

GCP, Cloud Run, Cloud SQL, IAM, Secret Manager, GitHub Actions, Terraform, OpenTelemetry, Prometheus, Grafana e k6; GKE em laboratório comparativo.

## Requisitos

- Funcionais — Publicar revisão, observar tráfego, executar rollback e restaurar backup.
- Não funcionais — Definir SLO, orçamento de erro, RPO/RTO e limites de custo antes do ensaio.
- História e tarefa técnica — Como plantonista, quero diagnosticar degradação; instrumente SLIs, alertas e runbook.

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  Dev([Desenvolvedor]) --> PR[Abrir PR]
  PR --> CI[CI: testes, build, scan]
  CI --> CD[Deploy canário no Cloud Run]
  P([Plantonista]) --> AL[Receber alerta de SLO]
  P --> RB[Fazer rollback]
  P --> RS[Restaurar backup]
  P --> PM[Escrever postmortem]
```

### Modelo operacional (UML de classes)

```mermaid
classDiagram
  direction TB
  class Service {
    +name: String
    +region: String
    +current: Revision
    +rollbackTo(Revision r) void
  }
  class Revision {
    +id: String
    +imageDigest: String
    +trafficPercent: int
    +deployedAt: Instant
  }
  class SLO {
    +sli: String
    +target: double
    +window: Duration
    +errorBudgetRemaining() double
  }
  class Alert {
    +name: String
    +severity: Severity
    +runbookUrl: String
  }
  class Severity {
    <<enumeration>>
    PAGE
    TICKET
  }
  class Backup {
    +takenAt: Instant
    +rpo: Duration
    +restore() Duration
  }
  class Incident {
    +id: String
    +start: Instant
    +mitigated: Instant
    +postmortemUrl: String
  }
  Service "1" *-- "0..*" Revision
  Service "1" --> "0..*" SLO : medido por
  SLO "1" --> "0..*" Alert : dispara
  Alert --> Severity
  Service "1" --> "0..*" Backup : banco
  Alert ..> Incident : abre
  style Service fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style Revision fill:#bbf7d0,stroke:#15803d,color:#052e16
  style SLO fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Alert fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Severity fill:#fef9c3,stroke:#a16207,color:#422006
  style Backup fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Incident fill:#bbf7d0,stroke:#15803d,color:#052e16
```

### Arquitetura

```mermaid
flowchart LR
  GH[GitHub Actions] -->|build + push| AR[(Artifact Registry)]
  GH -->|terraform apply| TF[Infra como código]
  AR --> CR[Cloud Run · revisões e tráfego]
  CR --> SQL[(Cloud SQL Postgres)]
  CR --> SM[Secret Manager]
  CR -->|OTel| OBS[Collector → Prometheus, Grafana, traces]
  K6[k6] -->|carga| CR
  OBS --> AL[Alertas de SLO]
```

### Banco de dados (ER do TicketAtlas, que vai para o Cloud SQL)

```mermaid
erDiagram
  USERS ||--o{ TICKETS : abre
  TICKETS ||--o{ TICKET_EVENTS : historico
  USERS {
    int id PK
    text email UK
    text role
  }
  TICKETS {
    int id PK
    text title
    text status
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

### Estrutura de pastas

```text
production-capstone/
├── app/                  serviço instrumentado (pode ser o TicketAtlas)
├── infra/terraform/      módulos: rede, cloud-run, cloud-sql, iam, secrets
├── .github/workflows/    ci.yml, deploy.yml (canário + promoção)
├── observability/        dashboards Grafana, regras de alerta, collector OTel
├── load/                 cenários k6 (baseline, pico, soak)
└── docs/                 SLOs, runbooks, postmortems, RPO/RTO, custo
```

## Passo a passo

### Passo 1 · Ferramentas e projeto GCP

```sh
gcloud auth login
gcloud projects create forge-capstone-<seu-sufixo>
gcloud config set project forge-capstone-<seu-sufixo>
gcloud services enable run.googleapis.com sqladmin.googleapis.com secretmanager.googleapis.com artifactregistry.googleapis.com
mkdir -p infra/terraform && cd infra/terraform && terraform init
```

Defina **antes** um alerta de orçamento no billing. O capstone tem custo real.

### Passo 2 · Marcos

| Marco | Faça | Pronto quando |
|---|---|---|
| Baseline | SLI (latência p95, taxa de erro), SLO e orçamento de erro escritos | dashboard mostra o SLI real |
| Pipeline e IAM | CI com teste e scan; deploy com conta de serviço mínima | merge vira revisão nova sem chave no repositório |
| Carga e rollback | k6 + canário com 10% do tráfego | rollback em menos de 5 min, medido |
| Restore e incidente | restore do Cloud SQL num banco novo; simulação de incidente | RPO e RTO medidos; postmortem sem culpados |
| Defesa | apresentação de custo, riscos e decisões | defende 3 decisões sem anotações |

## Marcos

Baseline → pipeline e IAM → carga/rollback → restore, incidente e defesa.

Entregue cada marco em um PR com um caso de aceitação executável. Demonstre a
mudança e registre uma decisão antes de iniciar o próximo marco.

## Desafio e casos de erro

- Desafio individual — Compare Cloud Run, GKE e alternativas AWS/Azure por custo operacional; avalie Pub/Sub no domínio escolhido.
- Casos a verificar — Migration incompatível, saturação do pool, fila acumulada e backup inválido.

## Testes, segurança e ambiente local

- Testes — Smoke tests, carga controlada, verificação pós-rollback e restore em ambiente isolado.
- Segurança — Identidade de workload, menor privilégio, segredos gerenciados e logs sem dados pessoais.
- Execução local — Compose para desenvolvimento; IaC para ambiente de ensaio e remoção dos recursos ao final.

## Aceitação e conclusão

- [ ] Relatório mostra percentis, taxa de erro, capacidade, RPO/RTO medidos e timeline do incidente.
- [ ] Um ambiente limpo reproduz a execução e os testes documentados.
- [ ] Os casos de erro têm evidência e o estudante defendeu uma decisão sem IA.
- [ ] Artefatos de portfólio foram revisados e a rubrica preenchida.

Use a [rubrica do Forge](../README.md#rubrica-por-projeto) com os requisitos e
critérios acima.

## Entrevista, extensão e portfólio

- Entrevista — Quando escalar instâncias aumenta a pressão no banco?
- Extensão opcional — Canário e comparação JVM/Node com o mesmo perfil de carga.
- Portfólio — README em inglês, SLO, runbook, postmortem, ADR, HLD/LLD e demo gravada.

Brief de catálogo. Código inicial, exercícios e testes serão materializados
perto da prática.
