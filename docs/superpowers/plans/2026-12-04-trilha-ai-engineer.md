# Trilha AI Engineer — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorganizar o Forge para a trilha AI Engineer (TS no produto, Python na IA, trilhas paralelas que se encaixam em checkpoints e estações), sem perder IDs nem progresso.

**Architecture:** A trilha do painel vem de `docs/curriculum/trilha.json` (níveis → fases → itens) validado por `tools/forge-core/trail-content.js`; a matriz vem de `docs/curriculum/formation-plan.json`, renderizada em Markdown por `tools/forge-core/render-formation.js`. A mudança é quase toda de dados; o código só deixa de fixar os níveis `lv1`…`lv5` e ganha o modo de módulo `trail`.

**Tech Stack:** Node 24 (`node:test`), React 19 + TS (forge-web), JSON/Markdown.

**Spec:** `docs/superpowers/specs/2026-12-04-trilha-ai-engineer-design.md`

## Global Constraints

- IDs existentes (`js-*`, `ts-*`, `node-*`, `sql-*`, `dsa-*`, `java-*`, `f00`…`f33`, `m01`…`m60`) e progresso no SQLite não mudam.
- O array `days` de `formation-plan.json` **não é editado** (vira legado; o eixo passa a ser a trilha). Marcações de dias no navegador podem se perder, sem migração.
- Testes são atualizados para afirmar a estrutura nova, nunca removidos.
- Mantém a estética de terminal (ForgeOS). Mudanças de painel permitidas: níveis guiados por dados (Task 1), Python no terminal de algoritmos (Task 7), layout IDE minimalista dentro do ForgeOS (Task 8). Nada além disso.
- DSA roda **dentro da plataforma**, com casos de teste no terminal de algoritmos (inegociável).
- Alvo de vaga: AI Engineer e FDE.
- Cloud = AWS (substitui GCP do ADR 0003).
- Carga: 10 h/semana de trilha; DSA 2 exercícios/dia e inglês 20 min/dia fora das 10 h.
- Texto em português, no tom dos documentos existentes.
- Fora deste plano: conteúdo (§6c do spec, projeto `andredeomondes.dev`), kit rabiscado em Remotion, mapa de metrô (abordagem B), materializar unidades novas (just-in-time).

## Review Focus

- Painel com nível de id novo (`lv6`, `lv7`) → renderiza o grupo, sem área CSS quebrada nem nível sumido (teste na Task 1).
- Nível marcado `compact` no JSON → renderiza compacto; `lv4` deixa de ser especial (teste na Task 1).
- Progresso já registrado (`js-01`…`js-09`, `sql-01`) → continua concluído e o nível atual é `lv1` (teste na Task 2).
- `render-formation.js` regenerando `formation-progress.json` → nenhum item antes concluído vira pendente (verificação na Task 3).
- Módulo novo com modo `trail` e sem sessões → passa no teste de formação e aparece filtrável no FormationView (teste na Task 3).

---

### Task 0: Isolar o trabalho

O repositório está na branch `codex/forge-terminal-design` com alterações não commitadas de outro trabalho (`AGENTS.md`, `LEARNING_CONTRACT.md`, `SKILLS_MATRIX.md`, `docs/adr/README.md`, `docs/tracks/*`, exercícios). Tasks 5–6 tocam alguns desses arquivos.

- [ ] **Step 1:** Mostrar `git status --short` ao usuário e perguntar: commitar/guardar o trabalho atual ou criar worktree a partir do `HEAD`. **Não** commitar nem descartar nada sem resposta.
- [ ] **Step 2:** Na base escolhida, criar a branch `trilha-ai-engineer`.
- [ ] **Step 3:** Baseline: `npm run test:system`, `npm run typecheck`, `npm run lint`. Anotar falhas pré-existentes (ex.: suíte `sql-01`) para não atribuí-las a este trabalho.

### Task 1: Níveis da trilha guiados por dados

**Files:**
- Modify: `tools/forge-core/trail-content.js:5` e o laço de `levels` (~linha 76)
- Modify: `tools/forge-web/src/types.ts:130,172`
- Modify: `tools/forge-web/src/components/trail/TrailTree.tsx:148`
- Modify: `tools/forge-web/src/styles/trail.css:66-93`
- Test: `tools/forge-core/trail-content.test.js`

