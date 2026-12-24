# Matriz de assuntos do Ganeko Roadmap

Fonte: [ganeko-roadmap.yudiganeko.workers.dev](https://ganeko-roadmap.yudiganeko.workers.dev/), lido em 24/12/2026, com todos os detalhes abertos.
São **39 assuntos de IA** com 6 projetos, e **236 de Java Backend** em 24 semanas.

As explicações e a lista "saber fazer" foram escritas para este arquivo. Tecnologias e links são os do site.

**Como ler "na trilha":** **tem** é aula própria no caminho; **parte** é só citação, ângulo diferente ou aula opcional; **falta** é
sem aula. A comparação usou os títulos dos itens e uma busca por palavras nas aulas, e não a releitura de cada uma.

## Resumo

| | Tem | Parte | Falta |
|---|---|---|---|
| IA aplicada | 36 | 3 | 0 |

**O que ficou só em parte, por escolha**

| Assunto | Situação | O que fazer |
|---|---|---|
| Fine-tuning | parte | deixar opcional |
| RAG multimodal | parte | aulas opcionais, depois da v5 |
| Multi-agente | parte | deixar opcional; saber explicar quando não usar |

# Parte 1 · IA aplicada

## Visão geral

| Módulo | Assuntos | Projeto do site | Na plate.ia |
|---|---|---|---|
| 1 · Fundamentos | Tokens, Janela de contexto, Temperatura e top-p, Alucinação, Prompting, Structured output, Fine-tuning, Embeddings | sem projeto | - |
| 2 · RAG | Chunking, Busca vetorial, Vector database, Busca híbrida (BM25), Reranking, Citações, RAG multimodal | RAG de uma base de conhecimento | plate.ia v2, com as regras do evento |
| 3 · Agentes | Tool use, MCP, Agentes, Workflows, Multi-agente, Human-in-the-loop | Servidor MCP para o seu RAG | plate.ia v2: `f50-mcp-rag` e proposta com botão |
| 4 · Evals | Golden set, Métricas de retrieval, LLM-as-judge, Rubricas, Evals no CI | Evals do seu RAG | plate.ia v2: quatro camadas |
| 5 · Custo e latência | Escolha de modelo, Prompt caching, Streaming, Batch, Context engineering | Cortar custo e latência | plate.ia v3, com o acerto do cache no painel |
| 6 · Segurança | Prompt injection, Guardrails, Permissões de tools, PII | Atacar o próprio agente | plate.ia: `seguranca/redteam/` |
| 7 · Produção | Observabilidade, Rate limits, Retries e fallbacks, Filas e picos | Colocar o RAG em produção | plate.ia v3, com modelo reserva |

## 1 · Fundamentos

### Tokens

Token é o pedaço de texto que o modelo lê e escreve. É a unidade do preço, do limite por minuto e do tamanho máximo. A mesma frase costuma render mais tokens em português do que em inglês.

- **Saber fazer:** contar os tokens de um pedido antes de enviar; estimar o custo de mil perguntas; explicar por que a saída pesa na conta.
- **Tecnologias:** tiktoken, Anthropic token counting.
- **Material:** [Andrej Karpathy — Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI) (vídeo); [Claude Docs — Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting) (documentação); [tiktoken (OpenAI)](https://github.com/openai/tiktoken) (documentação).
- **Na trilha:** tem. `f08-llm-custo-latencia`, `f40-tokenizacao-embeddings`.

### Janela de contexto

É o espaço de trabalho de uma chamada: instruções, conversa, trechos buscados e a própria resposta dividem o mesmo limite. Encher tudo não ajuda, porque informação importante no meio de um texto longo tende a ser ignorada.

- **Saber fazer:** decidir o que entra e o que sai; reservar espaço para a resposta; testar se o modelo acha um fato no começo, no meio e no fim.
- **Tecnologias:** Claude, GPT, Gemini.
- **Material:** [Claude Docs — Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) (documentação); [Andrej Karpathy — Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g) (vídeo).
- **Na trilha:** tem. `f41-harness-contexto`, com o teste da janela.

### Temperatura e top-p

O modelo escolhe cada token por sorteio, com chances diferentes. A temperatura deixa o sorteio mais ou menos ousado, e o top-p corta as opções improváveis. Alguns modelos novos não aceitam mexer nisso; confira na documentação.

- **Saber fazer:** usar valor baixo para extrair dado e mais alto para criar; saber que temperatura zero ainda pode variar.
- **Tecnologias:** Claude API, OpenAI API.
- **Material:** [Claude API — Messages](https://platform.claude.com/docs/en/api/messages) (documentação); [3Blue1Brown — Transformers, the tech behind LLMs](https://www.youtube.com/watch?v=wjZofJX0v4M) (vídeo).
- **Na trilha:** tem. `f08-tecnicas-prompt`.

### Alucinação

O modelo produz o que parece certo, e não o que foi conferido. Quando falta informação, ele preenche o buraco com segurança na voz.

- **Saber fazer:** entregar a fonte junto; aceitar "não sei" como resposta válida; exigir o trecho que sustenta a afirmação.
- **Material:** [OpenAI — Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/) (artigo); [Claude Docs — Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) (documentação).
- **Na trilha:** tem. `f08-alucinacao`, `f35-citacao-abstencao`.

### Prompting

O pedido funciona como uma especificação: quem responde, com qual contexto, seguindo quais exemplos e em que formato. Mudança de prompt é mudança de código e merece teste.

- **Saber fazer:** escrever papel, contexto, exemplos e formato; comparar duas versões com os mesmos casos.
- **Tecnologias:** Claude API.
- **Material:** [Claude Docs — Prompt engineering](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) (documentação); [Anthropic Courses (GitHub)](https://github.com/anthropics/courses) (curso).
- **Na trilha:** tem. `f08-tecnicas-prompt`, `f08-prompt-versionado`.

### Structured output

Faz a resposta seguir um esquema, para o seu código ler sem adivinhar. O formato fica garantido; o conteúdo, não: um preço pode vir no campo certo e errado.

- **Saber fazer:** definir o esquema em Zod ou Pydantic; validar regra de negócio depois; tratar recusa e resposta cortada.
- **Tecnologias:** JSON Schema, Zod, Pydantic.
- **Material:** [Claude Docs — Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) (documentação); [JSON Schema](https://json-schema.org/) (documentação).
- **Na trilha:** tem. `f08-saida-estruturada`, `f34-pydantic`.

### Fine-tuning

Treinar por cima muda o jeito de responder, como tom e formato. Para fato que muda, use busca. O caminho comum é prompt, depois RAG e, por último, treino.

- **Saber fazer:** dizer quando não vale a pena; explicar LoRA em uma frase; montar um conjunto de treino e outro de teste.
- **Tecnologias:** OpenAI fine-tuning, LoRA, Hugging Face.
- **Material:** [OpenAI — Model optimization (fine-tuning)](https://developers.openai.com/api/docs/guides/model-optimization) (documentação); [Hugging Face — PEFT (LoRA)](https://huggingface.co/docs/peft/index) (documentação); [Chip Huyen — AI Engineering (livro)](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) (livro).
- **Na trilha:** parte. `f41-fine-tuning`.

### Embeddings

Transforma um texto em uma lista de números, de modo que sentidos próximos fiquem perto. Assim, "encerrar plano" aparece para quem procurou "cancelar assinatura".

- **Saber fazer:** gerar vetores e medir semelhança; usar o mesmo modelo para guardar e buscar; reindexar tudo ao trocar de modelo.
- **Tecnologias:** OpenAI embeddings, Voyage, Workers AI.
- **Material:** [Claude Docs — Embeddings](https://platform.claude.com/docs/en/build-with-claude/embeddings) (documentação); [OpenAI — Embeddings](https://developers.openai.com/api/docs/guides/embeddings) (documentação); [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) (documentação).
- **Na trilha:** tem. `f35-embeddings-pgvector`, `f40-tokenizacao-embeddings`.

## 2 · RAG

### Chunking

É cortar o documento em trechos antes de indexar. Trecho curto perde o contexto; trecho longo mistura assuntos. Costuma mexer mais na nota do que trocar de modelo.

- **Saber fazer:** cortar por título ou cláusula; guardar a origem de cada trecho; comparar dois cortes com a mesma lista de perguntas.
- **Tecnologias:** LangChain splitters, LlamaIndex.
- **Material:** [Pinecone — Chunking strategies](https://www.pinecone.io/learn/chunking-strategies/) (artigo); [Anthropic — Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval) (artigo).
- **Na trilha:** tem. `f35-chunking`, `f35-ingestao-docs`.

### Busca vetorial

A pergunta vira vetor, e o banco devolve os trechos mais próximos. O índice HNSW acelera aceitando perder um ou outro vizinho.

- **Saber fazer:** buscar os k mais próximos por cosseno; filtrar por evento ou empresa; comparar busca exata e aproximada.
- **Tecnologias:** pgvector, Cloudflare Vectorize.
- **Material:** [Pinecone Learn](https://www.pinecone.io/learn/) (artigo); [Cloudflare Vectorize](https://developers.cloudflare.com/vectorize/) (documentação).
- **Na trilha:** tem. `f35-embeddings-pgvector`, `f35-qdrant`.

### Vector database

Guarda os vetores com os dados que servem de filtro, como documento, data e dono. Para a maioria dos projetos, o PostgreSQL com pgvector resolve.

- **Saber fazer:** escolher entre pgvector e banco dedicado com um motivo medido; filtrar pelo dono dentro da busca.
- **Tecnologias:** Pinecone, Qdrant, pgvector.
- **Material:** [Qdrant Docs](https://qdrant.tech/documentation/) (documentação); [pgvector](https://github.com/pgvector/pgvector) (documentação).
- **Na trilha:** tem. `f35-embeddings-pgvector`, `f35-qdrant`.

### Busca híbrida (BM25)

Vetor entende sentido e tropeça em código, sigla e nome próprio. Busca por palavra faz o contrário. Juntar as duas listas cobre os dois casos.

- **Saber fazer:** rodar as duas buscas; fundir por posição (RRF); mostrar com número quando a híbrida ganhou.
- **Tecnologias:** Postgres FTS, Elasticsearch.
- **Material:** [Elastic — What is hybrid search](https://www.elastic.co/what-is/hybrid-search) (artigo); [PostgreSQL — Full Text Search](https://www.postgresql.org/docs/current/textsearch.html) (documentação).
- **Na trilha:** tem. `f35-rag-hibrido`.

### Reranking

A primeira busca é rápida e traz candidatos demais. Um segundo modelo lê a pergunta ao lado de cada trecho e escolhe os poucos que vão ao contexto.

- **Saber fazer:** trazer 50 e ficar com 5; medir o ganho contra o tempo a mais.
- **Tecnologias:** Cohere Rerank, Voyage rerank.
- **Material:** [Cohere — Rerank](https://docs.cohere.com/docs/rerank-overview) (documentação); [Voyage AI — Rerankers](https://docs.voyageai.com/docs/reranker) (documentação).
- **Na trilha:** tem. `f35-reranking`.

### Citações

A resposta aponta de onde veio: página, cláusula ou minuto. Quem lê confere, e a falta de fonte denuncia invenção.

- **Saber fazer:** devolver fonte e trecho; conferir no código se a citação existe entre os trechos buscados.
- **Tecnologias:** Claude Citations.
- **Material:** [Claude Docs — Citations](https://platform.claude.com/docs/en/build-with-claude/citations) (documentação).
- **Na trilha:** tem. `f35-citacao-abstencao`.

### RAG multimodal

Leva áudio, vídeo e imagem para a mesma busca: transcrever a fala, descrever a imagem ou usar vetores que entendem os dois.

- **Saber fazer:** transcrever um áudio com o minuto de cada trecho; buscar e abrir no ponto certo.
- **Tecnologias:** Whisper, CLIP.
- **Material:** [OpenAI Whisper](https://github.com/openai/whisper) (documentação); [OpenAI — CLIP](https://openai.com/index/clip/) (artigo); [Claude Docs — Vision](https://platform.claude.com/docs/en/build-with-claude/vision) (documentação).
- **Na trilha:** parte. `f47-audio-video` e `f08-imagem-pdf`, opcionais.

### Projeto · RAG de uma base de conhecimento

Pegue um conteúdo que você conhece, indexe, busque e responda sempre com a fonte.

- **Na trilha:** plate.ia v2, com as regras do evento.

## 3 · Agentes

### Tool use

O modelo só **pede**: diz qual ferramenta quer e com quais argumentos. O seu código confere, executa e devolve o resultado, e o ciclo recomeça.

- **Saber fazer:** descrever a ferramenta com esquema; validar argumentos; limitar o número de voltas; devolver erro que o modelo entenda.
- **Tecnologias:** Claude tool use, function calling.
- **Material:** [Claude Docs — Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) (documentação).
- **Na trilha:** tem. `f41-tool-use`.

### MCP

É um padrão para ligar ferramentas e dados a aplicativos de IA. Você escreve um servidor, e clientes compatíveis conseguem usá-lo.

- **Saber fazer:** criar um servidor com uma consulta; ligar no Claude Code; separar leitura de escrita; exigir permissão.
- **Tecnologias:** MCP SDK, Claude Desktop, Claude Code.
- **Material:** [Model Context Protocol — Docs](https://modelcontextprotocol.io/) (documentação); [MCP — Specification](https://modelcontextprotocol.io/specification/latest) (documentação); [second-brain-mcp — exemplo de servidor MCP](https://github.com/YudiG12/second-brain-mcp) (exemplo).
- **Na trilha:** tem. `f41-mcp-servidor-cliente`, `f50-mcp-rag`.

### Agentes

O modelo escolhe o próximo passo em ciclo até terminar. Serve quando o caminho não é conhecido antes. Em troca, custa mais, demora mais e varia mais.

- **Saber fazer:** explicar quando **não** usar; pôr limite de passos, tempo e custo; avaliar o caminho, e não só o final.
- **Tecnologias:** Claude Agent SDK, OpenAI Agents SDK.
- **Material:** [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents) (artigo); [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) (documentação); [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/) (documentação).
- **Na trilha:** tem. `f41-harness-contexto`, `f41-avaliar-caminho`, `f35-react-langgraph`.

### Workflows

São passos fixos, com IA só onde ela ajuda. Mais fácil de testar do que um agente. Guardar o estado permite retomar do passo que falhou.

- **Saber fazer:** desenhar o fluxo antes do código; retomar sem repetir efeito; escolher entre fluxo e agente.
- **Tecnologias:** LangGraph, Cloudflare Workflows, Temporal.
- **Material:** [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents) (artigo); [LangGraph](https://langchain-ai.github.io/langgraph/) (documentação); [Cloudflare Workflows](https://developers.cloudflare.com/workflows/) (documentação); [Temporal Docs](https://docs.temporal.io/) (documentação).
- **Na trilha:** tem. `f35-react-langgraph`, `f46-bullmq-operacao`.

### Multi-agente

Um agente divide o trabalho entre outros, que rodam em paralelo. Gasta bem mais e só compensa se as partes forem mesmo independentes.

- **Saber fazer:** dizer por que um agente só resolve a maioria; medir custo e nota antes de dividir.
- **Tecnologias:** LangGraph, CrewAI.
- **Material:** [Anthropic — How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system) (artigo); [CrewAI Docs](https://docs.crewai.com/) (documentação).
- **Na trilha:** parte. `f50-agentes-paralelos` fala de agentes de código.

### Human-in-the-loop

Pagar, apagar e enviar param antes de acontecer. A pessoa vê o que será feito e confirma.

- **Saber fazer:** pausar e retomar; confirmar exatamente o que a tela mostrou; fazer a proposta vencer.
- **Tecnologias:** LangGraph interrupts.
- **Material:** [LangGraph — Human-in-the-loop](https://langchain-ai.github.io/langgraph/concepts/human_in_the_loop/) (documentação).
- **Na trilha:** tem. `f41-prompt-injection`, `f41-langchain`, proposta com botão da plate.ia.

### Projeto · Servidor MCP para o seu RAG

Ofereça a busca como ferramenta MCP no Claude. Depois, some uma ferramenta que age e só roda com aprovação.

- **Na trilha:** plate.ia v2: `f50-mcp-rag` e proposta com botão.

## 4 · Evals

### Golden set

É uma prova fixa: perguntas que usuários fizeram, cada uma com o gabarito. Todo erro encontrado entra nela.

- **Saber fazer:** escrever 30 casos, inclusive os que não têm resposta; separar um grupo que você não olha.
- **Tecnologias:** Promptfoo, Braintrust.
- **Material:** [Hamel Husain — Your AI product needs evals](https://hamel.dev/blog/posts/evals/) (artigo); [Claude Docs — Define success and build evals](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) (documentação).
- **Na trilha:** tem. `f41-evals-primeiros-projetos`, `f41-datasets-juiz`.

### Métricas de retrieval

Medem a busca sem olhar o texto final: o trecho certo veio? Em que posição? Recall, precisão, MRR e nDCG respondem isso.

- **Saber fazer:** calcular recall@k e MRR à mão; achar se o erro é da busca ou da resposta.
- **Tecnologias:** Ragas.
- **Material:** [Pinecone — Evaluation measures in IR](https://www.pinecone.io/learn/offline-evaluation/) (artigo); [Ragas](https://docs.ragas.io/en/stable/) (documentação).
- **Na trilha:** tem. `f49-metricas-busca`.

### LLM-as-judge

Um modelo dá nota às respostas de outro. Escala bem, mas também erra, então a nota dele precisa ser comparada com a de pessoas.

- **Saber fazer:** calibrar o juiz com casos corrigidos por você; medir a concordância; não usar juiz onde o código basta.
- **Tecnologias:** Promptfoo, Ragas, DeepEval.
- **Material:** [Hamel Husain — Creating a LLM-as-a-Judge](https://hamel.dev/blog/posts/llm-judge/) (artigo); [Eugene Yan — Evaluating LLM evaluators](https://eugeneyan.com/writing/llm-evaluators) (artigo); [DeepEval](https://deepeval.com/docs/getting-started) (documentação).
- **Na trilha:** tem. `f41-datasets-juiz`, `f49-rubricas`.

### Rubricas

Trocam "ficou bom?" por perguntas de sim ou não: tem fonte? Atendeu ao pedido? Assim, duas pessoas chegam à mesma nota.

- **Saber fazer:** quebrar qualidade em 4 ou 5 perguntas; reescrever a que gera discordância.
- **Tecnologias:** Braintrust.
- **Material:** [Braintrust Docs](https://docs.braintrust.dev/) (documentação); [Hamel Husain — Creating a LLM-as-a-Judge](https://hamel.dev/blog/posts/llm-judge/) (artigo).
- **Na trilha:** tem. `f49-rubricas`.

### Evals no CI

As avaliações rodam em toda mudança de prompt, modelo ou busca, e a mudança é barrada se a nota cair.

- **Saber fazer:** definir a nota mínima; plantar uma piora e ver o PR reprovar; controlar o custo por execução.
- **Tecnologias:** Promptfoo, GitHub Actions.
- **Material:** [Promptfoo](https://www.promptfoo.dev/docs/intro/) (documentação); [Promptfoo — GitHub Action](https://www.promptfoo.dev/docs/integrations/github-action/) (documentação).
- **Na trilha:** tem. `f35-evals-ci`, `f49-camadas`.

### Projeto · Evals do seu RAG

De 30 a 50 perguntas reais, recall da busca, juiz para as respostas e tudo no CI.

- **Na trilha:** plate.ia v2: quatro camadas.

## 5 · Custo e latência

### Escolha de modelo

Nem toda etapa precisa do modelo mais forte. Classificar e extrair funcionam em modelos menores. Quem decide é a avaliação.

- **Saber fazer:** testar dois modelos com os mesmos casos; montar tabela de nota, custo e tempo.
- **Tecnologias:** Claude Haiku/Sonnet/Opus, OpenRouter.
- **Material:** [Claude Docs — Choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) (documentação); [OpenRouter Docs](https://openrouter.ai/docs) (documentação).
- **Na trilha:** tem. `f08-llm-custo-latencia`, `f51-gateway-modelos`.

### Prompt caching

O começo repetido do pedido é guardado pelo provedor e sai mais barato e mais rápido. Só funciona se esse começo for idêntico.

- **Saber fazer:** pôr o fixo antes e o variável depois; conferir no uso quantos tokens vieram do cache.
- **Tecnologias:** Anthropic prompt caching.
- **Material:** [Claude Docs — Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (documentação).
- **Na trilha:** tem. `f55-cache-prompt`, `f08-llm-custo-latencia`.

### Streaming

O texto aparece enquanto é gerado. O tempo total é parecido, mas a espera sentida cai muito.

- **Saber fazer:** enviar por SSE; cancelar no servidor quando a pessoa sai; tratar erro no meio.
- **Tecnologias:** SSE, Vercel AI SDK.
- **Material:** [Claude Docs — Streaming](https://platform.claude.com/docs/en/build-with-claude/streaming) (documentação); [Vercel AI SDK](https://ai-sdk.dev/docs/introduction) (documentação).
- **Na trilha:** tem. `f08-streaming`, `f43-chat-ia`.

### Batch

Junta muitos pedidos sem pressa em um lote mais barato, entregue depois. Bom para indexar e avaliar.

- **Saber fazer:** separar o que pode esperar; casar cada resposta com o pedido; tratar item que falhou.
- **Tecnologias:** Message Batches API.
- **Material:** [Claude Docs — Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) (documentação).
- **Na trilha:** tem. `f49-lote`, `f51-custo-latencia`.

### Context engineering

É escolher o que entra em cada passo: instrução, resumo da conversa, memória e resultado de ferramenta. Agente longo depende disso.

- **Saber fazer:** resumir histórico sem perder decisão; cortar resultado grande; buscar só quando precisar.
- **Tecnologias:** compaction, memory.
- **Material:** [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) (artigo).
- **Na trilha:** tem. `f41-harness-contexto`, `f55-memoria`.

### Projeto · Cortar custo e latência

Meça o custo por pergunta e o p95, use modelo menor onde der, ligue cache e streaming e compare com as mesmas avaliações.

- **Na trilha:** plate.ia v3, com o acerto do cache no painel.

## 6 · Segurança

### Prompt injection

Texto lido pelo modelo pode trazer uma ordem escondida. Não há filtro perfeito, então a defesa é o modelo não ter poder para causar dano.

- **Saber fazer:** atacar o próprio sistema; tirar permissões; fazer o código decidir se o ataque venceu.
- **Tecnologias:** Lakera, garak.
- **Material:** [Simon Willison — Prompt injection (série)](https://simonwillison.net/series/prompt-injection/) (artigo); [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) (documentação); [garak (NVIDIA)](https://github.com/NVIDIA/garak) (documentação).
- **Na trilha:** tem. `f41-prompt-injection`, `f49-red-team`.

### Guardrails

São conferências antes e depois do modelo: assunto, formato, política e dado sensível.

- **Saber fazer:** usar regra em código primeiro; medir quanto pedido bom é barrado por engano.
- **Tecnologias:** Guardrails AI, NeMo Guardrails, Llama Guard.
- **Material:** [Guardrails AI](https://github.com/guardrails-ai/guardrails) (documentação); [NeMo Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) (documentação); [Llama Guard 3](https://huggingface.co/meta-llama/Llama-Guard-3-8B) (documentação).
- **Na trilha:** tem. `f35-guardrails`.

### Permissões de tools

Cada ferramenta usa o acesso de quem está falando, com o mínimo necessário. Ação perigosa pede confirmação.

- **Saber fazer:** passar a identidade da pessoa até a API; separar escopo de leitura e escrita; testar com outra empresa.
- **Tecnologias:** OAuth, MCP auth.
- **Material:** [MCP — Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization) (documentação); [OAuth 2.0](https://oauth.net/2/) (documentação).
- **Na trilha:** tem. `f41-prompt-injection`, `f42-rbac-rls`, `f55-seguranca-cliente`.

### PII

Nome, CPF e e-mail escapam para prompts, logs e índices. Troque por marcadores antes de enviar e de gravar.

- **Saber fazer:** achar e mascarar; devolver o valor real só para quem pode; apagar a pedido.
- **Tecnologias:** Microsoft Presidio.
- **Material:** [Microsoft Presidio](https://microsoft.github.io/presidio/) (documentação).
- **Na trilha:** tem. `f41-dados-pessoais`.

### Projeto · Atacar o próprio agente

Esconda uma ordem em um documento, tente vazar dado ou abusar de uma ferramenta e corrija.

- **Na trilha:** plate.ia: `seguranca/redteam/`.

## 7 · Produção

### Observabilidade

Registra cada etapa de uma resposta: busca, prompt, ferramenta, tokens e tempo. Sem isso, não dá para saber qual parte falhou.

- **Saber fazer:** seguir um pedido de ponta a ponta; transformar um erro real em caso de avaliação.
- **Tecnologias:** Langfuse, LangSmith, OpenTelemetry.
- **Material:** [Langfuse Docs](https://langfuse.com/docs) (documentação); [LangSmith — Observability](https://docs.langchain.com/langsmith/observability) (documentação); [OpenTelemetry — GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) (documentação).
- **Na trilha:** tem. `f35-langfuse-otel`, `f10-metricas-traces`.

### Rate limits

O provedor limita pedidos e tokens por minuto. Você precisa dividir esse limite entre os usuários e tratar o erro 429.

- **Saber fazer:** limitar por pessoa; respeitar o tempo de espera informado; avisar na tela.
- **Tecnologias:** Cloudflare AI Gateway.
- **Material:** [Claude API — Rate limits](https://platform.claude.com/docs/en/api/rate-limits) (documentação); [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/) (documentação).
- **Na trilha:** tem. `f07-rate-limit`, `f08-falha-provedor`.

### Retries e fallbacks

Erro passageiro pede nova tentativa, com espera crescente. Queda longa pede outro modelo ou uma resposta sem IA.

- **Saber fazer:** repetir só o que é seguro; trocar de modelo e medir se a nota aguenta.
- **Tecnologias:** AI Gateway, OpenRouter.
- **Material:** [Claude API — Errors](https://platform.claude.com/docs/en/api/errors) (documentação); [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/) (documentação).
- **Na trilha:** tem. `f08-falha-provedor`, `f51-gateway-modelos`.

### Filas e picos

Trabalho pesado sai do pedido e vai para uma fila, que anda no ritmo permitido pelo provedor.

- **Saber fazer:** indexar em segundo plano; mostrar o andamento; não repetir efeito quando a mensagem volta.
- **Tecnologias:** Cloudflare Queues, SQS.
- **Material:** [Cloudflare Queues](https://developers.cloudflare.com/queues/) (documentação).
- **Na trilha:** tem. `f46-bullmq-operacao`, `f07-rabbitmq-filas`.

### Projeto · Colocar o RAG em produção

Publique com rastreamento, limite por pessoa, modelo reserva e fila de indexação.

- **Na trilha:** plate.ia v3, com modelo reserva.

# Parte 2 · Java Backend

O site numera os assuntos por semana, de 1 a 24, e esta parte segue essa ordem. Os números da coluna "Material" estão na
[lista no fim](#materiais-da-parte-2).

**Pausado quer dizer só título:** as fases `f14`, `f17`, `f20`, `f22`, `f38` e `f39` têm os itens listados, mas nenhuma aula escrita.

**Para você:** não siga a parte de Java (semanas 14, 16 e 17). O resto vale em qualquer linguagem.

| Semana | Tema | Área | Assuntos | Na sua trilha |
|---|---|---|---|---|
| 1 | Como computadores executam programas | Fundamentos | 9 | pausado: `f37`, `f38` |
| 2 | Sistema operacional, processos e memória | Fundamentos | 9 | pausado: `f38` |
| 3 | Big O e estruturas de dados fundamentais | LeetCode | 9 | DSA (40 problemas); teoria em `f39`, pausado |
| 4 | Hash Tables, Trees, Heaps e Graphs | LeetCode | 9 | DSA (40 problemas); teoria em `f39`, pausado |
| 5 | Algoritmos fundamentais | LeetCode | 6 | DSA (40 problemas); teoria em `f39`, pausado |
| 6 | Arrays e Strings | LeetCode | 6 | DSA (40 problemas) |
| 7 | Estruturas e padrões de entrevista | LeetCode | 6 | DSA (40 problemas) |
| 8 | Trees, Graphs e problemas recursivos | LeetCode | 7 | DSA (40 problemas) |
| 9 | Redes e HTTP | Backend | 11 | ativo: `f00`, `f45` |
| 10 | Banco de Dados I — SQL, índices e performance | Backend | 11 | ativo: `f03`, `f26`; mais fundo em `f17`, pausado |
| 11 | Banco de Dados II — Transações e concorrência | Backend | 12 | ativo: `f48`, `f53-reserva-lugar`; teoria em `f17`, pausado |
| 12 | APIs, autenticação e segurança | Backend | 12 | ativo: `f26-auth-backend`, `f42` |
| 13 | Backend em produção | Backend | 11 | ativo: `f10`; estratégias de deploy em `f20`, pausado |
| 14 | JVM | Java Backend | 14 | fora da trilha: Java está no arquivo |
| 15 | Fundamentos de concorrência | Java Backend | 11 | fora da trilha: Java está no arquivo; a ideia de corrida aparece em `f48` |
| 16 | Concorrência em Java | Java Backend | 11 | fora da trilha: Java está no arquivo |
| 17 | Spring e JPA por baixo | Java Backend | 16 | fora da trilha: Java está no arquivo; o equivalente em Node está em `f44` |
| 18 | Mensageria e Event-Driven Architecture | Sistemas Distribuídos | 13 | ativo: `f07`; Kafka é opcional em `f48` |
| 19 | Falhas e confiabilidade | Sistemas Distribuídos | 9 | parte ativa: `f07`, `f08-falha-provedor`; o resto em `f14`, pausado |
| 20 | Consistência e transações distribuídas | Sistemas Distribuídos | 10 | parte ativa: `f07-outbox`; o resto em `f17`, pausado |
| 21 | Fundamentos de System Design | System Design | 11 | pausado: `f22`, `f11-system-design-junior` |
| 22 | Escala, dados e trade-offs | System Design | 11 | pausado: `f22`, `f17`, `f18` |
| 23 | Prática de System Design I | System Design | 4 | pausado: `f22` |
| 24 | Prática de System Design II | System Design | 8 | pausado: `f22` |

## Semana 1 · Como computadores executam programas

**Área:** Fundamentos. **Na trilha:** pausado: `f37`, `f38`.

| Assunto | Em uma linha | Material |
|---|---|---|
| CPU | Busca, decodifica e executa instruções; cache e desvios mudam a velocidade. | 1, 2 |
| RAM | Memória rápida e volátil onde ficam o código e os dados em uso. | 3 |
| Código fonte e código de máquina | O que você escreve e o que o processador entende. | 2, 4 |
| Compilação | Traduz o código para uma forma executável e acusa erros antes de rodar. | 2, 5 |
| Preprocessing, compiling, assembling e linking | As quatro etapas de um programa em C, do texto ao executável. | 5 |
| Endereços de memória | Cada byte tem um número; ponteiro é guardar esse número. | 3 |
| Stack | Área das chamadas de função: automática, rápida e limitada. | 3 |
| Heap | Área para dados de vida livre; flexível, mas pode vazar. | 3 |
| Call Stack | A pilha de chamadas abertas, que aparece no rastro do erro. | 3 |

## Semana 2 · Sistema operacional, processos e memória

**Área:** Fundamentos. **Na trilha:** pausado: `f38`.

| Assunto | Em uma linha | Material |
|---|---|---|
| Sistema operacional | Faz a ponte entre programas e hardware por chamadas de sistema. | 6, 7 |
| Processo | Programa em execução, com memória só dele. | 4, 8, 9 |
| Thread | Linha de execução que divide a memória do processo. | 10, 11 |
| Process vs Thread | Isolamento e custo de um lado; leveza e sincronização do outro. | 11, 12 |
| Context Switch | Trocar quem usa a CPU tem custo; trocar demais derruba a vazão. | 1, 9 |
| Virtual Memory | Cada processo vê endereços próprios, mapeados para a memória física. | 13 |
| Address Space | O mapa do processo: código, dados, heap e stack. | 8, 13 |
| Paging | Memória em páginas; se a página não está na RAM, ela é carregada. | 14 |
| I/O | Disco e rede são lentos perto da CPU; por isso existem buffers e assíncrono. | 6 |

## Semana 3 · Big O e estruturas de dados fundamentais

**Área:** LeetCode. **Na trilha:** DSA (40 problemas); teoria em `f39`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Time Complexity | Como o tempo cresce quando a entrada cresce. | 15, 16 |
| Space Complexity | Quanta memória extra a solução pede, contando a recursão. | 15, 16 |
| Big O | A forma de comparar soluções sem olhar constantes. | 15, 16 |
| Array | Acesso por índice imediato; inserir no meio desloca o resto. | 16 |
| Dynamic Array | Cresce sozinho; em média, inserir no fim é barato. | 16 |
| Linked List | Inserir é fácil com o nó na mão; achar a posição é lento. | 17, 16 |
| Stack | O último que entra sai primeiro. | 17, 16 |
| Queue | O primeiro que entra sai primeiro. | 17, 16 |
| Deque | Entra e sai pelas duas pontas. | 16 |

## Semana 4 · Hash Tables, Trees, Heaps e Graphs

**Área:** LeetCode. **Na trilha:** DSA (40 problemas); teoria em `f39`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Hash Table | Chave vira posição; a busca é imediata na média, e há colisões. | 17, 16 |
| HashMap | A tabela de chave e valor do Java; depende de `equals` e `hashCode`. | 16 |
| HashSet | Conjunto sem repetidos, com checagem rápida. | 16 |
| Tree | Nós com pai e filhos, sem ciclo. | 16 |
| Binary Tree | No máximo dois filhos por nó; três formas de percorrer. | 16 |
| Binary Search Tree | Menores à esquerda e maiores à direita; precisa de equilíbrio. | 17, 16 |
| Heap | O menor ou o maior sempre no topo. | 16 |
| Priority Queue | Sai primeiro quem tem mais prioridade; costuma usar heap. | 16 |
| Graph | Pontos ligados por arestas, em lista ou matriz. | 16 |

## Semana 5 · Algoritmos fundamentais

**Área:** LeetCode. **Na trilha:** DSA (40 problemas); teoria em `f39`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Linear Search | Olha um por um; serve para qualquer lista. | 15 |
| Binary Search | Corta ao meio a cada passo; exige ordem. | 15, 18 |
| Sorting | Compare tempo, memória e se mantém a ordem dos iguais. | 15 |
| Merge Sort | Divide, ordena e junta; previsível, com memória extra. | 15 |
| Recursion | A função chama a si mesma até o caso base. | 15 |
| Divide and Conquer | Quebra em partes independentes e junta os resultados. | 15, 18 |

## Semana 6 · Arrays e Strings

**Área:** LeetCode. **Na trilha:** DSA (40 problemas).

| Assunto | Em uma linha | Material |
|---|---|---|
| Arrays | Percorrer, trocar e alterar no próprio vetor. | 18, 19 |
| Strings | Frequência, palíndromo e anagrama; em Java, use `StringBuilder`. | 18, 19 |
| Hashing | Gasta memória para ganhar tempo, como no Two Sum. | 18, 19 |
| Two Pointers | Dois índices que andam juntos e evitam o laço duplo. | 18, 19 |
| Sliding Window | Janela que abre e fecha para achar o melhor trecho. | 18, 19 |
| Prefix Sum | Somas acumuladas que respondem qualquer intervalo na hora. | 18, 19 |

## Semana 7 · Estruturas e padrões de entrevista

**Área:** LeetCode. **Na trilha:** DSA (40 problemas).

| Assunto | Em uma linha | Material |
|---|---|---|
| Linked List | Inverter, achar ciclo e juntar listas; o nó sentinela simplifica. | 18, 19 |
| Stack | Parênteses, próximo maior e expressões. | 18, 19 |
| Queue | BFS e máximo de uma janela. | 18, 19 |
| Binary Search | Primeira posição, vetor girado e busca pela menor resposta que serve. | 18, 19 |
| Heap / Priority Queue | Os k maiores, juntar listas e mediana ao vivo. | 18, 19 |
| Intervals | Ordenar pelo início, juntar sobreposições e contar salas. | 18, 19 |

## Semana 8 · Trees, Graphs e problemas recursivos

**Área:** LeetCode. **Na trilha:** DSA (40 problemas).

| Assunto | Em uma linha | Material |
|---|---|---|
| Trees | Altura, diâmetro, validar BST e ancestral comum. | 18, 19 |
| DFS | Vai até o fim de um caminho antes de voltar. | 18, 19 |
| BFS | Anda por níveis; acha o menor caminho sem peso. | 18, 19 |
| Graphs | Ciclos, ordem de dependências e união de grupos. | 18, 19 |
| Backtracking | Tenta, desfaz e tenta outra escolha. | 18, 19 |
| Greedy | A melhor escolha agora; só vale quando dá para provar. | 18, 19 |
| Dynamic Programming básico | Guarda o resultado de subproblemas repetidos. | 18, 19 |

## Semana 9 · Redes e HTTP

**Área:** Backend. **Na trilha:** ativo: `f00`, `f45`.

| Assunto | Em uma linha | Material |
|---|---|---|
| IP | Endereça e encaminha pacotes, sem garantir chegada. | 20 |
| Portas | Dizem qual processo recebe o tráfego. | 20 |
| DNS | Troca nome por endereço, com cache por prazo. | 21, 20 |
| TCP | Conexão com entrega em ordem e reenvio. | 20 |
| UDP | Sem conexão e sem garantia, com menos custo. | 20 |
| Sockets | A ponta por onde o programa lê e escreve na rede. | 20 |
| TLS | Cifra a conversa e prova quem é o servidor. | 20 |
| HTTP | Pedido e resposta, com método, status e cabeçalhos. | 21, 20 |
| HTTPS | HTTP dentro do TLS. | 20 |
| REST | Recursos em URLs e métodos com significado. | 20 |
| Keep-Alive | Reaproveita a conexão e evita novo aperto de mão. | 20 |

## Semana 10 · Banco de Dados I — SQL, índices e performance

**Área:** Backend. **Na trilha:** ativo: `f03`, `f26`; mais fundo em `f17`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Modelo relacional | Tabelas ligadas por chaves, sem repetir dado. | 22, 23 |
| SQL | Descreve o resultado; o caminho até ele é problema do banco. | 22 |
| Joins | Junta tabelas; o banco escolhe entre três algoritmos. | 22, 23 |
| Primary Key | Identifica a linha, única e nunca nula. | 22 |
| Foreign Key | Impede apontar para algo que não existe. | 22 |
| Indexes | Leitura mais rápida, escrita mais lenta; a ordem das colunas conta. | 23, 22 |
| B+ Tree | A árvore por trás do índice, boa para intervalos. | 23 |
| Query Execution | Do texto da consulta até a leitura das páginas. | 23 |
| Query Planner | Escolhe o plano que parece mais barato pelas estatísticas. | 23 |
| EXPLAIN | Mostra o plano; com `ANALYZE`, executa e mede. | 23, 22 |
| Connection Pool | Conexões prontas e reaproveitadas, em número limitado. | 21 |

## Semana 11 · Banco de Dados II — Transações e concorrência

**Área:** Backend. **Na trilha:** ativo: `f48`, `f53-reserva-lugar`; teoria em `f17`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Transactions | Tudo acontece ou nada acontece. | 22, 20 |
| ACID | Atomicidade, consistência, isolamento e durabilidade. | 22, 20 |
| Isolation Levels | Quanto uma transação enxerga das outras. | 20 |
| Dirty Read | Ler o que ainda não foi confirmado. | 20 |
| Non-repeatable Read | Ler a mesma linha duas vezes e ver valores diferentes. | 20 |
| Phantom Read | Repetir a consulta e aparecerem linhas novas. | 20 |
| Locks | Travas de leitura e de escrita. | 22, 20 |
| Deadlocks | Uma espera a outra; trave sempre na mesma ordem. | 20 |
| Optimistic Locking | Confere a versão ao gravar e refaz se mudou. | 20 |
| Pessimistic Locking | Trava antes de mexer; bom quando há muita disputa. | 20 |
| MVCC | Cada um lê uma foto dos dados, sem travar quem escreve. | 20 |
| Replication | Cópias para leitura e queda; podem ficar atrasadas. | 20 |

## Semana 12 · APIs, autenticação e segurança

**Área:** Backend. **Na trilha:** ativo: `f26-auth-backend`, `f42`.

| Assunto | Em uma linha | Material |
|---|---|---|
| REST | Nomes no plural, verbo e status certos, paginação. | 20 |
| Stateless | Cada pedido traz o que precisa, e qualquer cópia atende. | 20 |
| Authentication | Quem é você? | 21 |
| Authorization | O que você pode fazer? | 21 |
| Sessions | Login guardado no servidor; fácil de cancelar. | 21 |
| Cookies | Enviados sozinhos pelo navegador; use `HttpOnly`, `Secure` e `SameSite`. | 21 |
| JWT | Token assinado, conferido sem banco e difícil de cancelar. | 20 |
| Password Hashing | Função lenta e própria para senha, como Argon2. | 21 |
| Salt | Valor aleatório por senha, contra tabelas prontas. | 21 |
| CORS | O navegador só libera outra origem se o servidor deixar. | 24 |
| Idempotência | Repetir dá o mesmo efeito; POST precisa de chave. | 20 |
| SQL Injection | Texto virando comando; use sempre parâmetros. | 21 |

## Semana 13 · Backend em produção

**Área:** Backend. **Na trilha:** ativo: `f10`; estratégias de deploy em `f20`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Logs | Eventos em JSON, com um id que segue o pedido. | 21, 20 |
| Metrics | Números ao longo do tempo para painel e alerta. | 20 |
| Tracing | O caminho do pedido, com o tempo de cada parte. | 20 |
| Observability | Responder perguntas que você não previu. | 20 |
| Health Checks | Está vivo? Está pronto para receber? | 21 |
| SLI / SLO | O que se mede e a meta; a folga é o orçamento de erro. | 20 |
| CI/CD | Testar toda mudança e publicar por um caminho automático. | 21 |
| Rolling Deployment | Troca aos poucos; duas versões convivem. | 20 |
| Blue/Green Deployment | Dois ambientes, e o tráfego muda de uma vez. | 20 |
| Canary Deployment | Uma parte pequena recebe primeiro. | 20 |
| Rollback | Voltar rápido, com banco compatível com as duas versões. | 20, 21 |

## Semana 14 · JVM

**Área:** Java Backend. **Na trilha:** fora da trilha: Java está no arquivo.

| Assunto | Em uma linha | Material |
|---|---|---|
| JDK vs JRE vs JVM | Executar, executar com bibliotecas e desenvolver. | 25 |
| Bytecode | O formato intermediário que roda em qualquer plataforma. | 26 |
| Class Loading | Classes carregadas quando precisam, perguntando primeiro ao pai. | 25 |
| JIT Compilation | Compila em tempo real o que mais roda. | 25, 27 |
| JVM Stack | Uma pilha por thread, com um quadro por método. | 27 |
| Heap | Onde vivem os objetos, dividido por idade. | 27 |
| Metaspace | Dados das classes, fora do heap. | 27 |
| Garbage Collection | Libera o que ninguém mais alcança. | 27 |
| GC Roots | De onde começa a busca pelo que está em uso. | 27 |
| Generational GC | A maioria morre jovem, então a área jovem é limpa mais vezes. | 27 |
| Stop-the-World | Tudo para enquanto o coletor trabalha. | 27 |
| Memory Leaks | Objeto sem uso que alguém ainda segura. | 27 |
| OutOfMemoryError | Faltou memória; investigue com um retrato do heap. | 27 |
| StackOverflowError | A pilha estourou, em geral por recursão. | 27 |

## Semana 15 · Fundamentos de concorrência

**Área:** Java Backend. **Na trilha:** fora da trilha: Java está no arquivo; a ideia de corrida aparece em `f48`.

| Assunto | Em uma linha | Material |
|---|---|---|
| Process vs Thread | Memória dividida pede sincronização; processos trocam mensagens. | 12, 28 |
| Concurrency vs Parallelism | Lidar com várias tarefas e executar várias ao mesmo tempo. | 10, 11, 28 |
| Race Condition | O resultado muda conforme quem chega antes. | 29, 28 |
| Critical Section | Trecho que só um pode executar por vez. | 28 |
| Thread Safety | Funciona com muitas threads: imutável, isolado ou sincronizado. | 28 |
| Mutex | Uma thread segura, e a mesma solta. | 28 |
| Lock | Protege o trecho; pode ser justa ou separar leitura e escrita. | 28 |
| Semaphore | Deixa passar até um número fixo. | 28 |
| Atomicity | Ou acontece inteiro, ou não; `count++` são três passos. | 28 |
| Visibility | Uma thread pode não ver o que a outra escreveu. | 28 |
| Deadlock | Quatro condições juntas; quebre uma. | 28 |

## Semana 16 · Concorrência em Java

**Área:** Java Backend. **Na trilha:** fora da trilha: Java está no arquivo.

| Assunto | Em uma linha | Material |
|---|---|---|
| Java Memory Model | As regras de quando uma escrita fica visível. | 28 |
| synchronized | A trava embutida da linguagem. | 28 |
| volatile | Garante visibilidade, mas não soma segura. | 28 |
| Atomic Types | Operações inteiras sem trava, por comparação e troca. | 28 |
| ReentrantLock | Trava com prazo, interrupção e fila justa. | 28 |
| Concurrent Collections | Coleções prontas para muitas threads. | 28 |
| Thread Pools | Threads reaproveitadas, em número limitado. | 28 |
| ExecutorService | Recebe tarefas e entrega ao grupo de threads. | 28 |
| Future | Resultado que chega depois; `get()` espera parado. | 28 |
| CompletableFuture | Encadeia e combina resultados sem travar. | 28 |
| Virtual Threads | Milhões de threads leves, com código simples. | 30 |

## Semana 17 · Spring e JPA por baixo

**Área:** Java Backend. **Na trilha:** fora da trilha: Java está no arquivo; o equivalente em Node está em `f44`.

| Assunto | Em uma linha | Material |
|---|---|---|
| IoC | O framework cria e liga os objetos. | 31, 32, 24 |
| Dependency Injection | A dependência chega pronta, de preferência no construtor. | 31, 32, 24 |
| Beans | Objetos cuidados pelo Spring. | 31, 32, 24 |
| ApplicationContext | O lugar que cria, liga e encerra os beans. | 32, 24 |
| Bean Lifecycle | Do nascimento ao fim, com ganchos no caminho. | 32, 24 |
| Bean Scopes | Um só, um por uso, por pedido ou por sessão. | 24 |
| Request Lifecycle | Do filtro ao controller e de volta. | 31, 24 |
| Spring MVC | A parte web, em torno do `DispatcherServlet`. | 31, 24 |
| Spring Data | Consultas geradas pelo nome do método. | 31, 24 |
| JPA | O padrão de objeto para tabela. | 31, 24 |
| Hibernate | A implementação mais comum desse padrão. | 24 |
| Persistence Context | As entidades vigiadas durante a transação. | 24 |
| Entity Lifecycle | Nova, gerenciada, solta ou removida. | 24 |
| Lazy vs Eager | Carregar na hora ou junto. | 24 |
| N+1 | Uma consulta para a lista e outra para cada item. | 24 |
| @Transactional | Abre transação por um intermediário; chamada interna escapa. | 31, 24 |

## Semana 18 · Mensageria e Event-Driven Architecture

**Área:** Sistemas Distribuídos. **Na trilha:** ativo: `f07`; Kafka é opcional em `f48`.

| Assunto | Em uma linha | Material |
|---|---|---|
| Synchronous vs Asynchronous | Esperar a resposta ou deixar uma mensagem. | 20, 33 |
| Message Queue | Cada mensagem vai para um trabalhador. | 20, 34 |
| Pub/Sub | Todos os inscritos recebem uma cópia. | 34 |
| Event-Driven Architecture | Serviços reagem ao que aconteceu. | 34, 20 |
| Kafka | Registro em sequência, repartido e guardado por um tempo. | 34, 33 |
| Topics | O nome do canal de mensagens. | 34 |
| Partitions | Pedaços do tópico; a ordem vale dentro de cada um. | 34, 33 |
| Offsets | Até onde o consumidor já leu. | 34 |
| Consumer Groups | Dividem as partições entre si. | 34 |
| Ordering | Mesma chave, mesma partição. | 34 |
| At-most-once | Pode perder, nunca repete. | 34 |
| At-least-once | Nunca perde, pode repetir. | 34 |
| Exactly-once | Um efeito só, com transação ou sem repetir. | 34 |

## Semana 19 · Falhas e confiabilidade

**Área:** Sistemas Distribuídos. **Na trilha:** parte ativa: `f07`, `f08-falha-provedor`; o resto em `f14`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Partial Failures | Uma parte cai, e você não sabe se a ação aconteceu. | 20, 35 |
| Timeout | Quanto esperar antes de desistir. | 20 |
| Retry | Tentar de novo só o que pode repetir. | 20 |
| Exponential Backoff | Espera cada vez maior entre tentativas. | 20 |
| Jitter | Um pouco de sorteio, para ninguém voltar junto. | 20 |
| Idempotência | Mesmo pedido duas vezes, um efeito. | 20 |
| Circuit Breaker | Para de insistir em quem está fora. | 20 |
| Rate Limiting | Limite por cliente em um intervalo. | 20, 35 |
| Fault Tolerance | Seguir funcionando, mesmo pior. | 20, 35 |

## Semana 20 · Consistência e transações distribuídas

**Área:** Sistemas Distribuídos. **Na trilha:** parte ativa: `f07-outbox`; o resto em `f17`, pausado.

| Assunto | Em uma linha | Material |
|---|---|---|
| Replication | Um líder, vários ou nenhum; na hora ou depois. | 20, 35 |
| Strong Consistency | Toda leitura vê a última escrita. | 20, 35 |
| Eventual Consistency | As cópias se igualam com o tempo. | 20, 35 |
| Quorums | Leituras mais escritas maiores que o total de cópias. | 20 |
| Consensus básico | Máquinas que concordam apesar de falhas. | 20 |
| Distributed Transactions | Vários bancos em uma transação; evite. | 20 |
| Two-Phase Commit | Pergunta a todos e depois confirma; trava se quem coordena cair. | 20 |
| Transactional Outbox | Grava o evento junto com o dado e publica depois. | 20 |
| Saga | Passos locais, cada um com o seu desfazer. | 20 |
| Choreography vs Orchestration | Cada serviço reage, ou um maestro comanda. | 20 |

## Semana 21 · Fundamentos de System Design

**Área:** System Design. **Na trilha:** pausado: `f22`, `f11-system-design-junior`.

| Assunto | Em uma linha | Material |
|---|---|---|
| Como conduzir uma entrevista de System Design | Requisitos, escala, API, dados, desenho, gargalos e escolhas. | 35 |
| Functional Requirements | O que o sistema faz. | 35 |
| Non-Functional Requirements | Quão rápido, disponível e consistente. | 35 |
| Capacity Estimation | Contas aproximadas de pedidos, disco e memória. | 35 |
| API Design | O contrato entre cliente e sistema. | 35 |
| Data Model | Entidades, ligações e onde guardar. | 35 |
| High-Level Architecture | As caixas principais e o caminho do dado. | 35 |
| Horizontal Scaling | Mais máquinas; pede serviço sem estado. | 35, 20 |
| Load Balancer | Reparte pedidos e tira quem está doente. | 35, 20 |
| Cache | Resposta pronta na memória, com prazo. | 35, 20 |
| CDN | Conteúdo servido perto da pessoa. | 35, 20 |

## Semana 22 · Escala, dados e trade-offs

**Área:** System Design. **Na trilha:** pausado: `f22`, `f17`, `f18`.

| Assunto | Em uma linha | Material |
|---|---|---|
| Replication | Leitura em cópias e troca quando o principal cai. | 35, 20 |
| Partitioning | Dividir os dados por faixa ou por hash. | 35, 20 |
| Sharding | Partes do banco em servidores diferentes; a chave decide tudo. | 35, 20 |
| Caching | Onde pôr, quando apagar e o que fazer na corrida. | 35, 20 |
| Queues | Desacoplar e absorver picos. | 35, 20 |
| Consistency | Cada parte pede um nível diferente. | 35, 20 |
| Availability | Porcentagem no ar: 99,9% são quase 9 horas fora por ano. | 35, 20 |
| CAP Theorem | Com a rede partida, escolha consistência ou resposta. | 35, 20 |
| Hotspots | Uma chave recebe quase todo o tráfego. | 35, 20 |
| Single Point of Failure | O item sem reserva que derruba tudo. | 35, 20 |
| Fault Tolerance | Desenhar contando com a falha. | 35, 20 |

## Semana 23 · Prática de System Design I

**Área:** System Design. **Na trilha:** pausado: `f22`.

| Assunto | Em uma linha | Material |
|---|---|---|
| URL Shortener | Código curto e único, com muito mais leitura que escrita. | 35, 20 |
| Rate Limiter | Contador compartilhado entre cópias, por pessoa ou IP. | 35, 20 |
| Distributed Message Queue | Registro repartido, cópias, grupos e retenção. | 35, 20 |
| Notification / Webhook System | Fila, novas tentativas, sem repetir e com canto dos que falharam. | 35, 20 |

## Semana 24 · Prática de System Design II

**Área:** System Design. **Na trilha:** pausado: `f22`.

| Assunto | Em uma linha | Material |
|---|---|---|
| Feed / Social Network | Montar ao publicar ou ao abrir; famosos pedem mistura. | 35, 20 |
| Chat / Realtime System | Conexão aberta, presença, ordem e histórico. | 35, 20 |
| Distributed Storage | Arquivo em pedaços, com cópias e índice. | 35, 20 |
| Payment System | Sem cobrar duas vezes, com livro de partidas dobradas e conferência. | 35, 20 |
| Mock Interviews | Entrevista inteira no relógio, com outra pessoa. | 35 |
| Explicar trade-offs | Defender a escolha e dizer o que se perde. | 35 |
| Identificar gargalos | Dizer o que quebra primeiro. | 35 |
| Evoluir arquitetura conforme a escala | Começar simples e crescer por etapas. | 35, 20 |

## Materiais da parte 2

| Nº | Material | Tipo |
|---|---|---|
| 1 | [Core Dumped — How Hardware Assist Software When Multitasking](https://www.youtube.com/watch?v=1HHeyUVz43k) | Vídeo |
| 2 | [CS50 — Week 1: C](https://cs50.harvard.edu/x/weeks/1/) | Curso |
| 3 | [CS50 — Week 4: Memory](https://cs50.harvard.edu/x/weeks/4/) | Curso |
| 4 | [Core Dumped — A PROGRAM is not a PROCESS.](https://www.youtube.com/watch?v=7ge7u5VUSbE) | Vídeo |
| 5 | [CS50 — Week 2: Arrays](https://cs50.harvard.edu/x/weeks/2/) | Curso |
| 6 | [Core Dumped — How a Single Bit Inside Your Processor Shields Your Operating System's Integrity](https://www.youtube.com/watch?v=H4SDPLiUnv4) | Vídeo |
| 7 | [Core Dumped — Why Applications Are Operating-System Specific](https://www.youtube.com/watch?v=eP_P4KOjwhs) | Vídeo |
| 8 | [Core Dumped — The Most Successful Idea in Computer Science](https://www.youtube.com/watch?v=LDhoD4IVElk) | Vídeo |
| 9 | [Core Dumped — The Fancy Algorithms That Make Your Computer Feel Smoother](https://www.youtube.com/watch?v=O2tV9q6784k) | Vídeo |
| 10 | [Core Dumped — Why Are Threads Needed On Single Core Processors](https://www.youtube.com/watch?v=M9HHWFp84f0) | Vídeo |
| 11 | [Core Dumped — Threads On Multicore Systems](https://www.youtube.com/watch?v=5sw9XJokAqw) | Vídeo |
| 12 | [Core Dumped — IPC: To Share Memory Or To Send Messages](https://www.youtube.com/watch?v=Y2mDwW2pMv4) | Vídeo |
| 13 | [Core Dumped — Why Can't Programs Access Each Other's Memory?](https://www.youtube.com/watch?v=Zmtxl7LZwjQ) | Vídeo |
| 14 | [Core Dumped — Operating Systems](https://www.youtube.com/playlist?list=PL9vTTBa7QaQPdvEuMTqS9McY-ieaweU8M) | Vídeo |
| 15 | [CS50 — Week 3: Algorithms](https://cs50.harvard.edu/x/weeks/3/) | Curso |
| 16 | [NeetCode — Data Structures & Algorithms for Beginners](https://neetcode.io/courses/dsa-for-beginners/0) | Curso |
| 17 | [CS50 — Week 5: Data Structures](https://cs50.harvard.edu/x/weeks/5/) | Curso |
| 18 | [NeetCode Roadmap](https://neetcode.io/roadmap) | Interativo |
| 19 | [NeetCode 150](https://neetcode.io/practice/practice/neetcode150) | Prática |
| 20 | [ByteByteGo](https://bytebytego.com/courses/system-design-interview) | Curso visual |
| 21 | [curso.dev /web](https://curso.dev/web/aulas) | Curso |
| 22 | [CS50 SQL](https://cs50.harvard.edu/sql/) | Curso |
| 23 | [PlanetScale Learn — MySQL for Developers](https://planetscale.com/learn/courses/mysql-for-developers) | Curso |
| 24 | [Spring Framework Documentation](https://docs.spring.io/spring-framework/reference/) | Documentação |
| 25 | [Inside Java — JVM Start-up](https://inside.java/2025/01/28/jvm-start-up/) | Vídeo |
| 26 | [Inside Java — Java Bytecode Crash Course](https://inside.java/2019/09/17/video-bytecodecourse/) | Vídeo |
| 27 | [Inside Java — Memory Management in Java](https://inside.java/2026/09/04/memory-management-principles-java/) | Vídeo |
| 28 | [Inside Java — Java Concurrency Under the Hood](https://inside.java/2019/09/20/video-javaconccurency/) | Vídeo |
| 29 | [Core Dumped — The Weirdest Bug in Programming - Race Conditions](https://www.youtube.com/watch?v=bhpzTWtee2A) | Vídeo |
| 30 | [Inside Java — Virtual Threads](https://inside.java/2024/11/21/newscast-80/) | Vídeo |
| 31 | [Josh Long — Spring Boot End-to-End](https://www.youtube.com/watch?v=GAgelbsTb9M) | Vídeo |
| 32 | [Amigoscode — Spring Framework](https://amigoscode.com/courses/spring-boot/spring-framework) | Curso |
| 33 | [Confluent Developer — Kafka Architecture](https://developer.confluent.io/courses/architecture/get-started/) | Curso |
| 34 | [Confluent Developer — Apache Kafka](https://developer.confluent.io/courses/apache-kafka/) | Curso |
| 35 | [Exponent / Aced — System Design Interviews](https://www.tryexponent.com/courses/system-design-interviews) | Curso |
