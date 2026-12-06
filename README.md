<div align="center">

> **Trilha AI Engineer** ([ADR 0007](docs/adr/0007-ai-engineer-ts-python.md)): TS no produto, Python na IA, trilhas paralelas que se encaixam em checkpoints e estações, 10 h/semana + DSA diário + inglês. Fonte da verdade: [`trilha.json`](docs/curriculum/trilha.json) e o próximo passo em [`PROGRESS.md`](PROGRESS.md). O [roteiro de 540 dias](docs/curriculum/study-sessions.md) é legado.


# Backend Engineering Forge

Formação de **AI Engineer** orientada a projetos: TypeScript no produto
(API, regras, MCP, React) e Python no cérebro de IA (agente, RAG, memória,
evals). Um aplicativo desktop (ForgeOS, Tauri + Rust) e um painel local acompanham
unidades, testes, dicas e revisões.

![Python](https://img.shields.io/badge/Python-3-3776ab?logo=python&logoColor=white)
![Tauri](https://img.shields.io/badge/Tauri-2-24c8db?logo=tauri&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-3c873a?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-local-003b57?logo=sqlite&logoColor=white)
![Testes](https://img.shields.io/badge/suíte_de_sistema-131%2F131-2f9c6e)

![Dashboard do Forge Web](docs/screenshots/dashboard.png)

</div>

> Concluir esta trilha não transforma alguém automaticamente em
> desenvolvedor pleno. Senioridade também exige experiência real,
> responsabilidade em produção, colaboração e capacidade de lidar com
> problemas ambíguos. O objetivo é desenvolver competências técnicas e
> comportamentais compatíveis com um AI Engineer pleno, com evidência em
> projeto ([níveis por evidência](docs/curriculum/definicao-de-niveis.md)).

## Sumário

- [O que é](#o-que-é)
- [Painel](#painel)
- [Estado atual](#estado-atual)
- [Como funciona uma unidade](#como-funciona-uma-unidade)
- [Como rodar](#como-rodar)
- [CLI](#cli)
- [Roadmap](#roadmap)
- [Arquitetura do painel](#arquitetura-do-painel)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Stack](#stack)
- [Documentos de acompanhamento](#documentos-de-acompanhamento)
- [Créditos](#créditos)

## O que é

| | | |
| --- | --- | --- |
| <img src="docs/assets/icons/book-open.svg" width="20" alt=""> | **Currículo** | Trilha de 30 fases em 6 níveis: fundamentos, TicketAtlas em TypeScript, Python, cérebro de IA, App de treino e Horizonte 2, com [ementa de engenharia de IA](docs/curriculum/ai-engineering.md), DSA e inglês. Java/Spring, C, MuleSoft, .NET e Go são opcionais e ficam ocultos. |
| <img src="docs/assets/icons/flask-conical.svg" width="20" alt=""> | **Exercícios com testes** | Cada unidade tem aula em Markdown, código para implementar e testes que validam (`node --test` para JS/TS; JUnit 5 via Maven nas unidades Java opcionais). |
| <img src="docs/assets/icons/terminal.svg" width="20" alt=""> | **Ferramentas locais** | CLI e painel web que registram sessões, rodam testes, liberam dicas, marcam progresso e agendam revisões. |

O ritmo é de 10 h/semana em sessões de 2 h, com DSA diário em Python e 20
minutos de inglês. O [plano de 540 dias](docs/curriculum/professional-year.md)
(Java-first, pré-ADR 0007) é legado. O ciclo avançado segue aberto e sem prazo fixo.

Antes de React, os dias 43–56 ensinam [HTML, CSS, DOM e eventos](docs/curriculum/browser-foundations.md).
Você constrói pedra/papel/tesoura, depois um formulário e uma lista com fetch.
React começa no dia 62 e Java Core no dia 68.

## Painel

Roda em `127.0.0.1`, sem conta, sem hospedagem e sem container. O visual
segue um cliente de MMORPG clássico: molduras, herói em pixel art,
equipamento por tecnologia e registro de eventos.

### <img src="docs/assets/icons/map.svg" width="20" alt=""> Trilha

Ficha do personagem com nível (dos fundamentos ao ciclo avançado), XP
da formação, slots de equipamento que acendem conforme você avança em cada
tecnologia e skills em porcentagem. Abaixo, a árvore das 30 fases, com o
herói no nó atual. Cada fase abre um painel com o perfil daquele estágio, o
que já foi feito, o que falta (com checkbox) e o perfil seguinte.

![Trilha com ficha do personagem e árvore de fases](docs/screenshots/trail.png)

### <img src="docs/assets/icons/swords.svg" width="20" alt=""> Unidade

Cada exercício é uma missão com objetivo, exemplo de entrada e saída,
regras, armadilhas, teste individual e três níveis de dica. A lista lateral
mostra o status de cada missão. O último grupo é o chefão da unidade.

![Unidade com lista de missões e cartão de missão](docs/screenshots/unit.png)

### <img src="docs/assets/icons/layout-dashboard.svg" width="20" alt=""> Dashboard

Foco atual, tempo registrado, autonomia, registro de sessões, histórico de
unidades concluídas e exportação em JSON ou CSV. É a imagem do topo deste
arquivo.

### <img src="docs/assets/icons/chart-no-axes-column.svg" width="20" alt=""> Progresso

Todas as fases agrupadas por parte da formação, com status e unidades.

![Progresso da formação](docs/screenshots/progress.png)

### <img src="docs/assets/icons/sun-moon.svg" width="20" alt=""> Temas, Pomodoro e celular

Tema escuro (ardósia e dourado) e tema claro (pergaminho). O Pomodoro
registra a sessão ao terminar e tem ruído e lo-fi embutidos. No celular, a
navegação fica na barra inferior.

| Dashboard no tema claro | Trilha no tema claro |
| --- | --- |
| ![Dashboard no tema claro](docs/screenshots/dashboard-light.png) | ![Trilha no tema claro](docs/screenshots/trail-light.png) |

![Pomodoro aberto sobre o Dashboard](docs/screenshots/pomodoro.png)

<p align="center">
  <img src="docs/screenshots/mobile-dashboard.png" alt="Dashboard no celular" width="260">
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-trail.png" alt="Ficha do personagem no celular" width="260">
</p>

Regras de progresso:

- Toda unidade, fase e projeto ficam abertos. O progresso é
  marcado livremente.
- Gate é conquista, não bloqueio: suíte verde, reflexão de pelo menos 30
  caracteres e confiança 3 ou mais rendem um selo.
- Missão marcada à mão conta como feita e aparece como "marcada · sem teste
  verde".
- A classe do herói (Cavaleiro, Mago, Elfa, Lagarto) é escolhida na ficha.

## Estado atual

Retrato de 2026-12-06. O estado narrativo oficial fica em
[`PROGRESS.md`](PROGRESS.md) e as marcações do painel em `.forge/forge.db`.
Se este bloco divergir, valem essas fontes.

Trilha **AI Engineer** desde 2026-12-04 ([ADR 0007](docs/adr/0007-ai-engineer-ts-python.md)):
TypeScript no produto, Python no cérebro de IA. Estou no `lv1` (Fundamentos),
com a Semana 1 começando em 07/12/2026.

| Frente | Situação |
| --- | --- |
| `lv1` Fundamentos: JavaScript | Em andamento: unidades 1–9 concluídas; faltam as essenciais 12, 13 e 18–23 (erros, classes, promises, async, event loop) |
| `lv1` Fundamentos: SQL | Disponível: 8 unidades e ambiente Docker; `sql-01` concluída, suíte a revisar |
| `lv1` Fundamentos: Git, HTTP, TS e Node | Git no fluxo profissional (branch, commit pequeno, PR) é o próximo passo; 8 unidades de TS e 7 de Node preparadas |
| DSA em paralelo | 2 exercícios/dia em Python no terminal de algoritmos; sessão 01 (Big O) entregue |
| Inglês | 20 min/dia |
| `lv2`–`lv6` | Planejados: Estação 1 (TicketAtlas), Python, Estação 2 (cérebro de IA), Estação 3 (App de treino) e Horizonte 2 |
| `lv7` Opcionais | Ocultos da trilha: Java/Spring, LedgerFlow, C, MuleSoft, .NET e Go |
| Project 01 — Order Workbench CLI | Concluído: 12/12 testes, retrospectiva e explicação oral |
| ForgeOS desktop | Navegação em 4 abas e estética Omarchy prontas; verificação visual bloqueada por `msvcrt.lib` (ver [Roadmap](#roadmap)) |

Números:

- 54 unidades catalogadas (27 JS, 8 SQL, 8 TS, 7 Node, 1 DSA e 3 Java opcionais).
- 9 unidades de JavaScript concluídas; progresso fino no painel.
- Suíte de sistema: 131/131 testes (`npm run test:system`).
- Definição de Júnior, Pleno e Sênior em
  [`definicao-de-niveis.md`](docs/curriculum/definicao-de-niveis.md).

## Como funciona uma unidade

```text
ler a aula → responder as perguntas iniciais → resolver as missões
→ rodar o teste de cada missão ou a suíte → dica 1/2/3 só se travar
→ fechar a unidade com reflexão → revisar
```

- A unidade fecha com a suíte verde ou com todas as missões feitas. Fechar
  agenda revisões em 2, 7 e 30 dias.
- A autonomia registra o nível mais alto de dica revelada. Não é nota.

Regras completas do método e da mentoria em
[`LEARNING_CONTRACT.md`](LEARNING_CONTRACT.md).

## Como rodar

Requer Node.js 24 ou superior. Para o app desktop: Rust e o Visual Studio
Build Tools (MSVC v143 e Windows 11 SDK). Para as unidades Java opcionais: JDK 21+ e Maven 3.9+.

```bash
npm install
npm run forge:desktop   # app ForgeOS (Tauri)
```

O app desktop tem 4 abas (Hoje, Trilha, Praticar, Projetos) e atalhos: `Ctrl K`
busca, `1`–`4` trocam de aba, `I` mostra a sessão, `J`/`K` navegam no explorador
e `?` lista os atalhos.

O mesmo painel também roda no navegador com `npm run forge:web`, em
`http://127.0.0.1:4310`. O banco SQLite é criado em `.forge/forge.db`
na primeira execução.

O ForgeOS usa uma janela com saída e prompt xterm.js. Use **Ctrl+K** para
focar e `help` para ver as ações da tela atual. `map` lista as telas e
`help /semana` consulta outra tela. `help test` explica um comando.
`ls` lista diretórios, `pwd` mostra o
caminho e `cd ..` sobe um nível. Digite `cd` e pressione **Tab** para abrir
o menu de pastas. Use **↑/↓** ou **Tab** para escolher, **Enter** para abrir,
**→** para explorar subpastas e **Esc** para cancelar.
Use `man cd` para consultar a ajuda, `cd /linux` para abrir as práticas e
`tabs`, `tab 2` e `exit` para gerenciar as abas pelo prompt. Use
**Page Up** e **Page Down** para percorrer a saída.
A tela inicial mostra as sete frentes da semana. Abra `cd /semana/3` para
ver outro plano e use `start` para deixá-lo na tela inicial.
Os temas progridem dos fundamentos à operação em produção, adaptados do
roteiro da Jacque Tech. Abra uma frente, como `cd /semana/3/backend`, para ver
as unidades da matriz previstas e quais já estão concluídas.

Experimente `cd /unidade` e use `cd` + **Tab** para escolher uma linguagem.
O caminho `cd /unidade/javascript/js-01` abre a primeira unidade de JavaScript.
Use `ls` e `cd classifyValue`. Dentro do
exercício, `ide` ou `edit` abre somente seu arquivo virtual, `write` grava a tentativa
e `test` executa os testes. Use `check` ou `uncheck` para marcar ou desmarcar
o exercício. Em sessões, semanas e projetos, as linhas indicam os IDs das
etapas e metas. O editor também aceita **Ctrl+S** e **Ctrl+Enter**.
`cd /algoritmos/1` abre a primeira prática local em Java. `ls /conteudo`
lista as pautas de vídeo vinculadas ao roteiro.

Abra a versão React Ink com `npm run forge:terminal -- ts-01`. Use
↑/↓ para escolher a unidade, ←/→ para trocar de missão, E para abrir o arquivo
no editor local e R para rodar o teste.

| Comando | Para quê |
| --- | --- |
| `npm run forge:desktop` | app desktop ForgeOS (Tauri) |
| `npm run forge:web` | painel web local |
| `npm test` | testes da unidade ativa |
| `npm run test:unit -- js-02` | testes de uma unidade específica (`java-01` roda via Maven) |
| `mvn -q -f exercises/13-java-core/pom.xml test` | todos os testes Java (Fase 2) |
| `npm run test:system` | suíte das ferramentas do Forge |
| `npm run test:dsa` | sessão de DSA |
| `npm run test:project-01` | Project 01 — Order Workbench CLI |
| `npm run test:all` | tudo |
| `npm run forge -- <comando>` | CLI |
| `npm run lint` / `typecheck` / `format` | qualidade do código |
| `npm run build:web` | build do painel |
| `npm run sql:up` / `sql:down` / `sql:test` | PostgreSQL em Docker (Fase 3) |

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

## Roadmap

### Trilha de estudo (AI Engineer)

Fonte da verdade: [`docs/curriculum/trilha.json`](docs/curriculum/trilha.json).
TypeScript no produto (API, regras, MCP, React) e Python no cérebro de IA
(agente, RAG, memória, evals). Método: 10 h/semana em sessões de 2 h, base
puxada pela estação.

| Nível | Foco | Entrega |
| --- | --- | --- |
| `lv1` Fundamentos | JS, SQL, TS, IA, HTTP e Python para DSA | Base para a Estação 1 |
| `lv2` Estação 1 | TicketAtlas em TS: Express, React, Docker, auth | Produto web completo |
| `lv3` Python para IA | Linguagem, testes, async | Base do cérebro de IA |
| `lv4` Estação 2 | LLM, RAG, agentes, evals, integração externa | Cérebro de IA do TicketAtlas |
| `lv5` Estação 3 | App de treino: MCP, memória, AI Gateway, multi-tenant | Produto de IA em produção |
| `lv6` Horizonte 2 | Rumo a Sênior, sem prazo: cloud, SRE, arquitetura | Profundidade de Sênior |
| `lv7` Opcionais | Java/Spring, C, MuleSoft, .NET, Go | Ocultos da trilha |

Níveis de carreira por evidência (Júnior, Pleno, Sênior, era da IA):
[`definicao-de-niveis.md`](docs/curriculum/definicao-de-niveis.md) e
[ADR 0008](docs/adr/0008-niveis-por-evidencia-era-ia.md). Auditoria da
trilha: [`trilha-audit.md`](docs/curriculum/trilha-audit.md). Catálogo de
projetos em [`projects/README.md`](projects/README.md).

### ForgeOS desktop (Tauri + Rust)

| Etapa | Situação |
| --- | --- |
| Design Omarchy: translúcido, monoespaçado, temas Tokyo Night, Catppuccin, Gruvbox, Everforest e Matte Black | Feito |
| Navegação em 4 abas (Hoje, Trilha, Praticar, Projetos) com atalhos `1`–`4`, `I`, `J`/`K`, `?` e `Ctrl K` | Feito |
| Tela Hoje com um único foco; painel de sessão escondido por padrão; explorador só no nível atual | Feito |
| Verificação visual no app (modo claro, foco, janela estreita, acrylic vs mica) | Bloqueada: falta `msvcrt.lib` no Build Tools |
| Tema único oficial como base | Próximo |
| Robustez do Rust: Node órfão, porta dinâmica, queda do sidecar, logs, instância única | Planejado ([auditoria](docs/architecture/forgeos-desktop-audit.md)) |
| Atualizador e assinatura de release | Planejado |

### Planejamento pendente

- Avaliações por estação: debugging, code review, system design de LLM, mock de entrevista.
- Recorte de operação de produção (incidente, runbook, postmortem) nas Estações 2 e 3.
- Marco para começar a aplicar a vagas na Estação 2.

Índice completo em [`BACKEND_ENGINEERING_FORGE.md`](BACKEND_ENGINEERING_FORGE.md);
tabela legada fase a fase em [`ROADMAP.md`](ROADMAP.md). C#/.NET e Go podem ser
ativados a qualquer momento ([trilha poliglota](docs/tracks/POLYGLOT_BACKEND_TRACK.md)).

## Arquitetura do painel

```text
React local (Vite)
    │
    ▼
API Node/Express ─────── Markdown, missions.json e arquivos de teste
    │
    ├─────────────── execução permitida de node --test e do Maven/JUnit (Java)
    │
    ▼
SQLite local (.forge/forge.db)
```

O executor não aceita caminho vindo do navegador: a unidade é localizada no
currículo e o teste precisa estar dentro do workspace. O teste de uma
missão roda com padrão ancorado no nome do exercício. Nas unidades Java, ele
chama o Maven em `exercises/13-java-core` e lê o relatório do Surefire. Detalhes em
[`docs/architecture/forge-web-local.md`](docs/architecture/forge-web-local.md).

## Estrutura do repositório

```text
exercises/      unidades por fase (01-javascript-core, 02-typescript-core,
                03-node-core, 04-sql-postgresql, 12-dsa-algorithms,
                13-java-core: projeto Maven com JUnit 5)
projects/       catálogo de projetos (01-order-workbench-cli, 02-ledgerflow,
                11-ticketatlas, 04-postgres-marketplace-lab e outros; ver projects/README.md)
labs/           laboratórios (http, database, node-runtime, queues, security, observability)
assessments/    gates de fase, code review, debugging, system design, mock interviews
solutions/      soluções de referência
notes/          anotações de estudo
docs/           currículo, trilha (trilha.json), arquitetura, ADRs, screenshots
tools/          forge-cli, forge-core, forge-sql, forge-web
.forge/         banco SQLite local com sessões e progresso (não versionado)
```

Mapa detalhado em [`docs/REPOSITORY_MAP.md`](docs/REPOSITORY_MAP.md).

## Stack

| Camada | Tecnologia |
| --- | --- |
| Runtime | Node.js 24, ES Modules |
| Desktop | Tauri 2 e Rust, com o Node como sidecar |
| Linguagens dos exercícios | JavaScript, TypeScript, SQL, Python (DSA e IA) e Java 21+ (opcional) |
| Testes | `node --test` (JS/TS) e JUnit 5 com Maven (Java) |
| API do painel | Express 5 |
| Interface | React 19, Vite 8, Tailwind CSS 4, Radix UI, lucide-react |
| Visual | painel RPG (RPGUI, sprites 0x72, Jersey 10 e VT323); desktop em estilo Omarchy, translúcido e monoespaçado |
| Persistência | SQLite local (`node:sqlite`) |
| Conteúdo | Markdown com front matter (`gray-matter`, `react-markdown`) |
| Qualidade | ESLint, Prettier, TypeScript |

## Documentos de acompanhamento

- [`PROGRESS.md`](PROGRESS.md) — estado narrativo e de mentoria.
- [`ROADMAP.md`](ROADMAP.md) — fases completas da formação.
- [`docs/curriculum/ai-engineering.md`](docs/curriculum/ai-engineering.md) — ementa de engenharia de IA.
- [`docs/adr/`](docs/adr/README.md) — decisões de arquitetura (trilha AI Engineer na ADR 0007; Java-first e GCP são históricos).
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

## Algoritmos em paralelo

Abra **Algoritmos** para praticar por 20–30 minutos em Java e registrar
tentativas, dificuldades, ajuda e revisão. Você pode continuar a prática
anterior. Consulte a [rotina paralela](docs/curriculum/algorithm-practice.md).
Os fundamentos DSA continuam na formação principal.

O painel Algoritmos tem um ciclo de 60 sessões, com problemas locais, Codeforces
e LeetCode. A [sequência diária](docs/curriculum/algorithm-practice.md) alterna
tentativas, continuação e revisão. A conclusão de uma sessão fica separada do
resultado do problema e do progresso profissional.
