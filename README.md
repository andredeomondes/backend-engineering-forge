<div align="center">

# Backend Engineering Forge

Formação de **AI Engineer** orientada a projetos: TypeScript no produto
(API, regras, MCP, React) e Python no cérebro de IA (agente, RAG, memória,
evals). O ForgeOS, um app desktop (Tauri + Rust), guia a trilha, roda os testes
e registra o progresso.

![Python](https://img.shields.io/badge/Python-3-3776ab?logo=python&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-3c873a?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Tauri](https://img.shields.io/badge/Tauri-2-24c8db?logo=tauri&logoColor=white)
![Testes](https://img.shields.io/badge/suíte_de_sistema-131%2F131-2f9c6e)

</div>

> Concluir esta trilha não transforma alguém automaticamente em
> desenvolvedor pleno. Senioridade também exige experiência real,
> responsabilidade em produção e colaboração. O objetivo é desenvolver
> competências compatíveis com um AI Engineer pleno, com evidência em projeto
> ([níveis por evidência](docs/curriculum/definicao-de-niveis.md)).

## Sumário

- [A trilha](#a-trilha)
- [Estado atual](#estado-atual)
- [ForgeOS desktop](#forgeos-desktop)
- [Como rodar](#como-rodar)
- [Como funciona uma unidade](#como-funciona-uma-unidade)
- [CLI](#cli)
- [Arquitetura](#arquitetura)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Stack](#stack)
- [Documentos](#documentos)
- [Créditos](#créditos)

## A trilha

Fonte da verdade: [`trilha.json`](docs/curriculum/trilha.json) e o próximo
passo em [`PROGRESS.md`](PROGRESS.md). Ritmo: 10 h/semana em sessões de 2 h,
com DSA diário em Python e 20 minutos de inglês. São 30 fases em 6 níveis,
puxadas pelos projetos.

| Nível | Foco | Fases | Entrega |
| --- | --- | --- | --- |
| `lv1` Fundamentos | JS, SQL, TS aplicado, HTML/CSS/DOM, IA, Node e HTTP | 7 | Base para a Estação 1 |
| `lv2` Estação 1 | TicketAtlas em TS: API, React, cache, mensageria, Docker, auth, qualidade | 4 | Produto web completo |
| `lv3` Python para IA | Linguagem, testes, async | 1 | Base do cérebro de IA |
| `lv4` Estação 2 | Cérebro de IA: LLM, RAG, agentes, evals, integração externa, cloud e CI/CD | 3 | Cérebro de IA do TicketAtlas |
| `lv5` Estação 3 | App de treino: MCP, memória, AI Gateway, multi-tenant, arquitetura | 2 | Produto de IA em produção |
| `lv6` Horizonte 2 | Rumo a Sênior, sem prazo: performance, SRE, segurança, system design, liderança | 13 | Profundidade de Sênior |

Níveis de carreira (Júnior, Pleno, Sênior) em
[`definicao-de-niveis.md`](docs/curriculum/definicao-de-niveis.md) e no
[ADR 0008](docs/adr/0008-niveis-por-evidencia-era-ia.md). Ementa de IA em
[`ai-engineering.md`](docs/curriculum/ai-engineering.md). Projetos em
[`projects/README.md`](projects/README.md).

## Estado atual

Retrato de 2026-12-06. O estado narrativo oficial fica em
[`PROGRESS.md`](PROGRESS.md) e as marcações do app em `.forge/forge.db`.
Se este bloco divergir, valem essas fontes.

| Frente | Situação |
| --- | --- |
| `lv1` JavaScript | Em andamento: unidades 1–9 concluídas; faltam as essenciais 12, 13 e 18–23 (erros, classes, promises, async, event loop) |
| `lv1` SQL | Disponível: 8 unidades e ambiente Docker; `sql-01` concluída, suíte a revisar |
| `lv1` Git, HTTP, TS e Node | Git no fluxo profissional (branch, commit pequeno, PR) é o próximo passo; 8 unidades de TS e 7 de Node preparadas |
| DSA em paralelo | 2 exercícios/dia em Python no terminal de algoritmos |
| `lv2`–`lv6` | Planejados |

Suíte de sistema: 131/131 testes (`npm run test:system`).

## ForgeOS desktop

App Tauri com 4 abas: **Hoje** (próxima missão), **Trilha**, **Praticar**
(exercícios e DSA) e **Projetos**. Visual translúcido e monoespaçado, em estilo
Omarchy, com os temas Tokyo Night, Catppuccin, Gruvbox, Everforest e Matte Black.

| Atalho | Ação |
| --- | --- |
| `Ctrl K` | busca qualquer conteúdo |
| `1` – `4` | troca de aba |
| `I` | mostra ou esconde sessão e progresso |
| `J` / `K` | navega no explorador |
| `?` | lista os atalhos |

Próximos passos do app: tema único oficial como base e robustez do Rust (Node
órfão, porta dinâmica, queda do sidecar, logs, instância única), em
[`forgeos-desktop-audit.md`](docs/architecture/forgeos-desktop-audit.md).

## Como rodar

Requer Node.js 24 ou superior, Rust e o Visual Studio Build Tools (MSVC v143 e
Windows 11 SDK).

```bash
npm install
npm run forge:desktop
```

O banco SQLite é criado em `.forge/forge.db` na primeira execução. A interface
também abre no navegador com `npm run forge:web`, em `http://127.0.0.1:4310`.

| Comando | Para quê |
| --- | --- |
| `npm run forge:desktop` | app desktop ForgeOS (Tauri) |
| `npm run forge:web` | interface no navegador |
| `npm test` | testes da unidade ativa |
| `npm run test:unit -- js-02` | testes de uma unidade específica |
| `npm run test:system` | suíte das ferramentas do Forge |
| `npm run test:dsa` | sessão de DSA |
| `npm run test:all` | tudo |
| `npm run forge -- <comando>` | CLI |
| `npm run lint` / `typecheck` / `format` | qualidade do código |
| `npm run build:web` | build da interface |
| `npm run sql:up` / `sql:down` / `sql:test` | PostgreSQL em Docker |

## Como funciona uma unidade

```text
ler a aula → responder as perguntas iniciais → resolver as missões
→ rodar o teste de cada missão ou a suíte → dica 1/2/3 só se travar
→ fechar a unidade com reflexão → revisar
```

- Toda unidade, fase e projeto ficam abertos. O progresso é marcado livremente.
- Gate é conquista, não bloqueio: suíte verde, reflexão de pelo menos 30
  caracteres e confiança 3 ou mais rendem um selo (★).
- Fechar uma unidade agenda revisões em 2, 7 e 30 dias.
- A autonomia registra o nível mais alto de dica revelada. Não é nota.

Regras completas em [`LEARNING_CONTRACT.md`](LEARNING_CONTRACT.md).

## CLI

O que o painel faz também existe no terminal:

```bash
npm run forge -- status
```

```text
Backend Engineering Forge — status

Foco atual: Unidade 9 — map, filter, find, some, every, reduce (js-09)
Tempo total: 1.3h (75 min)
Unidades concluídas: 9/54
```

| Comando | O que faz |
| --- | --- |
| `status` | mostra o estado atual |
| `log` | registra uma sessão de estudo |
| `focus <js-02>` | define a unidade ativa |
| `test [js-02]` | executa os testes de uma unidade |
| `hint <1\|2\|3>` | revela uma dica progressiva |
| `progress` | lista todas as unidades |
| `review` | lista revisões agendadas |
| `next` | abre a próxima unidade |
| `export [json\|csv]` | exporta os dados |
| `import <json> --replace` | restaura um backup |

## Arquitetura

```text
Tauri (Rust) → janela com React (Vite)
    │
    ▼
API Node/Express ─────── Markdown, missions.json e arquivos de teste
    │
    ├─────────────── execução permitida de node --test
    │
    ▼
SQLite local (.forge/forge.db)
```

O executor não aceita caminho vindo do navegador: a unidade é localizada no
currículo e o teste precisa estar dentro do workspace. O teste de uma
missão roda com padrão ancorado no nome do exercício. Detalhes em
[`docs/architecture/forge-web-local.md`](docs/architecture/forge-web-local.md).

## Estrutura do repositório

```text
exercises/      unidades por fase (JavaScript, TypeScript, Node, SQL, DSA)
projects/       TicketAtlas (11), App de treino (12) e demais; ver projects/README.md
labs/           laboratórios (http, database, node-runtime, queues, security, observability)
assessments/    gates de fase, code review, debugging, system design, mock interviews
docs/           currículo, trilha (trilha.json), arquitetura, ADRs
src-tauri/      app desktop (Rust)
tools/          forge-cli, forge-core, forge-sql, forge-web
.forge/         banco SQLite local com sessões e progresso (não versionado)
```

Mapa detalhado em [`docs/REPOSITORY_MAP.md`](docs/REPOSITORY_MAP.md).

## Stack

| Camada | Tecnologia |
| --- | --- |
| Desktop | Tauri 2 e Rust, com o Node como sidecar |
| Runtime | Node.js 24, ES Modules |
| Linguagens dos exercícios | JavaScript, TypeScript, SQL e Python (DSA e IA) |
| Testes | `node --test` (JS/TS) e testes de Python |
| API | Express 5 |
| Interface | React 19, Vite 8, Tailwind CSS 4, Radix UI, lucide-react |
| Persistência | SQLite local (`node:sqlite`) |
| Conteúdo | Markdown com front matter (`gray-matter`, `react-markdown`) |
| Qualidade | ESLint, Prettier, TypeScript |

## Documentos

- [`PROGRESS.md`](PROGRESS.md) — estado narrativo e de mentoria.
- [`ROADMAP.md`](ROADMAP.md) — fases completas da formação.
- [`docs/curriculum/ai-engineering.md`](docs/curriculum/ai-engineering.md) — ementa de engenharia de IA.
- [`docs/adr/`](docs/adr/README.md) — decisões (ADR 0007 trilha AI Engineer, ADR 0008 níveis por evidência).
- [`STUDY_LOG.md`](STUDY_LOG.md) — diário de sessões de estudo.
- [`SKILLS_MATRIX.md`](SKILLS_MATRIX.md) — estado de cada competência.
- [`LEARNING_CONTRACT.md`](LEARNING_CONTRACT.md) — regras do método e da mentoria.
- [`BACKEND_ENGINEERING_FORGE.md`](BACKEND_ENGINEERING_FORGE.md) — especificação da formação.
- [`docs/README.md`](docs/README.md) — índice da documentação.
- [`docs/REPOSITORY_MAP.md`](docs/REPOSITORY_MAP.md) — mapa curto para pessoas e agentes de IA.
- [`docs/architecture/forge-web-local.md`](docs/architecture/forge-web-local.md) — arquitetura do painel.

Comandos de mentoria (`INICIAR`, `PROXIMA_UNIDADE`, `SELECIONAR_TRILHA`,
`REVISAR`, `DICA_1/2/3`, `MOSTRAR_SOLUCAO`, `SIMULAR_BUG`, `SIMULAR_PR`,
`AVALIAR_FASE`, `GERAR_PROJETO` e outros) estão em
[`LEARNING_CONTRACT.md`](LEARNING_CONTRACT.md).

## Créditos

- Sprites: [16x16 DungeonTileset II](https://0x72.itch.io/dungeontileset-ii), por 0x72 (CC0).
- Molduras, barras e ícones de slot: [RPGUI](https://github.com/RonenNess/RPGUI), por Ronen Ness (Zlib).
- Ícones deste README: [Lucide](https://lucide.dev) (ISC).
- Fontes: Jersey 10 e VT323 (SIL Open Font License).

Detalhes em [`tools/forge-web/src/public/CREDITS.md`](tools/forge-web/src/public/CREDITS.md).