**Interfaces:**
- Produces: nível = `{ id: string /^lv\d+$/, name: string, phases: number[], compact?: boolean }`. Tipo TS `TrailLevelId = \`lv${number}\``; tipo de nível em `types.ts:172` ganha `compact?: boolean`.

- [ ] **Step 1: Testes que falham** em `trail-content.test.js`:

```js
test("validação aceita qualquer id lvN e recusa outros formatos", () => {
  const c = clone();
  c.levels.push({ id: "lv9", name: "Extra", phases: [] });
  assert.doesNotThrow(() => validateTrailContent(c));
  c.levels.push({ id: "nivel-x", name: "X", phases: [] });
  assert.throws(() => validateTrailContent(c), /nível desconhecido: nivel-x/);
});

test("compact só aceita booleano", () => {
  const c = clone();
  c.levels[0].compact = "sim";
  assert.throws(() => validateTrailContent(c), /compact deve ser booleano/);
});
```

- [ ] **Step 2:** `node --test tools/forge-core/trail-content.test.js` → FAIL (lv9 recusado; compact não validado).
- [ ] **Step 3:** Trocar `LEVEL_IDS` por `const LEVEL_ID = /^lv\d+$/;` e validar com `LEVEL_ID.test(level?.id)`, mantendo a mensagem `nível desconhecido: ${id}`. Validar `compact` opcional com a mensagem `${level.id}.compact deve ser booleano`.
- [ ] **Step 4:** `TrailTree.tsx:148` → `compact={Boolean(level.compact)}`. Em `trilha.json`, adicionar `"compact": true` ao nível `lv4` atual (mantém o visual de hoje até a Task 2).
- [ ] **Step 5:** CSS: trocar `grid-template-areas` por posicionamento genérico: `.trail-area { grid-column: 1; }`, `.trail-area-dsa { grid-column: 2; grid-row: 1 / span 2; }`; no `@container (max-width: 520px)` uma coluna, com `.trail-area-dsa { grid-row: auto; order: 2; }` e os níveis com `order` crescente (DSA depois do segundo nível, como hoje). Remover as regras `.trail-area-lvN`.
- [ ] **Step 6:** `npm run test:system && npm run typecheck && npm run build:web` → PASS.
- [ ] **Step 7:** Commit `feat(trilha): níveis guiados por dados (lvN e compact)`.

### Task 2: Trilha nova em `trilha.json`

**Files:**
- Modify: `docs/curriculum/trilha.json`
- Test: `tools/forge-core/trail-content.test.js`, `tools/forge-core/trail.test.js`

**Interfaces:**
- Consumes: Task 1 (ids `lvN`, `compact`).
- Produces: fases 0–36; nós novos `f34`, `f35`, `f36` (kind `phase`, sem `units`, 5–10 itens cada).

Níveis, nesta ordem (é a ordem de estudo):

| id | name | phases | compact |
|---|---|---|---|
| lv1 | Fundamentos com propósito · JS, SQL, TS, IA e HTTP | 0, 28, 1, 3, 31, 8, 9 | — |
| lv2 | Estação 1 · TicketAtlas, o produto (TS) | 26, 6, 7, 27 | — |
| lv3 | Python para IA | 34 | — |
| lv4 | Estação 2 · Cérebro de IA do TicketAtlas (Python) | 35, 10, 33 | — |
| lv5 | Estação 3 · App de treino (TS + Python) | 36, 11 | — |
| lv6 | Horizonte 2 · Rumo a Senior (sem prazo) | 13–23, 25, 30 | true |
| lv7 | Opcionais · Java, C e extensões | 2, 4, 5, 32, 29, 24 | true |

Nós novos e ajustes (texto de `who`/`becomes`/rótulos fica com o implementador, no tom dos nós vizinhos):

