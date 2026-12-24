# Projetos

O índice com grupos, horas e situação de cada um está em [projects/README.md](../../projects/README.md).

## Destino de cada projeto

| Projeto | Destino | Motivo |
|---|---|---|
| 24 plate.ia | **projeto final**, Blocos 1 a 4 | usuário real, parte difícil e IA com avaliação |
| 11 TicketAtlas | sistema de treino | exemplo das aulas e dos exercícios |
| 17 a 23, miniprojetos | uma novidade cada | aprender a peça isolada antes de integrar |
| 13 NotaCerta | opcional, depois da plate.ia | mesmo conjunto de assuntos em outro campo |
| 14 PatchLab | opcional, depois da plate.ia | execução isolada e avaliação do agente |
| 15 DiárioVivo, 16 RotaViva | alternativas | dependem das vagas que você quiser |
| 01 Order Workbench | concluído | preservado |
| 04 Marketplace | opcional no Bloco 1 | índices, `EXPLAIN` e concorrência |
| 07 Integrações NestJS | opcional | ideias nos miniprojetos 2 a 4 |
| 08 Pedidos por eventos | opcional | base do miniprojeto 7 |
| 10 Capstone | opcional, em AWS | deploy, SLO e restore ficam na plate.ia |
| 06 Agendamentos, 09 Logística, 12 App de treino | pausados | não cabem no tempo até a primeira vaga |
| 02, 03, 05 | arquivo Java | fora do caminho desde o ADR 0007 |

## Uma frase para cada fila

- **BullMQ:** tarefa com hora marcada dentro do Node, com Redis já presente.
- **RabbitMQ:** avisa que algo aconteceu a vários serviços, em duas linguagens.
- **Kafka:** vários consumidores releem o mesmo histórico. Neste volume o PostgreSQL bastaria; o uso
  é de aprendizado e ficou opcional.

## Tecnologias: o que entra e o que fica de fora

| Entra | Onde |
|---|---|
| LangChain e LangGraph | `f41-langchain`, `f35-react-langgraph` e projeto final |
| RBAC e segurança por linha | `f42-rbac-rls` |
| Guardrails e dados pessoais | `f35-guardrails`, `f41-dados-pessoais` |
| Evals no CI e em produção | fase `f49` |
| Observabilidade | `f35-langfuse-otel`, `f10-metricas-traces` |
| Vários provedores e modelo local | `f51-gateway-modelos` |
| Visão e PDF | `f08-imagem-pdf` |
| Tela de IA com streaming | `f43-chat-ia` |
| Bancos vetoriais e busca híbrida | `f35-embeddings-pgvector`, `f35-qdrant`, `f35-rag-hibrido`, `f35-reranking` |
| Servidor MCP de RAG | `f50-mcp-rag` |
| Memória, Mem0 e cache de IA | fase `f55` |
| Descoberta, escopo e resultado (FDE) | `f54-descoberta`, `f54-escopo`, `f54-planilha`, `f54-resultado` |

| Fica de fora | Motivo |
|---|---|
| Kubernetes | um serviço de contêiner da AWS basta para estes projetos |
| LlamaIndex, CrewAI, AutoGen | resolvem o mesmo que você já fez à mão e em LangChain; estude se a vaga pedir |
| Qdrant no produto | o pgvector atende este volume; o Qdrant fica no exercício `f35-qdrant`, para comparar |
| Next.js e Tailwind | não ensinam nada novo de IA; troque se a vaga pedir |
| Agente de voz e vários agentes | sem uso real nestes produtos |

## Regras

- Um miniprojeto aberto por vez. O próximo depende de a ideia do anterior entrar na plate.ia.
- A plate.ia é o único projeto grande até a primeira vaga.
- Outro projeto grande só depois da plate.ia, se ele aparece em vagas que você quer, tem no máximo 2 tecnologias
  novas, reaproveita TypeScript e Python, cobre a mesma tabela de fases e permite uma demo em cerca de 60 h.
