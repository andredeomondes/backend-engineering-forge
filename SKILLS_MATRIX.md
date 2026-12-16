# Skills Matrix

> Desde a [ADR 0007](docs/adr/0007-ai-engineer-ts-python.md) as linhas de Java/Spring e LedgerFlow abaixo são **opcionais**. A matriz da trilha AI Engineer vem primeiro.

## Trilha AI Engineer (ADR 0007)

| Competência | Estação | Evidência |
|---|---|---|
| TS no produto: API, auth, PostgreSQL, Redis | 1 | Teste de acesso negado, `EXPLAIN` antes/depois, rate limit |
| React suficiente para o front: componentes, estado, efeitos, TanStack Query, formulário com Zod | 1 | Lista, detalhe e formulário do TicketAtlas; estados de erro e carregamento; 1 e2e |
| Chat com streaming no front | 1 e 3 | Resposta em streaming com cancelar |
| Next.js (App Router) no front do App de treino | 3 | Login, chat do agente e painel no ar |
| Desenvolvimento com IA guiado por spec; contexto para agentes (AGENTS.md, skills, MCP, grafo do repo) | Fundamentos em diante | Feature com spec, plano e teste antes do código; repo com AGENTS.md útil |
| GraphRAG: grafo de conhecimento junto da busca vetorial | 2 | Pergunta multi-salto que o vetor erra e o grafo acerta, medida no eval |
| Python, pytest, Pydantic, FastAPI | Python | API pequena testada |
| RAG: ingestão, pgvector, busca híbrida, citação | 2 | Pergunta coberta, não coberta e sem permissão |
| Agentes: ReAct manual → LangGraph, tools, limite de passos | 2 | Trace de execução e teste do limite |
| Guardrails e OWASP LLM Top 10 | 2 | Casos adversariais nos evals |
| Evals no CI e observabilidade de IA (Langfuse, OTel) | 2 | PR que piora qualidade falha no CI |
| MCP server, memória (Redis + Mem0), roteador de skills | 3 | Cliente MCP de teste; memória entre sessões |
| AI Gateway: fallback, cache, roteamento, orçamento | 3 | Teste de fallback; painel de custo |
| AWS e Terraform | 2–3 | Deploy reproduzível e alarme de gasto |
| System design de sistemas com LLM | contínuo | Doc com ADRs do App de treino |
| **FDE:** discovery, escopo, demo, integração com sistemas do cliente | contínuo (freelas) | Doc de problema/métrica/custo por estação; demo gravada |
| DSA e programação competitiva em C++ | paralelo | Etapa concluída no painel + contest com relógio por etapa; rating do Codeforces como termômetro |


> Formação atual: [60 módulos](docs/curriculum/formation-map.md), [540 dias](docs/curriculum/study-sessions.md) e [auditoria dos exercícios](docs/curriculum/module-audit.md). Núcleo: 498 sessões / 1.067 h; aprofundamento: 42 / 90 h; inglês: 20 min/dia. Novos laboratórios são planejados; unidades existentes e progresso foram preservados.


Estados possíveis: `NÃO INICIADO`, `EM ESTUDO`, `COM AJUDA`, `AUTÔNOMO`,
`AUTÔNOMO EM PROJETO`, `CAPAZ DE REVISAR`.

Nenhuma habilidade é permanente — revisitar periodicamente.

## Progressão de fundamentos e operação

Sequência, pré-requisitos e projetos na
[matriz gradual](docs/curriculum/foundations-and-operations.md). As linhas abaixo
catalogam novas evidências; não atribuem domínio nem indicam exercícios prontos.

| Competência | Estado | Evidência a produzir |
|---|---|---|
| Linux e terminal I | NÃO INICIADO | Filtrar um log com pipes, explicar redirecionamento e exit code |
| Git e depuração aplicada | NÃO INICIADO | Resolver conflito e reproduzir bug em teste |
| Cliente HTTP | NÃO INICIADO | Consumir API, validar payload e distinguir falha HTTP/rede |
| Servidor sem framework | NÃO INICIADO | CRUD com node:http, validação e testes de erro |
| C e memória | NÃO INICIADO | CRUD de terminal/arquivo, explicar ponteiros e liberar memória |
| TCP e HTTP em C | NÃO INICIADO | Servidor didático com limites e tratamento de leitura parcial |
| Linux e operação II | NÃO INICIADO | Diagnosticar processo, porta, permissões e serviço em Linux |
| Containers | NÃO INICIADO | Recriar API/banco e demonstrar persistência em volume |
| CI/CD progressivo | NÃO INICIADO | Pipeline em Actions e Jenkins; teste falho impede entrega |
| Observabilidade e recuperação | NÃO INICIADO | Correlacionar requisição/falha e comprovar restore |
| Cloud e IaC | NÃO INICIADO | Deploy em GCP e reprodução de parte da infraestrutura com Terraform |

