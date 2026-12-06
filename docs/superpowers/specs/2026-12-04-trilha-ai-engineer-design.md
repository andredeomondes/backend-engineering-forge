# Trilha AI Engineer — design

- Data: 2026-12-04
- Status: rascunho para aprovação
- Substituirá: ADR 0002 (Java + Spring principal), via novo ADR 0007
- Ajusta: ADR 0003 (cloud GCP → AWS)

## 1. Intenção e porquê

O objetivo de carreira mudou: **vagas de AI Engineer**, com horizonte de longo
prazo em **Senior AI Engineer**. O Forge atual é uma formação de backend pleno
Java-first em 60 módulos / 540 dias, em que IA só aparece por volta do dia 412
(módulos 45–48). O estudante está em `js-09` + `sql-01`.

O que ele pediu, nas palavras dele:

- "saber a base mas não morrer nela", porque hoje não adianta saber programar 100%;
- ainda assim **aprender de verdade** JS, TS, Python, SQL/PostgreSQL, Redis,
  Mem0 e os frameworks necessários;
- ser uma mistura de AI Engineer + Backend (roadmap.sh/ai-engineer,
  roadmap.sh/backend, roadmap.sh/full-stack), com foco em IA;
- **TS no produto/backend, Python na IA**; React no básico; entender Cloud;
- observabilidade (do back e da IA), testes e segurança;
- **trilhas paralelas que se juntam em projetos**.

Disponibilidade: **10 h/semana**, a partir de 2026-12-07.

## 2. Metas, não-metas, anti-metas

**Metas**

- Horizonte 1 (≈9–10 meses): AI Engineer pleno, pronto para vaga, com 3
  sistemas no portfólio, sendo 2 no ar, medidos por evals.
- Começar a aplicar em **junho/2027** (maio se não houver atraso). Vagas de
  full stack/backend com IA a partir de março, após a Estação 1.
- Horizonte 2 (anos 2–3): caminho explícito até Senior.
- **Alvo de vaga** (decisão do estudante): **AI Engineer e FDE (Forward
  Deployed Engineer)** como principais; **Backend** e **Full Stack com IA**
  (back forte, React suficiente) como alvos também válidos, abertos já a
  partir de março, depois da Estação 1. Full Stack com peso de frontend
  (Next.js avançado, design system, performance de UI) não é alvo. Os freelas com cliente real contam como evidência
  de FDE (discovery, escopo, integração, entrega). Posicionamento (site, CV,
  LinkedIn, GitHub), lista de empresas e modelo de case ficam num plano
  separado no projeto `andredeomondes.dev`.

**Não-metas**

- Treinar modelos ou fazer ML clássico/deep learning além do conceitual.
- Java/Spring, C, Salesforce/MuleSoft, Go e .NET no caminho principal.
- Redesenhar o painel nesta etapa (o mapa de metrô é passo seguinte).
  Ajustes mínimos de código **são permitidos** onde o painel e os testes
  travam a estrutura antiga (ver §8.0).

**Anti-metas** (falha mesmo se "funcionar")

- Fases longas só de fundamento antes de construir algo.
- Usar framework de IA sem saber o que ele faz por baixo (API crua antes de
  LangGraph — regra já existente em `ai-engineering.md`).
- Apagar progresso, IDs de unidades ou o histórico Java.
- Duas fontes da verdade (doc novo dizendo uma coisa, painel outra).
- Gastar o tempo de estudo melhorando o painel em vez de estudar.

## 3. Restrições

- IDs existentes (`js-*`, `ts-*`, `node-*`, `sql-*`, `dsa-*`, `java-*`,
  `f00`…`f33`, `m01`…`m60`) e progresso no SQLite não mudam (mesma regra dos
  ADRs 0002/0006).
- O painel lê `docs/curriculum/trilha.json` e `formation-plan.json`; a mudança
  tem que ser expressa nesses arquivos para aparecer no painel sem tocar código.
- Testes de sistema do Forge (84/84) precisam continuar verdes depois da
  reorganização.
- Dados sintéticos em qualquer prompt para provedor externo (regra A6).
- 20 min/dia de inglês ficam **fora** das 10 h.

## 4. Abordagens consideradas

