<div align="center">

# Backend Engineering Forge

Formação em **engenharia de IA com TypeScript e Python**, guiada por um projeto só: a
[plate.ia](projects/24-plateia/README.md). O **ForgeOS**, um app desktop feito com Tauri, mostra o próximo passo,
roda os testes e guarda o progresso.

![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3-3776ab?logo=python&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-3c873a?logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Tauri](https://img.shields.io/badge/Tauri-2-24c8db?logo=tauri&logoColor=white)

![Aba Hoje do ForgeOS, com a próxima unidade, o problema de algoritmo e as revisões do dia](docs/screenshots/forgeos-hoje.png)

</div>

> Terminar a trilha não torna ninguém pleno sozinho: isso também pede trabalho real, produção e equipe. O objetivo é
> chegar com competência demonstrada em projeto ([níveis por evidência](docs/curriculum/definicao-de-niveis.md)).

## Sumário

- [A trilha](#a-trilha)
- [O projeto final: plate.ia](#o-projeto-final-plateia)
- [Como se estuda aqui](#como-se-estuda-aqui)
- [ForgeOS](#forgeos)
- [Como rodar](#como-rodar)
- [Sincronização entre computadores](#sincronização-entre-computadores)
- [Arquitetura](#arquitetura)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Documentos](#documentos)
- [Créditos](#créditos)

## A trilha

```mermaid
flowchart LR
  B1["1 · Base<br/>60 h"] --> B2["2 · Produto<br/>71 h"]
  B2 --> B3["3 · IA<br/>69 h"]
  B3 --> B4["4 · Operação<br/>64 h"]
  B1 -.-> E["escopo aprovado"]
  B2 -.-> V1["v1 no ar"]
  B3 -.-> V2["v2 com assistente"]
  B4 -.-> V5["v3, v4 e v5"]
```

| Bloco | O que se estuda | Pronto quando |
| --- | --- | --- |
| 1 · Base | JavaScript, TypeScript, HTTP, SQL, Python e descoberta | quem organiza eventos aprovou o escopo de uma página |
| 2 · Produto | NestJS, PostgreSQL, login, papéis, modelo de ameaças, Redis, BullMQ, React e Docker | 200 pessoas disputam 50 lugares sem venda dupla |
| 3 · IA | LLMs, RabbitMQ, busca híbrida, RAG, evals, red team, MCP e LangGraph | uma piora plantada reprova o PR |
| 4 · Operação | pagamento de teste, AWS, carga, rastreamento, modelo reserva, cache, memória e segurança no cliente | o aviso repetido confirma uma vez, e a página de resultado existe |

São cerca de **264 h**: 53 semanas com 5 h, ou 26 com 10 h. TypeScript fica com API, telas e integração; Python, com busca,
agentes e avaliação. Ao lado, correm **40 problemas de algoritmos em C++**, cerca de 1 h por semana.

Fine-tuning, vários agentes, system design e fundamentos de computação ficam fora do caminho principal. Java está no arquivo.
A ordem que o app segue está em [`trilha.json`](docs/curriculum/trilha.json), e as horas, em
[`01-etapas.md`](docs/plano-reorg/01-etapas.md). **O ponto atual do estudo fica em [`PROGRESS.md`](PROGRESS.md).**

## O projeto final: plate.ia

Ingressos com mapa de lugares para teatros, cineclubes, atléticas e shoppings com várias salas, com IA para cada pessoa. O difícil é
duas pessoas quererem a mesma cadeira ao mesmo tempo, e um assistente que ajuda **sem nunca comprar sozinho**.

| Escolher o lugar | Falar com o assistente |
| --- | --- |
| ![Desenho do mapa de lugares com a escolha e a dica do assistente](docs/telas/plateia-lugares-teatro.png) | ![Desenho da conversa em que o assistente propõe segurar dois lugares e espera o botão](docs/telas/plateia-assistente.png) |

| Versão | O que entrega |
| --- | --- |
| v1 | mapa, reserva com prazo, ingresso e portaria |
| v2 | assistente com fonte, agente que propõe, MCP e evals |
| v3 | espaços com várias salas, em formato de cinema, teatro e arena; pagamento de teste, carga, modelo reserva e painel |
| v4 | memória com consentimento e Telegram |
| v5 | copiloto de quem organiza, suporte com IA e login da empresa |

**Situação:** as imagens são desenhos. O guia, as [53 telas](docs/telas/README.md), os
[testes de aceite](projects/24-plateia/aceite/README.md), os [testes de carga](projects/24-plateia/carga/README.md) e o
[red team](projects/24-plateia/seguranca/README.md) estão prontos. O código ainda não começou: ele nasce junto com cada bloco,
em repositório próprio.

## Como se estuda aqui

```text
ler a aula → tentar o exercício → rodar os testes → dica 1, 2 ou 3 se travar → escrever o resumo → revisar
```

- **Todo item da trilha tem prática com teste**, e o teste começa falhando.
- **Tudo fica aberto.** O selo ★ pede testes verdes, uma reflexão curta e confiança 3 ou mais, mas não bloqueia nada.
- **As revisões** voltam em 2, 7 e 30 dias, no máximo 3 por dia.
- **IA por etapa:** nada nos exercícios e nos [7 miniprojetos](projects/README.md#miniprojetos); liberada na plate.ia, aos
  poucos, para o que eu já fiz sozinho e sei reprovar ([regras](docs/plano-reorg/03-agentes.md)).

| Prática | Onde | O que tem |
| --- | --- | --- |
| Unidades de base | [`exercises/`](exercises) | JavaScript (27), TypeScript (9) e SQL (8) |
| Prática dos blocos | [`exercises/20-pratica`](exercises/20-pratica/README.md) | mais de 160 exercícios de API, IA e operação |
| Miniprojetos | [`projects/17` a `23`](projects/README.md#miniprojetos) | Express, NestJS, Redis, BullMQ, Python, RabbitMQ e Kafka |
| Algoritmos | [guia](docs/curriculum/algorithm-practice.md) | 40 essenciais em 10 padrões, e um banco de 644 sessões |

As regras completas estão em [`LEARNING_CONTRACT.md`](LEARNING_CONTRACT.md).

## ForgeOS

App desktop com quatro abas: **Hoje**, **Trilha**, **Praticar** e **Projetos**. A barra lateral mostra só os quatro blocos, a
plate.ia e os algoritmos.

| Trilha | Aula |
| --- | --- |
| ![Trilha com os quatro blocos e o progresso de cada fase](docs/screenshots/forgeos-trilha.png) | ![Aula aberta, com abas de teoria, exercício, livros, resumo e mapa mental](docs/screenshots/forgeos-teoria.png) |
| **Exercício com editor e testes** | **40 problemas de algoritmos** |
| ![Exercício com enunciado, exemplo, editor e botão de rodar o teste](docs/screenshots/forgeos-unidade.png) | ![Lista de algoritmos por padrão, com o próximo em destaque](docs/screenshots/forgeos-dsa.png) |

Cada aula tem **resumo** em Markdown e **mapa mental** em Excalidraw, salvos no banco local. Temas: Matte Black, Tokyo Night,
Catppuccin, Gruvbox e Everforest.

| Atalho | Ação |
| --- | --- |
| `Ctrl K` | busca qualquer conteúdo |
| `1` a `4` | troca de aba |
| `I` | mostra ou esconde sessão e progresso |
| `J` / `K` | desce e sobe no explorador |
| `?` | lista os atalhos |

## Como rodar

Precisa de Node.js 24 ou superior, Rust e Visual Studio Build Tools (MSVC v143 e Windows 11 SDK). No Linux, no lugar das
Build Tools: `webkit2gtk-4.1` e `gtk3`.

```bash
npm install
npm run forge:desktop
```

Para a prática dos blocos, instale uma vez as dependências dela. O [uv](https://docs.astral.sh/uv/) cuida do Python:

```bash
cd exercises/20-pratica
npm install
uv sync
```

O banco nasce em `.forge/forge.db` na primeira abertura. Sem Rust, `npm run forge:web` abre a mesma interface em
`http://127.0.0.1:4310`.

| Comando | Para quê |
| --- | --- |
| `npm run forge:desktop` | abrir o ForgeOS em desenvolvimento |
| `npm run build:desktop` | gerar o executável e o instalador |
| `npm run test:unit -- js-13` | testar uma unidade de base |
| `npm run teste -- f45-revisao-diff` | testar um exercício dos blocos, dentro de `exercises/20-pratica` |
| `npm run test:system` | testar as ferramentas do Forge |
| `npm run lint` e `npm run typecheck` | conferir o código |
| `npm run sql:up`, `sql:test` e `sql:down` | PostgreSQL em Docker, para as unidades de SQL |
| `npm run forge -- status` | ver o estado no terminal; sem comando, lista os outros |

## Sincronização entre computadores

O ForgeOS mantém o progresso igual em todos os computadores pelo próprio repositório:

- **Ao abrir e a cada minuto**, traz o que veio do outro computador e junta com o banco local.
- **Ao salvar**, grava `progress/forge-state.json`, faz um commit `sync: progresso do Forge` e envia. O código dos exercícios
  salvo no editor vai junto.
- **Edição nos dois lados** é unida registro a registro, e a mais recente vence. O `.gitattributes` ensina o `git pull` manual a
  fazer o mesmo.
- **Mudança no código do Forge nunca entra sozinha.** Com commits seus por enviar, o selo mostra "Envio pendente" até o
  `git push`.

Sem internet, tudo fica salvo e sobe depois. Para desligar, inicie com `FORGE_SYNC=0`.

> [!WARNING]
> O repositório é público: reflexões, resumos e notas ficam visíveis no GitHub. Os livros e o texto citado deles não sobem.

## Arquitetura

```mermaid
flowchart LR
  T["Tauri · Rust"] --> R["React e Vite"]
  R --> A["API em Express"]
  A --> C["Markdown e testes"]
  A --> X["executor de testes"]
  A --> D[("SQLite local")]
  D <-->|estado em JSON| G["GitHub"]
```

O executor não aceita caminho vindo da tela: ele acha a unidade no currículo e só roda teste de dentro do projeto. Detalhes em
[`forge-web-local.md`](docs/architecture/forge-web-local.md).

| Camada | Tecnologia |
| --- | --- |
| Desktop | Tauri 2 e Rust, com o Node ao lado |
| API do app | Node.js 24 e Express 5 |
| Interface | React 19, Vite 8 e Tailwind CSS 4 |
| Dados | SQLite (`node:sqlite`) |
| Testes | `node --test` e pytest |

## Estrutura do repositório

```text
docs/
  curriculum/      trilha.json, níveis e ementa
  lessons/         uma aula por item da trilha
  plano-reorg/     blocos, horas e regras de uso de IA
  telas/           desenhos dos projetos
  adr/             decisões
  conteudo/        plano de posts e vídeos
exercises/
  01 a 04          JavaScript, TypeScript, Node e SQL
  12, 13           algoritmos; Java (arquivo)
  20-pratica/      um exercício por item dos blocos
projects/
  24-plateia/      projeto final: guia, aceite, carga e segurança
  17 a 23          miniprojetos
  11-ticketatlas/  sistema de treino das aulas
  demais           ideias guardadas e arquivo
src-tauri/         app desktop
tools/             núcleo, API, interface, CLI e SQL do Forge
progress/          estado sincronizado; não edite à mão
labs/ assessments/ experimentos e avaliações
```

Mapa mais detalhado em [`docs/REPOSITORY_MAP.md`](docs/REPOSITORY_MAP.md).

## Documentos

| Para saber | Abra |
| --- | --- |
| Onde o estudo está | [`PROGRESS.md`](PROGRESS.md) |
| Por que a trilha é assim | [decisões](docs/adr/README.md), da [0012](docs/adr/0012-quatro-blocos-plateia.md) à [0016](docs/adr/0016-foco-em-python-typescript-ia.md) |
| Quais assuntos de IA estão cobertos | [matriz de assuntos](docs/curriculum/matriz-ganeko.md) |
| Como a segurança é testada | [guia de segurança da plate.ia](projects/24-plateia/seguranca/README.md) |
| Todos os projetos | [`projects/README.md`](projects/README.md) |
| Competências e evidências | [`SKILLS_MATRIX.md`](SKILLS_MATRIX.md) |
| O que vira post e vídeo | [plano de conteúdos](docs/conteudo/plano-typescript-python-ia.md) |
| Como um agente deve trabalhar aqui | [`AGENTS.md`](AGENTS.md) |

## Créditos

- Ícones: [Lucide](https://lucide.dev) (ISC).
- Cartazes das telas da plate.ia: Wikimedia Commons, com autor e licença em [`CREDITOS.md`](docs/telas/cartazes/CREDITOS.md).
- Sprites: [16x16 DungeonTileset II](https://0x72.itch.io/dungeontileset-ii), por 0x72 (CC0).
- Molduras: [RPGUI](https://github.com/RonenNess/RPGUI), por Ronen Ness (Zlib).

Lista completa da arte do app em [`CREDITS.md`](tools/forge-web/src/public/CREDITS.md).