Kubernetes é extensão mediante necessidade. Java, TS, SQL, React, algoritmos,
Python, IA e integrações continuam nos eixos existentes. Novos laboratórios
já têm briefs e carga por sessão no roteiro; material completo será preparado conforme avanço.

## Fase 0 — Fundamentos da Web

| Habilidade | Estado | Última revisão |
|---|---|---|
| Terminal e processos | NÃO INICIADO | — |
| Git/GitHub | NÃO INICIADO | — |
| npm e package.json | NÃO INICIADO | — |
| HTTP (métodos, status, headers) | NÃO INICIADO | — |

## Fase 1 — JavaScript essencial

| Habilidade | Estado | Última revisão |
|---|---|---|
| Valores, tipos, operadores | EM ESTUDO | — |
| Coerção e igualdade estrita | EM ESTUDO | — |
| Closures | NÃO INICIADO | — |
| Promises / async-await | NÃO INICIADO | — |

## Fase 2 — Java base

| Habilidade | Estado | Última revisão |
|---|---|---|
| Tipos, controle de fluxo e métodos | NÃO INICIADO | — |
| Classes, records, enums e interfaces | NÃO INICIADO | — |
| Coleções e Streams | NÃO INICIADO | — |
| Maven e JUnit 5 | NÃO INICIADO | — |

## Fases 3–11 — LedgerFlow

Linhas detalhadas entram quando cada fase começar. Eixos: SQL/PostgreSQL (3),
Spring Boot + JPA (4), Spring Security + Docker (5), TypeScript + React (6),
Redis/RabbitMQ/Kafka (7), automação e RAG em TypeScript (8), NestJS (9), GCP + CI/CD +
observabilidade (10), arquitetura e entrevistas (11).

## Fase 12 — DSA e programação competitiva (C++)

Trilha da [ADR 0010](docs/adr/0010-dsa-programacao-competitiva-cpp.md). Evidência
de cada linha: etapa concluída no painel e contest da etapa registrado.

| Habilidade | Etapa | Estado | Última revisão |
|---|---|---|---|
| C++ de competição, Big O e busca completa | 1–2 | NÃO INICIADO | — |
| Ordenação, busca binária, dois ponteiros e guloso | 3 | NÃO INICIADO | — |
| Grafos: DFS, BFS, Dijkstra, DSU, MST e ordem topológica | 4 | NÃO INICIADO | — |
| Programação dinâmica (clássica, bitmask, dígitos, perfil) | 5 | NÃO INICIADO | — |
| Matemática: números, combinatória, matrizes, probabilidade e jogos | 6 | NÃO INICIADO | — |
| Fenwick, segment tree, lazy e persistência | 7 | NÃO INICIADO | — |
| Árvores: LCA, Euler tour, HLD e centroide | 8 | NÃO INICIADO | — |
| Strings: KMP, Z, hashing, trie, suffix array e Aho-Corasick | 9 | NÃO INICIADO | — |
| SCC, 2-SAT, caminhos eulerianos, fluxo e matching | 10 | NÃO INICIADO | — |
| Geometria computacional | 11 | NÃO INICIADO | — |
| Técnicas avançadas (MITM, CHT, D&C DP, FFT, treap, Mo) | 12–13 | NÃO INICIADO | — |
| Simulados completos da Maratona SBC | 14 | NÃO INICIADO | — |

---

## Trilhas opcionais — .NET e Go

Abertas a qualquer momento, por escolha. Nenhuma selecionada. Java deixou de ser
opcional (ADR 0002) e está na Fase 2.

| Opção | Módulos | Estado | Última revisão |
|---|---|---|---|
| C# + .NET | `DOTNET-01`–`DOTNET-09` | NÃO SELECIONADA | — |
| Go | `GO-01`–`GO-09` | NÃO SELECIONADA | — |

---

## PARTE IV — Senior Backend Engineering Track (Fases 13-25)