- `f34` PYTHON — itens: sintaxe e tipos, uv e ambientes, pytest, Pydantic, async, FastAPI, SQLAlchemy.
- `f35` CÉREBRO DE IA — itens: ingestão de documentos (parsing, OCR, idempotente), embeddings e pgvector, RAG híbrido com citação, ReAct manual → LangGraph, guardrails de entrada e saída (OWASP LLM Top 10), Langfuse e OpenTelemetry, evals (pytest, DeepEval) no CI, contrato TS↔Python.
- `f36` APP DE TREINO — itens: API de regras NestJS, MCP server TS, Mem0 + Redis, roteador de skills, agentes de longa duração e aprovação humana, AI Gateway (fallback, cache semântico, roteamento, orçamento), Terraform na AWS, multi-tenant e LGPD.
- `f08` — vira "IA: fundamentos e integração (A0–A1)": LLM por dentro (transformers, atenção, tokenização, KV cache), tokens/contexto/custo, Claude API, saída estruturada com Zod, streaming, retry/timeout, prompt versionado, CLI que resume chamado. Ids de item existentes que continuarem fazendo sentido são mantidos; itens novos ganham ids novos `f08-…`.
- `f10` — GCP → AWS nos textos e itens (IAM, ECS/Fargate, RDS, S3, CloudWatch).
- `f11` — inclui preparação de entrevista: system design de LLM, comportamental STAR, mock de código.
- `f12` (DSA, paralelo) — `who`/`becomes` passam a dizer: trilha própria fora das 10 h, 2 exercícios/dia (1/dia em Medium), em Python, meta por padrão (~15 problemas sem consulta por padrão até junho), cada padrão ligado a um uso em IA.

- [ ] **Step 1: Atualizar testes** em `trail-content.test.js`:
  - fases `Array.from({ length: 37 }, (_, i) => i)`;
  - níveis `["lv1","lv2","lv3","lv4","lv5","lv6","lv7"]`;
  - `studyOrder.slice(0, 11)` igual a `[0, 28, 1, 3, 31, 8, 9, 26, 6, 7, 27]`;
  - `studyOrder.indexOf(34) < studyOrder.indexOf(35)` e `indexOf(35) < indexOf(36)`;
  - níveis `compact` são exatamente `["lv6","lv7"]`;
  - fases com unidades continuam `[1, 2, 3, 6, 9, 12]`.
  - Substituir a asserção antiga de ordem (`[0, 1, 28, 6, …]`, `32 antes de 4`, `27 depois de 4`).
- [ ] **Step 2:** `node --test tools/forge-core/trail-content.test.js` → FAIL.
- [ ] **Step 3:** Editar `trilha.json` conforme a tabela e a lista acima.
- [ ] **Step 4:** Adicionar em `trail.test.js`: com o seed atual (unidades `js-01`…`js-09` concluídas), `sheet.level.id === "lv1"` e o próximo nível é `lv2`.
- [ ] **Step 5:** `npm run test:system` → PASS.
- [ ] **Step 6:** Commit `feat(trilha): sequência AI Engineer em trilhas e estações`.

### Task 3: Módulos e modo `trail` em `formation-plan.json`

**Files:**
- Modify: `docs/curriculum/formation-plan.json` (`modules`; **não** `days`)
- Modify: `tools/forge-core/formation.test.js:10,19`
- Modify: `tools/forge-web/src/components/FormationView.tsx:10`
- Regenerate: `docs/curriculum/formation-map.md`, `module-audit.md`, `study-sessions.md`, `formation-progress.json` via `node tools/forge-core/render-formation.js`

**Interfaces:**
- Produces: `mode` aceita `"trail"` = organizado pela trilha, sem sessões por dia.

- [ ] **Step 1: Testes** em `formation.test.js`:
  - `assert.equal(plan.modules.length, 67)`;
  - a condição de sessões vira `!["optional","parallel","trail"].includes(module.mode)`;
  - novo teste: `m61`…`m67` têm `mode: "trail"`, `phase` em {8, 11, 34, 35, 36}, `topics.length >= 4`, `unitIds: []`;
  - novo teste: `m21`–`m27`, `m32`, `m33` têm `mode: "optional"`.