| | Abordagem | Troca | Decisão |
|---|---|---|---|
| A | Reorganizar no padrão do ADR 0002: ADR 0007, reordenar `trilha.json`, marcar modos em `formation-plan.json`, novos módulos/projetos, atualizar docs | Muitos arquivos de currículo; zero código | **Escolhida** |
| B | A + painel desenhando as trilhas como mapa de metrô | Visual fiel ao modelo mental; exige mexer no `forge-web` | **Passo seguinte**, separado |
| C | Só um doc-guia por cima | Rápido; painel continua Java-first → duas verdades | Rejeitada |

## 5. Modelo: trilhas paralelas + estações

Cinco trilhas correm em paralelo; elas se juntam em **checkpoints** (pequenos,
a cada 1–3 semanas) e **estações** (projetos de portfólio).

| Trilha | Peso | Conteúdo |
|---|---|---|
| **IA** | ~50% | LLM por dentro (conceitual), APIs/SDKs, saída estruturada, function calling, streaming, prompt caching, prompt/context engineering, embeddings, pgvector, RAG, agentes (ReAct manual → LangGraph, Claude Agent SDK), MCP, memória (Redis/Mem0), guardrails, evals, Langfuse, AI Gateway |
| **Backend TS + Python** | ~25% | JS/TS a fundo, Node, Express → NestJS; Python, FastAPI, Pydantic; HTTP/REST/OpenAPI, SSE/WebSocket, auth (JWT/OAuth/OIDC), filas (BullMQ) |
| **Dados** | (dentro do backend) | SQL, modelagem, PostgreSQL (índices, EXPLAIN, transações, locks, N+1, migrations), Drizzle/Prisma, SQLAlchemy, pgvector, Redis, Mem0 |
| **Arquitetura + System Design** | ~10% | Monolito modular, hexagonal, 12-factor, ADRs, resiliência (circuit breaker, backpressure, throttling), escala de banco, CAP, casos de entrevista |
| **Cloud + DevOps** | ~10% | Git, Docker/Compose, GitHub Actions, AWS (IAM, ECS/Fargate, Lambda, S3, RDS, SQS, CloudWatch, Bedrock), Terraform; K8s só conceito |
| **React suficiente para o front** | ~7% | HTML/CSS mínimo; React essencial (componentes, props, estado, efeitos), TanStack Query, formulário com Zod, chat com streaming (Estação 1, Vite); Next.js no front do App de treino (Estação 3). Suficiente para construir e entender o front, sem aprofundar |

**"Só saber o que é"** (sem unidade própria): GraphQL, gRPC, Kafka, MongoDB,
bancos colunares, Elasticsearch, Kubernetes, VPC/SES a fundo.

**Fios transversais** (sobem de nível a cada estação, não são blocos):

| | CLI/CRUD | Estação 1 | Estação 2 | Estação 3 |
|---|---|---|---|---|
| Testes | Vitest, integração com Postgres real | API + 1 e2e Playwright | contrato TS↔Python, pytest, evals | regressão de evals, carga k6 |
| Observabilidade back | logs estruturados (pino) | health, métricas | OpenTelemetry TS→Python, CloudWatch | alertas, SLO |
| Observabilidade IA | tokens/custo por chamada | latência/custo por chamado | Langfuse, feedback | dashboards de qualidade/drift |
| Segurança back | Zod, segredos em `.env` | OWASP Top 10, bcrypt, JWT, CORS, rate limit | IAM mínimo, segredos gerenciados | isolamento multi-tenant |
| Segurança IA | nada real ao provedor | saída do LLM = entrada não confiável | OWASP LLM Top 10, injection indireta via RAG, PII, guardrails | permissão por tool, humano no loop, segurança MCP, LGPD |
| Produto | — | doc problema/métrica/custo | idem + "quando não usar LLM" | idem + custo x valor |

**Regra de linguagem:** TS = produto/backend/MCP server/frontend;
Python = cérebro de IA (agente, RAG, memória, evals). Chamar LLM a partir do
TS para integração simples (resumo com saída estruturada) é permitido.

## 6. Sequência (Horizonte 1)

Início 2026-12-07, 10 h/semana. Cada semana inclui 1 h de system design e 1 h
de conteúdo (carrossel a partir do que foi estudado). A partir de abril, 1 h
de preparação para entrevista substitui 1 h do bloco corrente.

