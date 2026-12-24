# Projetos do Forge

A trilha tem **um projeto principal**, miniprojetos que ensinam uma coisa nova por vez e, depois,
**um projeto grande** em outro campo ([ADR 0011](../docs/adr/0011-quatro-etapas-por-projetos.md)).
Tudo fica aberto; a ordem é uma recomendação.

```mermaid
flowchart LR
  M[Miniprojeto · uma novidade] -->|leve para| T[TicketAtlas]
  T -->|depois da Etapa 4| G[Um projeto grande]
```

## Principal

[TicketAtlas](11-ticketatlas/README.md): central de chamados com respostas baseadas em guias e um
agente que propõe ações. Atravessa as quatro etapas.

## Miniprojetos

Você escreve todo o código. O próximo só abre depois que o anterior entrar no TicketAtlas; no do
Kafka, basta o ADR.

| # | Projeto | Etapa | Única novidade | Horas |
|---|---|---|---|---|
| 1 | [Balcão Express](17-mini-express/README.md) | 1 | rota, middleware e erro | 5 |
| 2 | [Balcão Nest](18-mini-nest/README.md) | 1 | módulos e injeção de dependência | 5 |
| 3 | [Limitador Redis](19-mini-redis/README.md) | 2 | contador atômico com expiração | 4 |
| 4 | [Fila de resumos](20-mini-bullmq/README.md) | 2 | trabalho fora da requisição | 6 |
| 5 | [Avaliador Python](21-mini-avaliador/README.md) | 3 | Python com pytest | 4 |
| 6 | [Guias com RabbitMQ](22-mini-rabbitmq/README.md) | 3 | mensagem entre linguagens | 8 |
| 7 | [Histórico com Kafka](23-mini-kafka/README.md) | 4 | reler eventos | 6 |

Se faltar tempo, corte primeiro o Kafka e depois o RabbitMQ.

## Projetos grandes

Vêm depois da Etapa 4. Faça **um** de verdade, nunca dois ao mesmo tempo.

| Projeto | Campo | Papel | O que tem de avançado |
|---|---|---|---|
| [NotaCerta](13-notacerta/README.md) | fiscal | recomendado | saber quando não confiar no modelo |
| [PatchLab](14-patchlab/README.md) | ferramenta para devs | segundo, opcional | rodar código não confiável e avaliar o agente |
| [DiárioVivo](15-diariovivo/README.md) | jurídico e público | alternativa | busca com vigência no tempo |
| [RotaViva](16-rotaviva/README.md) | logística | alternativa | eventos fora de ordem e otimização |

**Para trocar o escolhido:** ele aparece em vagas que você quer, tem no máximo 2 tecnologias novas,
reaproveita TypeScript e Python e permite uma demo em cerca de 40 h.

## Opcionais e pausados

| Projeto | Situação |
|---|---|
| [Order Workbench](01-order-workbench-cli/README.md) | concluído |
| [Marketplace Database Lab](04-postgres-marketplace-lab/README.md) | opcional na unidade 1.6 |
| [Integrações com NestJS](07-nest-integration/README.md) | opcional; ideias nos miniprojetos 2 a 4 |
| [Pedidos orientados a eventos](08-event-driven-orders/README.md) | opcional; base do miniprojeto 7 |
| [Production Capstone](10-production-capstone/README.md) | opcional; o essencial está nas unidades 1.9 e 4.8 |
| [SaaS de Agendamentos](06-booking-saas/README.md) | pausado |
| [Logística em Tempo Real](09-realtime-logistics/README.md) | pausado; substituído pelo RotaViva |
| [App de treino](12-app-treino/README.md) | pausado; MCP já está no TicketAtlas |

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

Um projeto fundo vale mais que muitos rasos. Mostre o TicketAtlas a partir do fim da Etapa 2 e o
projeto grande quando ele tiver números. Cada repositório tem README em inglês, diagrama, um comando
para rodar, testes, ADRs, limites conhecidos e uma demo curta. Use dados fictícios e escreva no
currículo o que você fez e o resultado medido, com o contexto da medição.

Para cada projeto, treine uma apresentação de cinco minutos: o problema, uma decisão com alternativa,
uma falha que você achou e o que mediria a seguir. Veja a
[preparação para entrevistas](../docs/curriculum/interview-preparation.md).
