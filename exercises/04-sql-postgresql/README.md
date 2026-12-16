---
id: phase-04-sql-postgresql
title: SQL e PostgreSQL de verdade
phase: 3
status: available
unlockAfter: null
estimatedHours: 64
---

# SQL e PostgreSQL de verdade

**Na trilha:** LV2, depois de Node e HTTP e antes da API do TicketAtlas (marco 2: persistência). O projeto **Marketplace Database Lab** fecha a fase, depois do `sql-08`.

Esta fase ensina banco relacional antes de ORM. O material segue a ordem das unidades abaixo; cada uma tem modelo de dados (ER), exemplos e verificação automática.

## Unidades

| ID | Tema | Gate resumido |
|---|---|---|
| `sql-01` | Modelo relacional e constraints | schema impede estados inválidos |
| `sql-02` | CRUD, filtros e ordenação | consultas corretas e parametrizáveis |
| `sql-03` | Joins, agregações, CTEs e views | relatório sem duplicação indevida |
| `sql-04` | Transações, ACID e isolamento | operação atômica sob falha |
| `sql-05` | Concorrência, locks e deadlocks | overselling reproduzido e impedido |
| `sql-06` | Índices, `EXPLAIN` e performance | índice justificado por evidência |
| `sql-07` | Migrations, seed e paginação | evolução reproduzível e cursor estável |
| `sql-08` | Segurança, N+1 e operação | injection impedida e restore demonstrado |

## Ambiente local

Requer Docker com Compose:

No Windows (PowerShell ou CMD), os comandos abaixo usam automaticamente o Docker
do Debian no WSL2, sem depender do Docker Desktop. O serviço Docker precisa estar
ativo no Debian. Para outra distribuição, defina `FORGE_WSL_DISTRO` (por exemplo,
`$env:FORGE_WSL_DISTRO = "Ubuntu"` no PowerShell). No Linux e macOS, usam o Docker
local. O Node.js pode continuar instalado apenas no Windows.

```bash
npm run sql:up
npm run sql:test -- sql-01
npm run sql:down
```

`sql:down` remove também o volume local desta fase. Use-o apenas quando quiser
reiniciar completamente o laboratório.

Cada execução aplica `exercises.sql` e depois `checks.sql`. Os exercícios
começam incompletos e as verificações falham até sua implementação.

## Regras

- escreva SQL manualmente;
- não use ORM;
- preveja a saída antes de executar;
- leia a mensagem da verificação antes de pedir dica;
- use `EXPLAIN (ANALYZE, BUFFERS)` apenas em ambiente local;
- nunca copie uma solução sem reconstruí-la e explicá-la.

## Projeto

Depois de `sql-08`, execute o
[`Projeto 4 — Marketplace Database Lab`](../../projects/04-postgres-marketplace-lab/README.md).