| Sem. | Bloco | Aprende | Entrega |
|---|---|---|---|
| 1 | Arrumar a casa | Git (branch, PR), ambiente, consertar suíte do `sql-01` | Forge todo verde |
| 2 | Checkpoint Interface | HTML/CSS/DOM mínimo, eventos, fetch (reusa dias 43–56) | Página de chat estática chamando API pública |
| 3–4 | JS restante + SQL | `js-12`, `js-13`, `js-18`–`js-23`; `sql-02`+ (JOIN, agregação) | Unidades verdes |
| 5–6 | Checkpoint CLI com LLM | TS (tipos, generics, Zod), Node (env, fs); IA A0+A1; **LLM por dentro (~6 h)** | CLI TS que resume chamado com JSON validado |
| 7–9 | Checkpoint CRUD | HTTP/REST, Express, modelagem, Postgres, migrations, Drizzle, testes de integração | TicketAtlas: abrir, listar, mudar status |
| 10–14 | **Estação 1 — TicketAtlas produto (TS)** | auth, autorização, Redis (cache, rate limit), índices/EXPLAIN, transações, React+Vite+Tailwind, Docker Compose, chamada LLM p/ resumo/prioridade | TicketAtlas completo local, com UI de chat |
| 15–17 | Python | sintaxe, tipos, uv, pytest, Pydantic, async, FastAPI, SQLAlchemy | API Python pequena testada |
| 18–25 | **Estação 2 — cérebro de IA do TicketAtlas (Python)** | **ingestão de documentos** (parsing, OCR, pipeline idempotente), embeddings, pgvector, RAG (híbrido, citação), ReAct manual → LangGraph, tools, guardrails, Langfuse, evals, contrato TS↔Python, GitHub Actions com evals, AWS (ECS, RDS, S3) | 2 serviços no ar; TS chama agente Python; respostas com fonte e medidas |
| — | **Aplicar** | | junho/2027 (alvo com folga de 20%) |
| 26–38 | **Estação 3 — App de treino (TS + Python)** | front em Next.js (login, chat do agente, painel), API de regras NestJS, MCP server TS, agente Python com Mem0 + Redis, roteador de skills, **agentes de longa duração** (workflow durável, retomada, aprovação humana), **AI Gateway** (fallback, cache semântico, roteamento de modelos, orçamento de tokens/latência), Terraform, ADRs, multi-tenant, LGPD | Diagrama "ponta a ponta" funcionando + doc de system design |

**Regra de atraso:** se a agenda escorregar, corta-se escopo da Estação 3,
nunca da Estação 2.

**DSA — trilha paralela própria, fora das 10 h** (decisão do estudante):
**2 exercícios por dia**, desde já, em **Python** (JS/TS até a semana 15 se
preferir), reusando `exercises/12-dsa-algorithms` e as revisões espaçadas do
Forge. **Inegociável:** os exercícios rodam **dentro da plataforma**, com os
casos de teste ali mesmo (terminal de algoritmos do painel), sem sair para
LeetCode ou outro site. O terminal hoje aceita Java e JavaScript; Python
entra nele. Carga total estimada: 10 h + ~4–5 h DSA + ~2,5 h inglês ≈ 17 h/semana.
Regra de sustentabilidade: 2/dia em Easy; 1/dia quando entrar em Medium.
Padrões: hash map/set, dois ponteiros, janela
deslizante, pilha/fila, busca binária, BFS/DFS, heap/top-k, intervalos, DP
básica. Cada padrão ligado a um uso em IA (top-k no RAG, grafo no LangGraph
e HNSW, LRU no cache, token bucket no rate limit, janela no chunking). Meta
por cobertura, não por número: cada padrão com ~15 problemas resolvidos sem
consulta até junho. Nada de DP pesada ou segment tree.

**C:** não entra no Horizonte 1. No Horizonte 2, módulo opcional curto
(~12 h, reaproveitando m32): ponteiros, stack/heap, structs, compilação —
para entender memória, CPython por baixo e inferência local (llama.cpp,
quantização). TCP/HTTP em C (m33) fica opcional.

**Contínuo:** inglês 20 min/dia (fora das 10 h); preparação para entrevista
1 h/semana a partir de abril (system design de LLM, comportamental STAR,
mock de código) (DSA leve, system design de LLM, comportamental
STAR, reaproveitando `assessments/mock-interviews` e `assessments/system-design`).

## 6b. Método dinâmico

