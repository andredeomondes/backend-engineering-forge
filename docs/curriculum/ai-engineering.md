# Engenharia de IA — do básico ao avançado

Ementa para virar engenheiro de IA **dentro do Forge**, sem abrir uma trilha
separada. Cada nível entra em um projeto que já existe (TicketAtlas ou
LedgerFlow), então a prática de IA reforça a de backend em vez de competir
com ela.

## Decisões

| Tema | Decisão | Por quê |
|---|---|---|
| Linguagem | **TS no produto** (API, regras, MCP server, React) e **Python no cérebro de IA** (agente, RAG, memória, evals). Chamar LLM a partir do TS para integração simples é permitido. Java/Spring AI é opcional | É o desenho mais comum em produto com IA e o que as vagas de AI Engineer e FDE pedem; o ecossistema de agentes e evals nasce em Python ([ADR 0007](../adr/0007-ai-engineer-ts-python.md)) |
| Cloud | AWS (ECS/Fargate, RDS, S3, CloudWatch, Bedrock), Terraform | Substitui GCP; mais presente nas vagas-alvo |
| Profundidade | IA **aplicada**: LLMs, RAG, agentes, MCP, evals, segurança, LLMOps. ML clássico e deep learning só em nível conceitual | Engenheiro de IA constrói sistemas em cima de modelos prontos. Treinar modelos é outra carreira (cientista/ML engineer) |
| Ordem | API crua primeiro, framework depois | Quem só conhece LangChain não sabe depurar quando ele falha. Bibliotecas finas e o SDK do provedor vêm antes de LangGraph e Spring AI |
| Medir sempre | **Evals** a partir do nível A1, não no fim | Sem teste de qualidade, "funcionou no meu exemplo" não prova nada |
| Dados | Sintéticos. Nenhum dado real de cliente ou financeiro em prompts de provedor externo | Regra de segurança do projeto (ver A6) |

Fora do núcleo: n8n e vibe coding são ferramentas de apoio, não conteúdo.
Fine-tuning é raro na prática e fica no último nível.

## Como encaixar na trilha

A ementa segue as estações da trilha AI Engineer, não o roteiro por dias:

| Nível | Onde entra | Fase do painel |
|---|---|---|
| A0–A1 + LLM por dentro | Checkpoint CLI (Fundamentos com propósito) | `f08` |
| A2 (RAG), A3 (evals e observabilidade), A6 (segurança) | Estação 2 · Cérebro de IA do TicketAtlas | `f35` |
| A4 (tools e MCP), A5 (agentes), A7 (produção e LLMOps) | Estações 2 e 3 | `f35`, `f36` |
| A8 | Horizonte 2, sem prazo | `lv6` |

### As 9 camadas do agente

Cada camada é estudada na estação em que o sistema precisa dela:

| Camada | Estação |
|---|---|
| 1. Canais (web, chat, webhooks) | 1 — chat em React com streaming |
| 2. API Gateway + guardrail de entrada | 1 (auth, rate limit) e 2 (prompt injection, PII) |
| 3. Runtime (estado e loop) | 2 — ReAct manual → LangGraph; 3 — agentes longos |
| 4. Memória curta e longa | 3 — Redis e Mem0 |
| 5. Roteador de skills | 3 |
| 6. Tools e MCP | 2 (tools) e 3 (MCP server) |
| 7. AI Gateway | 3 — fallback, cache semântico, roteamento, orçamento |
| 8. Guardrail de saída | 2 |
| 9. Observabilidade | 2 — Langfuse e OpenTelemetry |
| + Evals | desde A1; no CI a partir da Estação 2 |

## Níveis

No painel, `f08` cobre A0–A1; `f35` e `f36` cobrem A2–A7. O A8 fica no Horizonte 2.

Cada nível tem: conteúdo, entrega no projeto, evidência e gate. Gate segue a regra
do Forge: recomendado, nunca obrigatório.

### A0 — Fundamentos de LLMs (≈6 h)

- **Conteúdo:** o que é um LLM em termos práticos; tokens, janela de contexto,
  temperatura, custo por token, latência; ML e deep learning em uma página (o
  bastante para conversar); modelos proprietários vs. abertos; rodar um modelo
  local com Ollama; limites reais (alucinação, dado desatualizado, não
  determinismo).
- **Entrega:** nota comparando 2 modelos (um local, um via API) na mesma tarefa
  de resumo de chamado, com custo e latência medidos.
- **Gate:** explicar sem consulta por que o mesmo prompt dá respostas diferentes
  e o que custa mais: entrada ou saída.

### A1 — Integração de API e prompts (≈12 h)

- **Conteúdo:** chamar a API do provedor em TypeScript e em Java; mensagens e
  papéis; **saída estruturada** com JSON Schema e Zod; streaming; timeout, retry
  com backoff e tratamento de erro do provedor; prompt como código versionado;
  técnicas básicas de prompt (instrução, exemplos, formato de saída).
- **Entrega:** TicketAtlas gera resumo e prioridade sugerida de um chamado, com
  resposta validada contra o schema. Resposta inválida é rejeitada e tratada.
- **Evidência:** teste com provedor simulado (nenhum teste depende de rede) cobrindo
  resposta válida, JSON quebrado e timeout.
- **Gate:** a falha do provedor nunca derruba a abertura do chamado.

### A2 — Embeddings e RAG (≈20 h)