Recomendada após a Definição de Pronto de Pleno em
`docs/curriculum/production-backend.md`. Linhas detalhadas por habilidade só são
adicionadas quando cada fase for de fato liberada — listar aqui apenas os
grandes eixos para não gerar uma matriz vazia e desatualizada.

| Eixo | Fases | Estado |
|---|---|---|
| Performance & profiling | 13 | NÃO INICIADO |
| Capacity planning & reliability patterns | 14 | NÃO INICIADO |
| Chaos engineering & SRE | 15 | NÃO INICIADO |
| Observabilidade avançada & debugging de produção | 16 | NÃO INICIADO |
| PostgreSQL avançado, concorrência & sistemas distribuídos | 17 | NÃO INICIADO |
| Mensageria avançada & cache avançado | 18 | NÃO INICIADO |
| Security engineering avançada & supply chain | 19 | NÃO INICIADO |
| API engineering avançada & zero-downtime engineering | 20 | NÃO INICIADO |
| Disaster recovery, cloud avançado & FinOps | 21 | NÃO INICIADO |
| System design avançado, RFCs & code review sênior | 22 | NÃO INICIADO |
| Liderança técnica | 23 | NÃO INICIADO |
| Production engineering project (LedgerFlow) | 24 | NÃO INICIADO |
| Gates finais de senioridade | 25 | NÃO INICIADO |

---

Atualizar via `REVIEW_SEMANA`, `PROXIMA_UNIDADE` e `AVALIAR_FASE`.

## Evidência por nível

A tabela descreve o que observar. Registre estado e data nas linhas em estudo
e vincule a evidência na revisão semanal.

| Nível | Runtime e API | Dados e integração | Qualidade e operação |
|---|---|---|---|
| 0 | Explica event loop e resolve regra Java com coleções | Modela PK/FK e escreve join | Depura stack trace e justifica custo Big O |
| 1 | Implementa e documenta REST e autorização por recurso | Aplica migration em banco limpo e explica JPA | Executa integração real e ambiente Compose |
| 2 | Compara DI e contratos Java/NestJS e refatora módulo | Mede índice, testa locking e reproduz webhook duplicado | Testa contrato, timeout e cache; publica pipeline |
| 3 | Justifica limite do monólito e canal síncrono/assíncrono | Demonstra outbox, replay, ordenação e reconciliação | Mede carga e segue trace após falha parcial |
| 4 | Defende HLD/LLD e revisa uma mudança de arquitetura | Explica capacidade, consistência e limites de escala | Opera deploy, rollback e restore; registra SLO, postmortem e plano de ação |

## Evidências ao fim do primeiro semestre

| Competência | Evidência esperada |
|---|---|
| Full-stack TypeScript | Mudar uma regra, atualizar React e testar o fluxo HTTP e SQL |
| Java/Spring | Explicar a transação e provar atomicidade sob falha e concorrência |
| CI/CD | Mostrar que Jenkins bloqueia uma entrega com teste quebrado e reproduzir rollback |
| Automação e RAG | Comparar fontes, abstenção e falhas nas duas stacks com os mesmos dados sintéticos |
| Integração opcional | Demonstrar falha, reenvio e efeito único no CRM |
| Inglês | Demonstrar os projetos e responder perguntas sobre decisões e bugs |

Depois do semestre, use entregas reais, revisão e operação repetida para
aprofundar as competências rumo a pleno.

## Evidências adicionais do núcleo anual

| Eixo | Evidência |
|---|---|
| Identidade e autorização | Comparar sessão local, Better Auth e Keycloak; provar isolamento por recurso, tenant e serviço |
| Serviços distribuídos | ADR, contrato versionado, trace e teste de falha, reentrega e recuperação |
| Produção | CI, deploy em sandbox GCP, smoke, rollback, restore e postmortem |
| Python | Script com fixtures, integração HTTP e timeout |
| IA | Evals de regressão, recuperação autorizada, ferramenta restrita, aprovação e auditoria |
| Engenharia assistida | Especificação, teste independente, review e variação explicada sem IA |

## Fundamentos de interface web

| Competência | Estado | Evidência a produzir |
|---|---|---|
| HTML semântico e CSS | NÃO INICIADO | Página com botões e resultado, box model e layout em duas larguras |
| DOM e eventos | NÃO INICIADO | Rodada, placar e reinício com estado separado da tela |
| Formulário e fetch | NÃO INICIADO | Validar entrada, mostrar lista e tratar erro HTTP antes de React |