Mantém o que o Forge já faz bem (testes começando falhando, 3 dicas,
tentativa antes da solução, revisão espaçada, `EXPLICAR_DE_VOLTA`,
`ANALISAR_DEPENDENCIA`, STUDY_LOG). Muda o eixo de "plano fixo" para
"ciclo que se ajusta":

- **Planejamento rolante:** só as próximas 2–4 semanas detalhadas; o resto
  fica em esboço (trilhas + estações). Ajuste no `REVIEW_SEMANA`.
- **Base puxada, não empurrada:** travou num conceito no projeto → abre
  mini-unidade com testes na hora. Nada de módulo de base "porque vem antes".
- **Unidades menores:** 6–8 missões, a última sempre aplicada no projeto da
  vez (hoje são 16).
- **Progresso = evidência entregue** (checkpoint funcionando, teste, eval,
  deploy, carrossel), não % de dias ou unidades.
- **Sessão padrão (2 h):** 10 min revisão espaçada → 80 min construir
  (tentativa → dica → revisão com IA) → 20 min registrar + explicar de
  volta → 10 min definir o próximo passo.
- **Semanal (30 min):** o que entreguei, onde travei, o que corto, o que
  entra na próxima semana. **Mensal:** avaliação curta + ajuste da trilha.
- **IA no estudo:** pode construir junto; a parte crítica de cada entrega é
  refeita ou explicada sem IA (regra "revisão sem IA" já existente).
- **Painel: layout de IDE minimalista** (aprovado pelo estudante; estilo
  VS Code/Zed, foco acima de tudo):
  - explorador à esquerda = trilhas como árvore (estações/checkpoints como
    pastas; unidades com ✓ feito, ● atual, ○ pendente; DSA e Opcionais
    em grupos tracejados);
  - editor central com abas (aula em Markdown + código do exercício);
  - painel inferior "terminal": saída de testes, terminal de algoritmos
    (Python, Java, JS) e dicas;
  - barra de status em uma linha: nível e %, DSA do dia (x/2), timer de
    foco, próximo passo;
  - `Ctrl+K` = paleta de comandos com tudo que não é estudo diário
    (competências, roteiro legado, semana, exportar, comandos `cd`);
  - sai da tela principal: dashboard RPG, herói, múltiplos temas, widget
    de Pomodoro (vira o timer da barra). Um tema escuro.
  - reaproveita componentes existentes (CodePad, InkConsole, terminal de
    algoritmos). **Python no terminal de algoritmos** entra junto.
  - **Sensação de sistema operacional ("ForgeOS")** — pedido do
    estudante: a IDE roda como a janela principal dentro de uma casca de
    OS mínima: barra de sistema no topo (logo ForgeOS, menus Trilha ·
    Exercícios · DSA · Terminal; à direita timer de foco, DSA x/2,
    relógio), tela de boot curta em ASCII na primeira abertura do dia,
    atalhos de teclado de OS. Sem desktop com ícones, sem janelas
    flutuantes múltiplas: uma janela, foco.
  Depois disso, painel congelado até a Estação 2 no ar, exceto o mínimo
  da §8.0. O mapa de metrô (abordagem B) é reavaliado
  só depois disso.
