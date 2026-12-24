# Roadmap

> **Faça a ponte de JavaScript para TypeScript em `ts-01`.** A primeira entrega do TicketAtlas está no
> `ts-09`, com testes, debugging e tutoria por missão. Veja a [auditoria do
> método](docs/curriculum/auditoria-aprendizado-mit.md), a ordem na
> [trilha do ForgeOS](docs/curriculum/trilha.json) e a sessão atual em
> [PROGRESS.md](PROGRESS.md).

## Sequência recomendada

A trilha tem quatro etapas guiadas por projetos ([ADR 0011](docs/adr/0011-quatro-etapas-por-projetos.md)).
As unidades e horas estão em [01-etapas](docs/plano-reorg/01-etapas.md).

| Etapa | O que estuda (em ordem) | Projeto que aplica | Horas |
| --- | --- | --- | --- |
| 1 · API | JavaScript que falta → TypeScript → HTTP puro → Express → NestJS com Fastify → SQL e PostgreSQL → autenticação → Docker e deploy | **Balcão Express**, **Balcão Nest** e a API do **TicketAtlas** | 91 |
| 2 · Primeira IA | LLM e saída validada → React essencial → Redis → BullMQ → portfólio | **Limitador Redis**, **Fila de resumos** e resumo por IA no **TicketAtlas** | 70 |
| 3 · RAG e evals | Python → FastAPI → ingestão, busca e resposta com fonte → avaliação no CI → RabbitMQ | **Avaliador Python**, **Guias com RabbitMQ** e as respostas do **TicketAtlas** | 109 |
| 4 · Agente e produção | tools e MCP → aprovação → estornos e outbox → segurança → custo → Kafka → operação em AWS | **Histórico com Kafka** e o agente do **TicketAtlas** | 83 |
| Depois | um projeto grande em outro campo | **NotaCerta** (recomendado) | 65 a 130 |

Linux avançado, dados distribuídos, confiabilidade, system design sênior e fundamentos de computação
estão **pausados**: visíveis e fora do percentual. Java fica no arquivo.

Em paralelo: 40 problemas de algoritmos em C++, cerca de 1 h por semana, e 8 desenhos de arquitetura.

A seção abaixo é referência para aprofundamento. O [roteiro de 540 dias](docs/curriculum/study-sessions.md)
preserva o histórico.



## Ponte de fundamentos web

Dias 43–56: HTML semântico, CSS, layout, JS no navegador, DOM e eventos.
Construa pedra/papel/tesoura, depois formulário e lista com fetch. React
começa no dia 62. [Aulas e critérios](docs/curriculum/browser-foundations.md).

## Ordem de estudo recomendada

A [matriz gradual de fundamentos, Linux e operação](docs/curriculum/foundations-and-operations.md)
detalha a progressão por dependências e evidências, incluindo HTTP sem framework,
C e DevOps. Os laboratórios têm briefs e carga por sessão no roteiro; aulas e exercícios
serão preparados conforme avanço. Os IDs existentes permanecem.

Histórico (pré-ADR 0007): siga o [roteiro de 540 dias](docs/curriculum/study-sessions.md), começando pelo primeiro dia pendente e alternando JS, TS, Node e SQL. O roteiro distribui todas as unidades de JS, TS e SQL. O primeiro fluxo é TicketAtlas
(TypeScript, Express, PostgreSQL e React). Em seguida, Java Core entra em
paralelo à evolução em NestJS e leva ao LedgerFlow com Spring Boot.
O [plano profissional](docs/curriculum/professional-year.md) é organizado por dependências e marcos
com 1.067 horas de núcleo e 90 horas de aprofundamento agendado. O ciclo avançado pode continuar sem prazo fixo. A [matriz de cursos](docs/curriculum/course-matrix.md) associa as grades aos dias.
Pratique 20 minutos de inglês por voz em cada dia do roteiro. A integração
MuleSoft/Salesforce é opcional após o primeiro fluxo web. React Native, Angular
e SAP ficam para quando houver um projeto ou oportunidade que os peça.

As fases abaixo são os endereços do catálogo e do painel. O roteiro indica
quando visitar cada uma. A árvore agrupa as fases na ordem de prática, com
TicketAtlas (26) antes de Java e qualidade do fluxo web (27) depois.

## Fases 0–3 · Fundamentos

| Fase | Tema                                        | Status                              |
| ---- | ------------------------------------------- | ------------------------------------ |
| 0    | Ambiente profissional e fundamentos da Web  | 🟡 em andamento                     |
| 1    | JavaScript essencial para backend           | 🟡 unidade 9 ativa · 17 essenciais, 10 opcionais |
| 2    | Java base: tipos, OO, coleções e streams    | ⚪ disponível · 3 unidades prontas    |
| 3    | SQL e PostgreSQL de verdade                 | ⚪ disponível · 8/8 unidades prontas  |

## Fases 4–6 · Backend Java e frontend aplicado

| Fase | Tema                                        | Status                              |
| ---- | ------------------------------------------- | ------------------------------------ |
| 4    | LedgerFlow: Spring Boot, REST e PostgreSQL  | ⚪ disponível · LedgerFlow M1         |
| 5    | Spring Security, Docker e deploy            | ⚪ disponível · LedgerFlow M2         |
| 6    | TypeScript e React                          | ⚪ disponível · 8 unidades TS prontas |