- [ ] **Step 2:** `node --test tools/forge-core/formation.test.js` → FAIL.
- [ ] **Step 3:** Em `modules`:
  - `mode: "optional"` em m21–m27, m32, m33 (m49 já é);
  - m38 tópicos GCP → AWS; m43 vira "Python aplicado a IA" com phase 34;
  - m45–m48 com phase 8/35/35/35 (IA A0–A1 no lv1; RAG, evals/MCP/agentes e segurança no cérebro de IA);
  - novos, `mode: "trail"`, `sessionIds: []`, `unitIds: []`, `delivery: "Brief planejado; material completo conforme avanço."`, `objective`/`evidence` no padrão dos vizinhos:
    - m61 LLM por dentro (phase 8)
    - m62 Python e FastAPI para IA (phase 34)
    - m63 Ingestão de documentos (phase 35)
    - m64 Agentes de longa duração (phase 36)
    - m65 AI Gateway, custo e performance (phase 36)
    - m66 LGPD e governança de IA (phase 36)
    - m67 Preparação para entrevista (phase 11)
- [ ] **Step 4:** `FormationView.tsx:10` → incluir `trail: "Trilha (sem roteiro por dia)"` em `modeLabels`.
- [ ] **Step 5:** Antes de regenerar, guardar cópia de `formation-progress.json`; rodar `node tools/forge-core/render-formation.js`; comparar: nenhum item `done: true` (ou equivalente) da cópia pode sumir ou virar falso. Se sumir, parar e reportar.
- [ ] **Step 6:** No topo de `study-sessions.md`, o gerador (ou um bloco fixo em `render-formation.js`) passa a dizer que o roteiro por dias é **legado** e que o eixo é a trilha (`trilha.json`). Se o texto vier do gerador, alterar o gerador, não o `.md`.
- [ ] **Step 7:** `npm run test:system && npm run typecheck` → PASS.
- [ ] **Step 8:** Commit `feat(formacao): modo trail, Java opcional e módulos de AI Engineer`.

### Task 4: Projetos e ementa de IA

**Files:**
- Modify: `projects/11-ticketatlas/README.md`
- Create: `projects/12-app-treino/README.md`
- Modify: `projects/README.md`
- Modify: `docs/curriculum/ai-engineering.md`

- [ ] **Step 1:** TicketAtlas: frontmatter mantém `id`; marcos viram Estação 1 (TS: Express, Postgres, auth, Redis, React, chamada LLM, Docker Compose) e Estação 2 (serviço Python: ingestão, RAG/pgvector, LangGraph, guardrails, Langfuse, evals no CI, deploy AWS). Marcos NestJS e Salesforce/MuleSoft vão para "Extensões opcionais".
- [ ] **Step 2:** `12-app-treino/README.md` com frontmatter no formato do TicketAtlas (`id: project-12-app-treino`, `status: planned`, `estimatedHours: 120`, `unlockAfter: null`), problema, tabela de marcos da Estação 3 (§6 do spec) e o diagrama ponta a ponta (Frontend → API → Agente+Redis → MCP → API de regras → Banco).
- [ ] **Step 3:** `projects/README.md`: ordem TicketAtlas (E1+E2) → App de treino (E3); LedgerFlow e demais no "catálogo opcional".
- [ ] **Step 4:** `ai-engineering.md`: decisões (TS produto / Python IA; AWS), níveis A0–A8 mapeados às estações e às 9 camadas do agente + Evals.
- [ ] **Step 5:** Verificar se algum teste lê os READMEs de projeto (`grep -rn "projects/" tools/forge-core/*.test.js`) e rodar `npm run test:system` → PASS.
- [ ] **Step 6:** Commit `docs(projetos): TicketAtlas em duas estações e app de treino`.

### Task 5: ADR 0007 e documentos de acompanhamento

**Files:**
- Create: `docs/adr/0007-ai-engineer-ts-python.md`
- Modify: `docs/adr/README.md`, `docs/adr/0002-java-spring-main-stack.md`, `docs/adr/0003-competency-levels-and-gcp.md` (só a linha de status)
- Modify: `ROADMAP.md`, `PROGRESS.md`, `README.md`, `LEARNING_CONTRACT.md`, `docs/curriculum/learning-method.md`, `docs/tracks/JAVA_SPRING_TRACK.md`

