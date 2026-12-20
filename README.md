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
- [Sincronização entre computadores](#sincronização-entre-computadores)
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
com programação competitiva em C++ em paralelo e 20 minutos de inglês. São 38 fases em 7 níveis,
puxadas pelos projetos. Linguagens: C (base de computação), TypeScript (produto)
e Python (IA, algoritmos e automação).

| Nível | Foco | Fases | Entrega |
| --- | --- | --- | --- |
| `lv1` Programming Foundations | Terminal, Git, JS, TS aplicado, HTML/CSS/DOM, introdução a IA | 5 | Autonomia em programação |
| `lv2` Computer Science Foundations | C e memória, sockets e redes, SO e arquitetura, algoritmos e matemática discreta | 4 | Como o computador funciona |
| `lv3` Software & Backend Engineering | Node, SQL, design e testes, TicketAtlas (Express, React, NestJS), cache e mensageria | 7 | Produto web profissional |
| `lv4` Python & AI Foundations | Python intermediário, FastAPI, NumPy, matemática e ML para IA | 2 | Base do cérebro de IA |
| `lv5` Applied AI Engineering | RAG, agentes, MCP, evals e segurança de IA | 2 | Cérebro de IA do TicketAtlas |
| `lv6` Production Engineering | Linux, AWS, CI/CD, Terraform, observabilidade, performance, App de treino | 8 | Sistema em produção |
| `lv7` Advanced Engineering | Arquitetura, sistemas distribuídos, SRE, segurança, system design, liderança | 10 | Sem prazo |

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
| `lv3` SQL | Disponível: 8 unidades e ambiente Docker; `sql-01` concluída, suíte a revisar (SQL passou do `lv1` para o `lv3`, sem perder progresso) |
| `lv1` Git e TS | Git no fluxo profissional (branch, commit pequeno, PR) é o próximo passo; 8 unidades de TS preparadas |
| `lv2` C e CS | Catalogado (C, SO, redes, algoritmos, discreta); aulas e exercícios entram perto do bloco |
| DSA em paralelo | Programação competitiva em C++: 644 sessões em 14 etapas, com aulas e listas da Maratona UFMG ([guia](docs/curriculum/algorithm-practice.md)) |
| `lv3`–`lv7` | Planejados; 7 unidades de Node preparadas no `lv3` |

Suíte de sistema: 142/142 testes (`npm run test:system`).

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

### Telas

| Hoje | Trilha |
| --- | --- |
| ![Hoje: próxima missão e DSA do dia](docs/screenshots/forgeos-hoje.png) | ![Trilha com os 7 níveis no explorador](docs/screenshots/forgeos-trilha.png) |

### Teoria, resumo e mapa mental

Cada item de teoria do LV1 (ambiente e Web, HTML/CSS/DOM, TypeScript aplicado e
fundamentos de IA, 30 páginas em [`docs/lessons`](docs/lessons)) abre num leitor
com tipografia de leitura, sumário lateral que acompanha a rolagem, avisos
(Dica, Atenção, Na prática) e blocos de código com botão de copiar. Cada página,
e também cada unidade de código, tem duas abas suas, salvas em `.forge/forge.db` e
incluídas no backup:

- **Resumo**: editor de Markdown que formata ao vivo, estilo Notion (`#` vira título,
  `**negrito**`, listas, citações e código).
- **Mapa mental**: quadro Excalidraw por página.

| Leitor de teoria | Resumo em Markdown | Unidade com Resumo e Mapa |
| --- | --- | --- |
| ![Leitor de teoria](docs/screenshots/forgeos-teoria.png) | ![Editor de resumo](docs/screenshots/forgeos-resumo.png) | ![Unidade de JavaScript](docs/screenshots/forgeos-unidade.png) |

Próximos passos do app: tema único oficial como base e robustez do Rust (Node
órfão, porta dinâmica, queda do sidecar, logs, instância única), em
[`forgeos-desktop-audit.md`](docs/architecture/forgeos-desktop-audit.md).

## Como rodar

Requer Node.js 24 ou superior, Rust e o Visual Studio Build Tools (MSVC v143 e
Windows 11 SDK). No Linux, no lugar das Build Tools: `webkit2gtk-4.1` e `gtk3`.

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

## Sincronização entre computadores

O ForgeOS (desktop ou navegador) mantém o progresso igual em todos os
computadores pelo próprio repositório no GitHub:

- **Ao abrir** e **a cada minuto**, traz o que veio do outro computador e
  mescla com o banco local.
- **Ao salvar** qualquer coisa no painel, grava o estado em
  `progress/forge-state.json`, faz um commit `sync: progresso do Forge` e envia.
  O código dos exercícios salvo pelo editor vai no mesmo commit.
- **Edições nos dois computadores** são mescladas registro a registro (o mais
  recente vence; uma edição nunca é perdida para uma remoção). O
  `.gitattributes` liga um merge driver para que até um `git pull` manual mescle
  esse arquivo sem conflito.
- **O que entra:** progresso, sessões, reflexões, revisões, resumos, mapas
  mentais, grifos e notas de livros, algoritmos e o `localStorage` do painel
  (metas, evidências, marcos, rascunhos). Volume, pomodoro e zoom ficam em cada
  aparelho. O texto citado dos livros **não** vai para o Git (a biblioteca é
  privada); o outro computador o reconstrói pela posição do grifo.
- **O que nunca entra:** suas mudanças no código do Forge. O commit automático
  leva só o arquivo de estado e os exercícios salvos pelo app, e o envio
  espera quando há commits seus ainda não enviados (o selo mostra "Envio
  pendente" até o seu `git push`).

O selo no canto inferior direito mostra o estado; clique nele para sincronizar
na hora. Sem internet, o progresso fica salvo e sobe depois. Para desligar,
inicie com `FORGE_SYNC=0`. O repositório é público: reflexões e notas ficam
visíveis no GitHub.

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
| Linguagens dos exercícios | JavaScript, TypeScript, SQL, Python (IA) e C++ (algoritmos) |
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