- **Conteúdo:** embeddings e similaridade; chunking; pgvector no PostgreSQL;
  busca híbrida (textual + vetorial); citar fontes; responder "não tenho
  evidência" quando faltar; reranking em nível conceitual; RAG avançado
  (reescrita de consulta, filtros por metadado, permissão por documento).
- **Entrega:** TicketAtlas responde perguntas sobre guias internos com fontes.
  LedgerFlow, no lado Java: Spring AI respondendo sobre extrato sintético, com as
  mesmas perguntas, para comparar as duas stacks.
- **Evidência:** pergunta com resposta nos guias, pergunta sem cobertura e uma
  com guia que o usuário não pode ver.
- **Gate:** trecho citado realmente contém o que a resposta afirma.

### A3 — Evals e observabilidade (≈12 h)

- **Conteúdo:** conjunto de casos de teste (dataset dourado); métricas
  (exatidão, fidelidade às fontes, recusa correta); LLM como juiz, com suas
  limitações; avaliação de regressão no CI; tracing de chamadas (prompt, modelo,
  tokens, latência, custo); logs sem dado sensível.
- **Entrega:** suíte de avaliação do RAG rodando no CI com limite mínimo de
  qualidade; painel simples de custo e latência por funcionalidade.
- **Gate:** mudar um prompt e mostrar, com números, se melhorou ou piorou.

### A4 — Tools, function calling e MCP (≈12 h)

- **Conteúdo:** function calling; desenho de tools (nome, schema, efeito
  colateral, idempotência); validar argumentos que o modelo gera; **MCP**
  (servidor e cliente); tool só de leitura vs. tool que altera estado.
- **Entrega:** servidor MCP do TicketAtlas expondo consulta de chamados (somente
  leitura) e uma tool de mudança de status com confirmação.
- **Gate:** argumentos inválidos gerados pelo modelo são recusados e a tool que
  escreve exige confirmação.

### A5 — Agentes (≈24 h)

- **Conteúdo:** loop do agente (ReAct, plan-and-execute); LangGraph.js e
  equivalente em Spring AI; memória de curto e longo prazo; **engenharia de
  contexto** (o que entra na janela, resumir, descartar); limite de passos e de
  orçamento; **human-in-the-loop**; quando multi-agente vale a complexidade (quase
  nunca no começo).
- **Entrega:** agente de triagem do TicketAtlas que classifica, busca guias e
  propõe resposta. No LedgerFlow, agente que **propõe** uma transferência e só
  executa com aprovação humana explícita.
- **Evidência:** trace completo de uma execução, mais teste de parada por limite
  de passos.
- **Gate:** o agente nunca executa ação que altera dinheiro sem aprovação, mesmo
  quando o texto do usuário pedir.

### A6 — Segurança e governança (≈12 h)

- **Conteúdo:** prompt injection (direta e indireta, via documento recuperado);
  vazamento de dados e PII; menor privilégio por tool; guardrails de entrada e
  saída; isolamento entre usuários no RAG; auditoria de cada ação do agente; LGPD
  em nível prático; custo como vetor de abuso.
- **Entrega:** exercício de red team contra o agente: 10 ataques documentados, os
  que passaram e a correção de cada um.
- **Gate:** um documento malicioso no RAG não consegue acionar uma tool.

### A7 — Produção e LLMOps (≈20 h)

- **Conteúdo:** model routing (modelo barato para tarefa simples, forte para a
  difícil); cache de resposta e cache semântico; jobs assíncronos e filas para
  chamadas lentas; rate limit e cota por usuário; fallback entre provedores;
  versionamento de prompt e de modelo; deploy e custo (FinOps).
- **Entrega:** chamadas de IA do LedgerFlow saem por fila com idempotência (mesmo
  princípio da Plataforma de Pedidos), com fallback e teto de custo.
- **Gate:** queda do provedor degrada a funcionalidade, não o sistema; relatório
  de custo por 1.000 requisições.

### A8 — Avançado e especialização (≈30 h, ciclo avançado)

- **Conteúdo:** preparação de dados e dataset; fine-tuning via API e LoRA/PEFT
  (laboratório em **Python**); avaliar se fine-tuning compensa frente a RAG e
  prompt; destilação e modelos locais; arquitetura enterprise de IA (várias
  equipes, governança, plataforma interna); multi-agente quando justificado.
- **Entrega:** laboratório que compara RAG, prompt e fine-tuning na mesma tarefa
  com custo e qualidade medidos.
- **Gate:** defender, com números, quando **não** fazer fine-tuning.

## Mapa para a lista de "Engenheiro de IA de verdade"

| Tema | Onde entra |
|---|---|
| Arquitetura de IA | A7, A8 |
| Agentic workflows | A5 |
| Harness engineering | A3 (suíte de avaliação) e A5 (loop e limites) |
| Engenharia de contexto | A5 |
| Human-in-the-loop | A5 |
| RAG avançado | A2 |
| Fine-tuning | A8 |
| Model routing | A7 |
| Evals e LLMOps | A3, A7 |
| MCP | A4 |
| Agent memory e skills | A5 |
| Segurança | A6 |
| Escalabilidade | A7 e fases de backend do Forge |

## Referência externa

O curso UNIPDS "Engenharia de Software com IA Aplicada" cobre tema parecido
(fundamentos, integração de APIs, MCP, agentes, arquitetura com IA, fine-tuning,
segurança e carreira, em JS/TS com partes em Python). Use como material de apoio
por nível. Esta ementa mantém o foco em produto e projeto do Forge. O mapeamento
foi feito por um resumo parcial do repositório, então confira os módulos antes de
adotar um deles.