- [ ] **Step 1:** ADR 0007 no formato do 0002 (Status aceita, Data 2026-12-04, Substitui 0002, ajusta 0003; Contexto; Decisão; Consequências; Alternativas rejeitadas = abordagens B e C do spec). A decisão resume as §§2, 5, 6, 6b e 7 do spec, com link para ele.
- [ ] **Step 2:** Status do 0002 → "substituída pela ADR 0007"; 0003 → "cloud ajustada para AWS pela ADR 0007"; índice do `docs/adr/README.md`.
- [ ] **Step 3:** `LEARNING_CONTRACT.md`: trocar "Siga o roteiro de 540 dias … 15 horas" por trilhas + estações, 10 h/semana, DSA e inglês à parte; Java/LedgerFlow viram opcionais. `learning-method.md`: rotina passa a ser a sessão de 2 h e o ciclo semanal/mensal da §6b.
- [ ] **Step 4:** `ROADMAP.md` e `README.md`: sequência por níveis lv1–lv7 e cadência de referência (§6), Java como opcional, fonte da verdade = `trilha.json` + `PROGRESS.md`. Remover números "540 dias / 60 módulos" do topo do README.
- [ ] **Step 5:** `PROGRESS.md` → seção "Próxima sessão": Semana 1 — consertar a suíte do `sql-01`, Git (branch/PR), depois checkpoint Interface. O histórico das fases fica abaixo.
- [ ] **Step 6:** `JAVA_SPRING_TRACK.md`: estado → opcional (ADR 0007).
- [ ] **Step 7:** `grep -rn "540 dias\|15 h\|Java-first\|GCP" README.md ROADMAP.md PROGRESS.md LEARNING_CONTRACT.md` → só ocorrências históricas, marcadas como tal.
- [ ] **Step 8:** Commit `docs: ADR 0007 e acompanhamento da trilha AI Engineer`.

### Task 6: Instruções do mentor e tela Semana

**Files:**
- Modify: `AGENTS.md`, `BACKEND_ENGINEERING_FORGE.md`, `SKILLS_MATRIX.md`
- Modify: `tools/forge-web/src/lib/weekly-plan.ts` (textos de metas), `tools/forge-web/src/lib/forge-help.ts:59`
- Test: testes existentes de `weekly-reference.test.js`

- [ ] **Step 1:** Nos três `.md`: stack TS (produto) + Python (IA), alvo AI Engineer e FDE, Java/C/Salesforce opcionais, fonte da verdade `trilha.json` + `PROGRESS.md`, sessão de 2 h e ciclo semanal da §6b, regra "base puxada", DSA dentro da plataforma. Manter as regras pedagógicas (tentativa antes da solução, 3 dicas, revisão sem IA). `SKILLS_MATRIX.md`: linhas Java viram opcionais; entram linhas de IA (RAG, agentes, MCP, evals, guardrails, observabilidade de IA), Python/FastAPI e FDE (discovery, escopo, demo, integração).
- [ ] **Step 2:** `weekly-plan.ts`: metas de `dsa` passam de "em Java" para "em Python, no terminal de algoritmos"; metas de `backend`/`projects` citam o checkpoint da trilha em vez de "sessão do roteiro". Sem mudar a estrutura do arquivo.
- [ ] **Step 3:** `grep -rn "em Java\|roteiro das 540\|540 sessões" tools/forge-web/src` → sem ocorrências fora de textos marcados como legado.
- [ ] **Step 4:** `npm run test:system && npm run typecheck` → PASS (ajustar asserções de texto em `weekly-reference.test.js` se existirem, afirmando os textos novos).
- [ ] **Step 5:** Commit `docs(mentor): instruções e metas semanais da trilha AI Engineer`.

### Task 7: Python no terminal de algoritmos (DSA dentro da plataforma)

**Files:**
- Modify: `tools/forge-core/algorithm-runner.js:36-60`
- Modify: `tools/forge-web/src/components/AlgorithmWorkbench.tsx` (seletor de linguagem, template e nome de arquivo)
- Test: `tools/forge-core/algorithms.test.js` (ou o teste do runner existente)

**Interfaces:**
- Produces: `runAlgorithmPractice(id, code, language)` aceita `"java" | "javascript" | "python"`. Python roda `solution.py` com o executável `python` (Windows) e os mesmos casos de entrada/saída.