## Fases 7–12 · Plataforma, Node.js, arquitetura e DSA

| Fase | Tema                                        | Status                              |
| ---- | ------------------------------------------- | ------------------------------------ |
| 7    | Redis, RabbitMQ e Kafka                     | ⚪ disponível · LedgerFlow M3         |
| 8    | Engenharia de IA aplicada (TypeScript e Java) | Planejado · TicketAtlas e laboratório Spring AI · ementa completa em `docs/curriculum/ai-engineering.md` |
| 9    | Node.js e fundamentos HTTP | ⚪ disponível · 7 unidades Node prontas |
| 10   | AWS, CI/CD e observabilidade                | ⚪ disponível · LedgerFlow M6         |
| 11   | Arquitetura, portfólio e entrevistas        | ⚪ disponível · LedgerFlow M7         |
| 12   | Estruturas de dados e algoritmos (paralelo) | 🟡 programação competitiva em C++, 644 sessões ([ADR 0010](docs/adr/0010-dsa-programacao-competitiva-cpp.md)) |

## Fases 13–25 · Engenharia avançada

Detalhe completo em `docs/curriculum/senior-backend.md` (numeração antiga 15–27;
a tabela de equivalência está no topo do documento).

| Fase | Tema                                                       | Status       |
| ---- | ------------------------------------------------------------ | ------------ |
| 13   | Performance Engineering & Profiling de JVM e Node.js          | ⚪ disponível  |
| 14   | Capacity Planning & Reliability Engineering                    | ⚪ disponível  |
| 15   | Chaos Engineering & SRE                                        | ⚪ disponível  |
| 16   | Observabilidade avançada & Debugging de produção               | ⚪ disponível  |
| 17   | PostgreSQL avançado, Concorrência & Sistemas Distribuídos      | ⚪ disponível  |
| 18   | Mensageria avançada & Cache avançado                            | ⚪ disponível  |
| 19   | Security Engineering avançada & Supply Chain                    | ⚪ disponível  |
| 20   | API Engineering avançada & Zero-Downtime Engineering             | ⚪ disponível  |
| 21   | Disaster Recovery, Cloud avançado & FinOps                      | ⚪ disponível  |
| 22   | System Design avançado, RFCs & Code Review sênior                | ⚪ disponível  |
| 23   | Liderança técnica                                               | ⚪ disponível  |
| 24   | Production Engineering & Reliability Project (LedgerFlow)        | ⚪ disponível  |
| 25   | Cenários obrigatórios de senioridade & Gates finais              | ⚪ disponível  |

## Projetos na árvore

| Fase | Tema | Status |
| ---- | ---- | ---- |
| 26 | TicketAtlas: Express, React e evolução em NestJS | Planejado · primeiro fluxo web |
| 27 | Qualidade web e integração opcional do TicketAtlas | Planejado · após o fluxo web |
| 28 | Ponte de navegador: HTML, CSS, DOM e eventos | 3 aulas preparadas; restante catalogado |

## Trilhas opcionais

C# + .NET (`DOTNET-01`–`09`) e Go (`GO-01`–`09`) continuam abertas, por escolha do
estudante. Java deixou de ser opcional: virou a trilha principal (Fases 2, 4 e 5).
Detalhes em `docs/tracks/POLYGLOT_BACKEND_TRACK.md`.

## Equivalência com a numeração anterior

| Antes | Agora |
|---|---|
| 1 JavaScript profundo | 1 JavaScript essencial (U10, 11, 14–17, 24–27 opcionais) |
| 2 TypeScript | 6 TypeScript e React |
| 3 Node.js | 9 Node.js e NestJS |
| 4 SQL | 3 SQL |
| 5 Express | absorvida: conceitos REST na 4, Express como leitura na 9 |
| 6 NestJS | 9 |
| 7 Auth e segurança | 5 |
| 8 Redis e filas | 7 |
| 9 Testes | distribuída: 2 (JUnit), 4 (integração), 11 |
| 10 Arquitetura | 11 |
| 11 Docker, CI/CD, AWS | 5 (Docker) e 10 |
| 13 Full-stack / 14 TicketAtlas | TicketAtlas no roteiro de estudo, com React e evolução em NestJS |
| 15–27 Sênior | 13–25 |

Legenda: 🟢 concluída · 🟡 em andamento · ⚪ disponível/não iniciada.

Toda unidade, fase e projeto ficam abertos. O progresso é marcado livremente no painel.
Gate = conquista (selo ★): suíte verde + reflexão (≥30 caracteres) + confiança ≥3. Recomendado, nunca obrigatório.
Critérios do gate em `docs/curriculum/overview.md`, seção 4.6.
Concluir a trilha avançada desenvolve competências associadas a sênior — não
garante o cargo (ver Definição de Pronto — Senior Backend Engineer).

## Ampliação gradual do catálogo

| Fase | Tema | Estado |
|---|---|---|
| 29 | C, memória e HTTP por TCP | Planejado · briefs no roteiro |
| 30 | Linux operacional | Planejado · briefs no roteiro |
| 31 | TypeScript aplicado e contratos | Planejado · aplica ts-01–ts-08 existentes |
| 32 | Java sem Spring: arquivos, JDBC e HTTP | Planejado · após Java Core e antes de Spring |
| 33 | Cloud e infraestrutura como código | Planejado · após deploy compreendido |
