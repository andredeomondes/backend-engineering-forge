# Progress

A sequência ativa está em [trilha.json](docs/curriculum/trilha.json).
Os registros por fase abaixo preservam o histórico do estudo.

## Próxima sessão

1. Feche a `js-13` (classes e protótipos).
2. Faça o [diagnóstico de JavaScript assíncrono](exercises/20-pratica/f01/f01-diagnostico-js/README.md):
   até 60 minutos, sem IA.
3. Estude só as unidades de `js-18` a `js-23` que o diagnóstico indicar.
4. Abra `ts-01`. Compare `sum` e `sumNumberArray` com o JS que você já escreveu e explique os tipos.

Depois vem o `ts-09`, a sua primeira API, e então o Balcão Express. A sequência segue os
[quatro blocos](docs/plano-reorg/01-etapas.md) do [ADR 0012](docs/adr/0012-quatro-blocos-plateia.md), e o projeto
final é a [plate.ia](projects/24-plateia/README.md).

[Plano das próximas semanas](docs/curriculum/proximas-semanas.md) ·
[Auditoria do MIT](docs/curriculum/auditoria-aprendizado-mit.md)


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

## Fase 12 — DSA em paralelo (programação competitiva em C++)

Status: trilha nova pronta, nenhuma sessão registrada. Desde a
[ADR 0010](docs/adr/0010-dsa-programacao-competitiva-cpp.md), a trilha paralela é
programação competitiva em C++: 644 sessões em 14 etapas, com as aulas e as listas
de exercícios da Maratona UFMG. Guia: [`algorithm-practice.md`](docs/curriculum/algorithm-practice.md).
Próximo passo: sessão 1 no painel Algoritmos (DSA), em C++.

- [ ] Etapa 1 — Fundamentos em C++ (sessões 1–60)
- [ ] Unidade antiga, fora da trilha — Big O básico + arrays (`exercises/12-dsa-algorithms/session-01-big-o-arrays`), opcional como apoio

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

Painel Algoritmos (DSA) com 644 sessões em 14 etapas, do básico ao nível de
maratona. C++ é a linguagem padrão do editor e do executor (`g++ -std=gnu++17 -O2`;
o `g++` 16.1 do WinLibs já está no PATH deste PC). As práticas locais rodam os
casos no painel; as outras abrem no juiz original (CSES, Codeforces, AtCoder,
SPOJ, beecrowd e outros).

- Etapas 2 a 12: problemas do CSES em ordem de técnica, cada etapa fechada por
  contest com relógio e revisão.
- 25 aulas do canal Maratona UFMG ligadas às sessões, com a lista de exercícios
  de cada aula.
- 456 problemas das listas da Maratona UFMG: níveis 1 e 2 como sessões, nível 3
  como desafio no guia.
- As 60 primeiras sessões mantêm números e IDs; nenhuma tentativa foi registrada.

Os dias da formação principal continuam com a sequência já registrada.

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