- [ ] **Step 1: Testes que falham:**
  - `runAlgorithmPractice("algo-01", "a,b=map(int,open(0).read().split());print(a+b)", "python")` → todos os casos `passed: true`;
  - código Python com erro de sintaxe → `passed: false` e `error` contendo `SyntaxError`;
  - `language: "ruby"` → erro `Escolha Java, JavaScript ou Python.`;
  - sem `python` no PATH → mensagem `Executável não encontrado: python.` (mantém o padrão de `execute`).
  - Os testes que dependem de Python instalado usam `{ skip: !hasPython }`, como os de Java fazem com `javac` (seguir o padrão existente).
- [ ] **Step 2:** Rodar o teste → FAIL.
- [ ] **Step 3:** Incluir `"python"` na lista aceita, arquivo `solution.py`, sem etapa de compilação, mesmo timeout do JavaScript; atualizar a mensagem de erro.
- [ ] **Step 4:** Workbench: seletor Java / JavaScript / Python (padrão **Python**), template Python lendo da entrada padrão, `filename` e rótulo do console conforme a linguagem.
- [ ] **Step 5:** `npm run test:system && npm run typecheck && npm run build:web` → PASS.
- [ ] **Step 6:** Commit `feat(dsa): Python no terminal de algoritmos`.

### Task 8: Layout IDE minimalista dentro do ForgeOS

Spec §6b ("Painel: layout de IDE minimalista" + "Sensação de sistema operacional"). Uma janela, foco. Reaproveitar `CodePad`, `InkConsole`, o terminal de algoritmos (Task 7), `workspace-tabs.ts`, `forge-commands.ts` e `api.ts`. O roteamento por caminho (`cd /…`) continua existindo por trás da paleta.

**Files:**
- Create: `tools/forge-web/src/lib/ide-explorer.ts` — árvore do explorador a partir da trilha
- Create: `tools/forge-web/src/lib/ide-status.ts` — textos da barra de sistema
- Create: `tools/forge-web/src/components/ide/` — `OsBar.tsx`, `Explorer.tsx`, `EditorTabs.tsx`, `BottomPanel.tsx`, `CommandPalette.tsx`, `BootScreen.tsx`, `ide.css`
- Modify: `tools/forge-web/src/App.tsx` — compõe o layout novo; a tela de terminal atual vira o conteúdo da aba "Terminal" do painel inferior
- Modify: `tools/forge-web/src/lib/forge-screen.ts:95-110` — menu sem "540 sessões" e sem Java/Spring na lista principal
- Modify: `tools/forge-web/src/lib/content-series.ts` — Java/Spring marcadas como opcionais
- Test: `tools/forge-core/ide.test.js` (importa os `.ts` de `forge-web/src/lib`, como `weekly-reference.test.js` já faz)

**Interfaces:**
- Consumes: `api.trail()` (níveis, nós, itens com `done`, `unitId`, `optional`), progresso de algoritmos do dia.
- Produces:
  - `buildExplorer(trail: TrailData): ExplorerNode[]`, `ExplorerNode = { id: string; label: string; kind: "level" | "node" | "item"; state: "done" | "current" | "pending"; dashed?: boolean; unitId?: string; children?: ExplorerNode[] }`
  - `systemBar(input: { levelName: string; percent: number; dsaToday: number; focusSeconds: number; now: Date }): { left: string; right: string }`
  - `paletteCommands(): Array<{ id: string; label: string; path: string }>`

- [ ] **Step 1: Testes que falham** em `ide.test.js`:
  - `buildExplorer` com a trilha real: raízes na ordem `lv1…lv7`, mais DSA; `lv6`, `lv7` e DSA com `dashed: true`; o primeiro item pendente do primeiro nível pendente é o único `state: "current"`; itens de unidades concluídas (`js-09`) têm `state: "done"`.
  - `systemBar({ levelName: "Fundamentos", percent: 42, dsaToday: 1, focusSeconds: 2292, now: new Date("2026-12-07T09:05:00") })` → `left` contém `ForgeOS`, `right` contém `DSA 1/2`, `38:12` e `09:05`.
  - `paletteCommands()` inclui `/competencias`, `/semana`, `/roteiro` (rótulo com "legado") e `/algoritmos`; nenhum rótulo contém `540`.
  - Menu de `forge-screen.ts`: não contém `540 sessões`; Java e Spring aparecem só sob `OPCIONAIS`.