- **Fonte da verdade única:** `trilha.json` + `PROGRESS.md` ("próximo
  passo"). Os demais documentos apontam para eles em vez de repetir o plano.

## 6c. Conteúdo a partir do estudo

O estudo é a matéria-prima; o conteúdo é produzido no projeto
`andredeomondes.dev` (`03-conteudo`, `linkedin`, site), não no Forge.
Decisão do estudante: **começar menor (A) com produção em lote (B)**.

**Cadência inicial**

| Canal | Frequência | O quê |
|---|---|---|
| YouTube | 1×/semana, ~10 min, com a própria voz | Episódio de playlist: aula, analogia, exercício |
| Instagram | 1 Reels/dia (7/semana) | ~3 versões curtas 9:16 do YouTube, ~2 skill/ferramenta open source, ~2 notícia explicada (rabiscado) |
| LinkedIn | 2×/semana | Carrossel (skill `andre-linkedin-carousel`), linguagem facilitada |
| Site | junto com LinkedIn | Versão completa da unidade, com exercícios |

**Formatos dos Reels**

- **Versão curta do YouTube (9:16):** não é só corte; é o episódio
  condensado em 60–90 s, reenquadrado para vertical, com o gancho no início.
- **Notícia explicada para leigos:** pega uma notícia de tecnologia/IA e
  explica o porquê importa (ex.: o alerta de Google e outras empresas sobre
  criptografia). Estética **rabiscada** (quadro desenhado à mão), muita
  animação, 3D quando ajudar, montada em **Remotion** (já usado em
  `03-conteudo/instagram/em-producao/2026-11-flow/*/edicao`).
- **Skill/ferramenta open source:** demonstração de tela com narração.

**Kit rabiscado (pré-requisito dos Reels de notícia):** biblioteca de
componentes Remotion reutilizáveis — formas e setas desenhadas à mão
(rough.js / perfect-freehand), texto escrito à mão, caixas de diagrama,
transições, cena 3D com `@remotion/three` — para que cada notícia seja
montagem de peças, não animação do zero. Time-box: ~8 h, uma vez. Sem ele,
um Reels de notícia custa 3–4 h; com ele, ~1–1,5 h. Candidato a virar skill
própria, como `papel-explica` e `dossie-tech`.

**Playlists = trilhas:** DSA (já em produção), JS por baixo dos panos
(reaproveita as unidades 01–27), Fundamentos de IA (a partir do checkpoint
CLI), Banco de dados de verdade (N+1, índices, transações — a partir do
CRUD), System Design na prática (da hora semanal de SD). Cada checkpoint
estudado vira 1 episódio; o Reels de corte é o trailer.

**Lote semanal (~12 h, fora das 10 h de estudo)**

- Roteiro do episódio (~2 h), a partir do checkpoint da semana.
- Dia fixo de gravação (~4 h): episódio + Reels da semana em lote.
- Edição do episódio (~3 h).
- 2 carrosséis + posts no site (~3 h), derivados do mesmo episódio.
- Reels de notícia e de skill seguem roteiro-padrão para gravar em lote.

**Carga semanal total:** 10 h estudo + ~5 h DSA + ~2,5 h inglês + ~12 h
conteúdo ≈ 30 h, antes do freela.

**Regras**

- Depois de 4 semanas, se a revisão semanal mostrar folga, sobe para
  2 Reels/dia (meta original do estudante) e LinkedIn 3×/semana.
- Semana estourou → corta nesta ordem: Reels de notícia → Reels de skill →
  2º carrossel → DSA vai a 1/dia. **Nunca** o estudo das estações.
- A hora de conteúdo dentro das 10 h de estudo vira a hora de roteiro.

**Decisão de 04/12/2026 (React):** como os projetos são full stack, React sai
de "básico" para "suficiente para fazer o front": o que cada tela dos projetos
usa, aprendido na hora (base puxada). Fora: otimização de render, state
managers, SSR avançado, design system próprio.

## 7. Horizonte 2 (até Senior, anos 2–3)

Fica registrado no plano como ciclo avançado sem prazo:

- Profundidade: fine-tuning LoRA (quando vence RAG), self-hosting (vLLM,
  quantização, custo de GPU), GraphRAG/reranking avançado, Kubernetes,
  avaliação online e A/B.
- Produção: operar o que construiu, on-call, postmortems, SLO.
- Liderança: design docs/RFCs, code review, mentoria, estimativa, negociação
  de escopo.
- Prova pública: contribuições open source (LangGraph, Mem0, servidores MCP),
  artigos técnicos.
- **Acelerador:** freelas com usuários reais viram estação ou recebem camada
  de IA com evals e observabilidade, a partir da Estação 2.

## 8. Mudanças no Forge (abordagem A)

**8.0 Código mínimo permitido** (achado da revisão): o painel e os testes
travam a estrutura antiga — níveis `lv1`…`lv5` fixos em
`tools/forge-core/trail-content.js:5`, `TrailLevelId` em
`tools/forge-web/src/types.ts:130` e grid em
`tools/forge-web/src/styles/trail.css:70-89`; ordem de níveis em
`trail-content.test.js:27`; 60 módulos exatos em `formation.test.js:10`;
sequências Java e dias legados em `formation.test.js`; horas em
`roadmap-progress.test.js`. Esses pontos podem mudar para aceitar a
sequência nova (níveis novos, módulos ≥61, Java opcional). Os testes são
atualizados para afirmar a estrutura nova, não removidos. Sem redesenho
visual.

**8.0b Unidades executáveis:** os módulos novos (Python, RAG, agentes,
DSA em Python etc.) entram como módulos com brief nesta reorganização. As
unidades com exercícios e testes são materializadas **just-in-time**, antes
de cada bloco começar, seguindo a regra que o Forge já usa ("material
completo conforme avanço"). O runner Python (pytest) entra no Forge antes do
bloco de Python (semana 15), não agora.

1. **ADR 0007** — "TS + Python, foco AI Engineer". Substitui ADR 0002; ajusta
   ADR 0003 (AWS no lugar de GCP). Registra estudante, vagas-alvo, regra de
   linguagem, Horizontes 1/2.
2. **`docs/curriculum/trilha.json`** — `levels` passam a ser a sequência:
   Fundamentos com propósito → Estação 1 → Python → Estação 2 → Estação 3 →
   Horizonte 2. Nós existentes são reaproveitados; Java/C/Salesforce/Go/.NET
   vão para um nível "Opcionais".
3. **`docs/curriculum/formation-plan.json`** — módulos 45–48 sobem;
   21–27, 32–33, 49 e trilhas Go/.NET viram `mode: "optional"`; novos
   módulos com números novos (≥61): Python aplicado a IA/FastAPI, LLM por
   dentro, ingestão de documentos, agentes de longa duração, AI Gateway/custo,
   LGPD e governança, preparação para entrevista. `coreDays`/horas recalculados.
4. **`docs/curriculum/ai-engineering.md`** — níveis A0–A8 mapeados às
   estações e às 9 camadas do agente (canais, API gateway + guardrail de
   entrada, runtime, memória, roteador de skills, tools/MCP, AI gateway,
   guardrail de saída, observabilidade) + Evals.
5. **Projetos** — `11-ticketatlas` reescrito como Estações 1 e 2 (marcos de
   Express/Postgres mantidos; marcos NestJS e Salesforce viram opcionais);
   novo `12-app-treino` (Estação 3). LedgerFlow e demais viram catálogo
   opcional. (A "Plataforma" de antes foi absorvida pela Estação 3.)
6. **Documentos de acompanhamento** — `ROADMAP.md`, `PROGRESS.md`,
   `README.md` e `docs/tracks/JAVA_SPRING_TRACK.md` (volta a opcional).
   **O roteiro por dias deixa de ser o eixo** (decisão do estudante): a
   organização passa a ser trilhas paralelas que se encaixam em checkpoints e
   estações; semanas da §6 são só ritmo de referência. `study-sessions.md`
   e o array de dias viram legado (arquivados ou marcados como históricos);
   marcações de dias concluídos no navegador podem ser descartadas, sem
   migração. Os testes que exigem dias/horas legados são reescritos para a
   estrutura por trilhas.
7. **Verificação** — testes de sistema do Forge verdes; painel abre e mostra a
   trilha nova; progresso `js-01`…`js-09` e `sql-01` preservado.

## 9. Decisões do estudante vs. calls minhas

Decididas por ele: foco AI Engineer + backend; TS + Python; TS produto /
Python IA; React básico; cloud; observabilidade/testes/segurança; trilhas
paralelas convergindo em projetos; 10 h/semana; abordagem A; incluir lacunas
do Horizonte 1; DSA como trilha paralela (2/dia); sem roteiro por dias;
conteúdo com a própria voz (YouTube semanal, Reels, LinkedIn, site),
começando menor com produção em lote.

Calls minhas no conteúdo: mix de Reels 3/2/2, playlists espelhando as
trilhas, lote de ~12 h com dia fixo de gravação, ordem de corte quando a
semana estoura.

Calls minhas (corrigíveis): AWS em vez de GCP; Terraform em vez de CDK;
pgvector em vez de banco vetorial separado; Drizzle (TS) e SQLAlchemy
(Python); BullMQ para filas; Langfuse; DeepEval; Vitest; ordem e horas dos
blocos; folga de 20%; inglês fora das 10 h; DSA em Python 1 h/semana desde
janeiro; ajustes mínimos de código no painel/testes (§8.0); unidades novas
materializadas just-in-time e runner Python só antes da semana 15 (§8.0b).

## 10. Deixado para quem implementar

- Texto exato de cada nível/nó no `trilha.json` (who/becomes/items).
- Distribuição das sessões no `study-sessions.md`.
- Se `js-14`–`js-17`, `js-24`–`js-27` entram como essenciais ou opcionais
  (proposta: opcionais, já estudados no conteúdo do site).
- Brief detalhado de cada novo módulo.
