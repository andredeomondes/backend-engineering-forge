# Progress

Trilha AI Engineer desde 2026-12-04 ([ADR 0007](docs/adr/0007-ai-engineer-ts-python.md)).
Fonte da verdade: [`trilha.json`](docs/curriculum/trilha.json) e esta seção
"Próxima sessão". IDs e progresso no painel foram preservados. O histórico
por fase continua abaixo.

## Próxima sessão

Reformulação em 7 níveis ([ADR 0009](docs/adr/0009-sete-niveis-c-ts-python.md)):
IDs e progresso preservados; C passou para o `lv2`, Java e LedgerFlow viraram
arquivo. Diagnóstico em [`diagnostico-reformulacao.md`](docs/curriculum/diagnostico-reformulacao.md).

**Semana 1 (a partir de 07/12/2026) — nível `lv1`, Fundamentos com propósito.**

1. Consertar a suíte do `sql-01` (concluída no painel, mas a última execução
   registrada falhou).
2. Git no fluxo profissional: branch, commit pequeno e PR.
3. Começar o checkpoint Interface: HTML, CSS, DOM e eventos
   ([dias 43–56](docs/curriculum/browser-foundations.md)) → página de chat
   estática chamando uma API pública.

Paralelo: DSA 2 exercícios/dia no terminal de algoritmos e inglês 20 min/dia.
Plano detalhado das semanas 1–4: [próximas semanas](docs/curriculum/proximas-semanas.md).
Ambiente, custos e repositórios: [checklist](docs/curriculum/ambiente-e-custos.md).

## Fase 0 — Ambiente profissional e fundamentos da Web

Status: em andamento. Itens de base estudados em paralelo, conforme o projeto
pedir (Git e HTTP antes da Fase 4).

- [ ] Terminal, processos, arquivos e permissões
- [ ] Git e GitHub (branches, commits, PRs, conflitos)
- [ ] npm e `package.json`, versionamento semântico
- [ ] Variáveis de ambiente e `.env`
- [ ] Cliente/servidor, DNS e TCP em nível conceitual
- [ ] HTTP: métodos, headers, body, status codes, cookies, JSON, CORS
- [x] Repositório criado com estrutura canônica
- [x] Lint, formatter e test runner configurados
- [x] Painel web local com SQLite, diário, testes, dicas e revisões
- [x] Testes de sistema separados dos exercícios incompletos

## Fase 1 — JavaScript essencial para backend

Status: Unidade 9 concluída. Alternar a prática de JS com TS, Node e SQL para
preparar o TicketAtlas. As opcionais continuam no repositório e podem ser feitas a qualquer
momento; não contam para o percentual da fase.

- [x] Unidade 1 — valores, tipos, operadores, coerção, igualdade (16/16, suite verde)
- [x] Unidade 2 — controle de fluxo (24/24 testes)
- [x] Unidade 3 — funções (29/29 testes)
- [x] Unidade 4 — escopo léxico (21/21 testes)
- [x] Unidade 5 — closures (24/24 testes)
- [x] Unidade 6 — arrays e objetos (24/24 testes)
- [x] Unidade 7 — referências, mutabilidade e cópias (gate concluído)
- [x] Unidade 8 — funções de alta ordem (gate concluído)
- [x] Unidade 9 — map/filter/find/some/every/reduce (19/19 testes)
- [ ] Unidade 12 — tratamento de erros (essencial)
- [ ] Unidade 13 — classes e protótipos (essencial)
- [ ] Unidade 18 — callbacks (essencial)
- [ ] Unidade 19 — promises (essencial)
- [ ] Unidade 20 — async/await (essencial)
- [ ] Unidade 21 — Promise.all/allSettled/race/any (essencial)
- [ ] Unidade 22 — erros assíncronos (essencial)
- [ ] Unidade 23 — event loop (essencial)

Opcionais: 10 destructuring, 11 spread/rest, 14 this, 15 iterables/generators,
16 regex, 17 módulos ES, 24 JSON, 25 imutabilidade, 26 legibilidade, 27 Big O.
Destructuring e spread aparecem de novo no React (Fase 6); vale fazer antes dela.

## Fase 2 — Java base