- [ ] **Step 2:** `node --test tools/forge-core/ide.test.js` → FAIL.
- [ ] **Step 3:** Implementar `ide-explorer.ts`, `ide-status.ts` e o ajuste de menu/séries até os testes passarem.
- [ ] **Step 4:** Componentes de layout:
  - `OsBar`: topo, uma linha — `▣ ForgeOS` e menus Trilha · Exercícios · DSA · Terminal à esquerda; timer de foco, `DSA x/2` e relógio à direita.
  - `Explorer`: árvore com ✓ ● ○, pastas recolhíveis, grupos tracejados; clicar num item de unidade abre aula e código em abas.
  - `EditorTabs`: abas do editor (aula Markdown, `CodePad`), fecháveis.
  - `BottomPanel`: abas Testes · DSA · Terminal; redimensionável na vertical; Terminal = a tela atual do ForgeOS.
  - `CommandPalette`: `Ctrl+K` abre, filtra `paletteCommands()`, `Enter` navega, `Esc` fecha.
  - `BootScreen`: ASCII `FORGE` + 3 linhas de status, só na primeira abertura do dia (chave no `localStorage`), pulável com qualquer tecla, máximo 1,5 s.
  - Um tema escuro só; remover do layout principal dashboard RPG, herói, troca de tema e widget de Pomodoro (o timer vive na `OsBar`). Componentes antigos ficam no repositório, sem uso.
  - Abaixo de 768 px: explorador vira gaveta e o painel inferior colapsa em abas.
- [ ] **Step 5:** `npm run test:system && npm run typecheck && npm run lint && npm run build:web` → PASS.
- [ ] **Step 6:** Commit `feat(painel): layout IDE minimalista no ForgeOS`.

### Task 9: Próximas 4 semanas, ambiente, custos e repositórios

**Files:**
- Create: `docs/curriculum/proximas-semanas.md`
- Create: `docs/curriculum/ambiente-e-custos.md`
- Modify: `PROGRESS.md` (link para os dois)

- [ ] **Step 1:** `proximas-semanas.md`: semanas 1–4 (07/12 a 03/01) com meta, unidades (`sql-01` conserto, `sql-02`+, dias 43–56 do checkpoint Interface, `js-12`, `js-13`, `js-18`–`js-23`), entrega de cada semana, DSA (padrões da semana) e o episódio de conteúdo que sai dela. Inclui o **brief da unidade nova do checkpoint CLI** (semana 5: TS, Zod, Claude API com saída estruturada, streaming, retry; provedor simulado nos testes; nenhum teste depende de rede), para ser materializada até 28/12.
- [ ] **Step 2:** `ambiente-e-custos.md`: checklist com data-limite — Python + `uv` (antes da semana 15; para DSA em Python, já na semana 1), Docker (semana 7), conta AWS com **alarme de gasto** antes do primeiro deploy (semana 20), chave da Claude API com limite mensal definido pelo estudante (semana 5), Langfuse no plano gratuito. Campo "teto mensal: R$ ___" para o estudante preencher.
- [ ] **Step 3:** Registrar a decisão de **repositórios públicos próprios** por estação (`ticketatlas`, `app-treino`), com o Forge apontando para eles; a criação dos repositórios acontece no início de cada estação, não agora.
- [ ] **Step 4:** Commit `docs: próximas semanas, ambiente e custos`.

### Task 10: Verificação final

- [ ] **Step 1:** `npm run test:system && npm run typecheck && npm run lint && npm run build:web` → PASS, sem falha nova em relação ao baseline da Task 0.
- [ ] **Step 2:** `npm run forge:web`; abrir no navegador; screenshots: Trilha (desktop e ≤520 px) com 7 grupos na ordem da Task 2, DSA ao lado, lv6/lv7 compactos, herói no lv1; layout IDE no ForgeOS (barra de sistema, explorador com a trilha, abas, painel inferior, `Ctrl+K`), em desktop e ≤768 px; terminal de algoritmos rodando um caso em Python.
- [ ] **Step 3:** Conferir no painel que `js-01`…`js-09` e `sql-01` seguem concluídos.
- [ ] **Step 4:** Reportar ao usuário: commits, screenshots, falhas pré-existentes e o que ficou fora (planos de conteúdo e de posicionamento/vagas, kit rabiscado, mapa de metrô, unidades novas além do brief da CLI).
