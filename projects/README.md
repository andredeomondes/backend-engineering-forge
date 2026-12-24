# Projetos do Forge

A trilha tem **um projeto final**, a plate.ia, que cresce com os quatro blocos, e miniprojetos que ensinam
uma coisa nova por vez ([ADR 0012](../docs/adr/0012-quatro-blocos-plateia.md)). Tudo fica aberto; a ordem é uma
recomendação.

```mermaid
flowchart LR
  M[Miniprojeto · sem IA] -->|leve para| T[plate.ia · com IA]
  T --> V1[v1 · Bloco 2] --> V2[v2 · Bloco 3] --> V3[v3 e v4 · Bloco 4]
```

## Projeto final

[plate.ia](24-plateia/README.md): ingressos para eventos pequenos, com mapa de lugares e assistente de IA. Tem
telas, diagramas, contrato e testes de aceite por versão.

O [TicketAtlas](11-ticketatlas/README.md), a central de chamados, continua como **sistema de treino** das aulas.

## Miniprojetos

Você escreve todo o código, sem IA. O próximo só abre depois que a ideia do anterior entrar na plate.ia. O do
Kafka é opcional.

| # | Projeto | Bloco | Única novidade | Horas |
|---|---|---|---|---|
| 1 | [Balcão Express](17-mini-express/README.md) | 1 | rota, middleware e erro | 5 |
| 2 | [Balcão Nest](18-mini-nest/README.md) | 2 | módulos e injeção de dependência | 5 |
| 3 | [Limitador Redis](19-mini-redis/README.md) | 2 | contador atômico com expiração | 4 |
| 4 | [Fila de resumos](20-mini-bullmq/README.md) | 2 | trabalho fora da requisição | 6 |
| 5 | [Avaliador Python](21-mini-avaliador/README.md) | 1 | Python com pytest | 4 |
| 6 | [Guias com RabbitMQ](22-mini-rabbitmq/README.md) | 3 | mensagem entre linguagens | 8 |
| 7 | [Histórico com Kafka](23-mini-kafka/README.md) | opcional | reler eventos | 6 |

O servidor MCP de RAG (`f50-mcp-rag`) e o importador de planilha (`f54-planilha`) são feitos como exercícios da trilha.

## Ideias guardadas

Fora do caminho desde o [ADR 0014](../docs/adr/0014-foco-na-plate-ia.md): o foco é a plate.ia. Uma volta só se uma vaga
que você quer pedir, ou se uma pessoa de verdade trouxer o problema.

Cada um é um **aplicativo completo**: telas, API, empresas e papéis, RAG com fonte, agente com aprovação,
guardrails, avaliação, observabilidade, filas e deploy. O NotaCerta traz a tabela que liga cada fase da
trilha a uma parte do projeto. Aqui você pode usar Claude Code, Codex e ChatGPT; a regra está em
[Programar com agentes](../docs/plano-reorg/03-agentes.md).

| Projeto | Campo | Papel | O que tem de avançado |
|---|---|---|---|
| [NotaCerta](13-notacerta/README.md) | fiscal | primeiro da lista | saber quando não confiar no modelo |
| [PatchLab](14-patchlab/README.md) | ferramenta para devs | segundo, opcional | rodar código não confiável e avaliar o agente |
| [DiárioVivo](15-diariovivo/README.md) | jurídico e público | alternativa | busca com vigência no tempo |
| [RotaViva](16-rotaviva/README.md) | logística | alternativa | eventos fora de ordem e otimização |

**Para trocar o escolhido:** ele aparece em vagas que você quer, tem no máximo 2 tecnologias novas,
reaproveita TypeScript e Python e permite uma demo em cerca de 40 h.

## Opcionais e pausados

| Projeto | Situação |
|---|---|
| [Order Workbench](01-order-workbench-cli/README.md) | concluído |
| [Marketplace Database Lab](04-postgres-marketplace-lab/README.md) | opcional no Bloco 1 |
| [Integrações com NestJS](07-nest-integration/README.md) | opcional; ideias nos miniprojetos 2 a 4 |
| [Pedidos orientados a eventos](08-event-driven-orders/README.md) | opcional; base do miniprojeto 7 |
| [Production Capstone](10-production-capstone/README.md) | opcional; o essencial está nos Blocos 2 e 4 |
| [SaaS de Agendamentos](06-booking-saas/README.md) | pausado |
| [Logística em Tempo Real](09-realtime-logistics/README.md) | pausado; substituído pelo RotaViva |
| [App de treino](12-app-treino/README.md) | pausado; MCP já está na plate.ia |

## Arquivo Java

[LedgerFlow](02-ledgerflow/README.md), [Gestão de estoque](03-java-management-cli/README.md) e
[API Comercial](05-commercial-api/README.md) continuam no repositório, fora da trilha.

## Rubrica por projeto

Pontue cada eixo de 0 a 2 e registre um link para a evidência. A entrega
recomendada soma pelo menos 8/10, com 2 em comportamento e confiabilidade.

| Eixo | 0 | 1 | 2 |
|---|---|---|---|
| Comportamento | Sem fluxo demonstrável | Fluxo principal demonstrado | Todos os critérios do brief demonstrados, inclusive erros |
| Confiabilidade | Sem teste executável | Testes do caminho feliz | Testes reproduzem os casos críticos e passam com ambiente limpo |
| Segurança | Sem evidência | Controles descritos | Controle relevante validado por teste ou demonstração |
| Operação | Execução depende de ajustes manuais não descritos | Instruções parciais | Outra pessoa consegue executar e inspecionar a entrega |
| Decisões e comunicação | Sem justificativa | Decisão descrita | Estudante defende alternativa, consequência e limite com evidência |

## Portfólio e entrevistas

Um projeto fundo vale mais que muitos rasos. Mostre a plate.ia a partir da v1 e
atualize com os números de cada versão. Cada repositório tem README em inglês, diagrama, um comando
para rodar, testes, ADRs, limites conhecidos e uma demo curta. Use dados fictícios e escreva no
currículo o que você fez e o resultado medido, com o contexto da medição.

Para cada projeto, treine uma apresentação de cinco minutos: o problema, uma decisão com alternativa,
uma falha que você achou e o que mediria a seguir. Veja a
[preparação para entrevistas](../docs/curriculum/interview-preparation.md).