Status: disponível. Unidades em `exercises/13-java-core` (Maven + JUnit 5).
JDK 25 e Maven 3.9 confirmados na máquina em 2026-11-13.

- [ ] java-01 — tipos, controle de fluxo e métodos (entregue)
- [ ] java-02 — classes, records, enums e interfaces (entregue)
- [ ] java-03 — coleções e streams (entregue)

## Fase 3 — SQL e PostgreSQL de verdade

Status: disponível. Oito unidades e ambiente Docker preparados.

- [x] `sql-01` — modelo relacional e constraints (concluída no painel; suíte pendente de revisão)
- [ ] `sql-02` — CRUD, filtros e ordenação
- [ ] `sql-03` — joins, agregações, CTEs e views
- [ ] `sql-04` — transações, ACID e isolamento
- [ ] `sql-05` — concorrência, locks e deadlocks
- [ ] `sql-06` — índices, `EXPLAIN` e performance
- [ ] `sql-07` — migrations, seed e paginação
- [ ] `sql-08` — segurança, N+1 e operação básica

## Fases 4–11 — LedgerFlow

Status: catálogo e marcos em `projects/02-ledgerflow/README.md`. Código e
material detalhado são criados quando a fase anterior estiver perto do fim.

## Fase 6 — TypeScript (base do React)

Status: 8 unidades TS prontas em `exercises/02-typescript-core`, nenhuma iniciada.

## Fase 9 — Node.js (base do NestJS)

Status: 7 unidades Node prontas em `exercises/03-node-core`, nenhuma iniciada.

## Fase 12 — DSA em paralelo

Status: sessão 01 entregue, aguardando tentativa. Combinado: 2x/semana, em
Java no ciclo paralelo de 60 sessões; a unidade DSA anterior permanece disponível.

- [ ] Sessão 01 — Big O básico + arrays (`exercises/12-dsa-algorithms/session-01-big-o-arrays`)

## Trilhas opcionais

- C# + .NET: disponível, não selecionada
- Go: disponível, não selecionada

## Projetos progressivos

- [x] Project 01 — Order Workbench CLI (gate fechado: 12/12 testes, retro registrada, explicação oral validada em 2026-08-25)
- [ ] TicketAtlas (planejado, primeiro projeto web no roteiro)
- [ ] Project 02 — LedgerFlow (projeto Java/Spring, sugerido após `java-03`)
- [ ] Project 04 — Marketplace Database Lab (material preparado; sugerido após `sql-08`)
- Os demais projetos do [catálogo](projects/README.md) estão planejados.

---

Atualizar este arquivo a cada `PROXIMA_UNIDADE`, `AVALIAR_FASE` e
`ENCERRAR_SESSAO`.

## Algoritmos em paralelo

Painel disponível com três práticas locais de entrada/saída, condicionais e
laços. Nenhuma tentativa foi registrada automaticamente. Java é a linguagem
inicial sugerida e a rotina é de 20–30 minutos, com progresso próprio.
A Fase 12 e o roteiro profissional permanecem como fontes de DSA aplicado.

O ciclo paralelo agora tem 60 sessões, incluindo 14 problemas online verificados
e as três práticas locais anteriores. Temas futuros ficam em objetivos, com
material aprofundado preparado conforme o avanço. Os dias da formação principal
continuam com a sequência já registrada.

## Atualização curricular — 22/11/2026

Matriz de 60 módulos e roteiro de 540 sessões (498 de núcleo, 42 de aprofundamento).
Inventário: JS 27, TS 8 (128 missões), Node 7, SQL 8 e Java 3 unidades iniciais.
Java avançado de base, JDBC/HTTP, C e Linux operacional são planejados, não concluídos.
A atualização preserva código do aluno, IDs e progresso; marcações reais continuam
no SQLite e dias no navegador migram por identidade de atividade. Veja
[matriz completa](docs/curriculum/formation-map.md) e [auditoria](docs/curriculum/module-audit.md).

Consulta SQLite somente leitura em 22/11/2026: js-09 e sql-01 permanecem
concluídas; o último resultado de suíte registrado para ambas está sem verde.
Esta atualização curricular não executou nem aprovou essas suítes e não
removeu marcações. O registro 19/19 de js-09 acima é histórico.
