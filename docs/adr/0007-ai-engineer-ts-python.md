# ADR 0007 — Trilha AI Engineer: TS no produto, Python na IA

- Status: aceita
- Data: 2026-12-04
- Substitui: [ADR 0002](0002-java-spring-main-stack.md)
- Ajusta: [ADR 0003](0003-competency-levels-and-gcp.md) (cloud passa a ser AWS)
- Design: [2026-12-04-trilha-ai-engineer-design.md](../superpowers/specs/2026-12-04-trilha-ai-engineer-design.md)

## Contexto

O Forge era uma formação de backend pleno Java-first: 60 módulos, 540 dias,
com IA só por volta do dia 412. O estudante estava em `js-09` + `sql-01` e
mudou o objetivo: vagas de **AI Engineer e FDE**, com Backend e Full Stack
com IA também válidos, e Senior como horizonte de 2–3 anos. Ele quer saber a
base sem "morrer nela", mas aprender de verdade JS, TS, Python, SQL,
PostgreSQL, Redis e Mem0. Disponibilidade: 10 h/semana.

## Decisão

1. **Regra de linguagem:** TS no produto (API, regras, MCP server, React);
   Python no cérebro de IA (agente, RAG, memória, evals). Java, Spring, C,
   Salesforce/MuleSoft, Go e .NET viram **opcionais** (nível `lv7`).
2. **Trilhas paralelas que se encaixam em checkpoints e estações**, em vez de
   roteiro por dias: IA (~50%), Backend TS + Python com Dados (~25%),
   Arquitetura e System Design (~10%), Cloud AWS (~10%), React básico (~5%).
   DSA é trilha própria fora das 10 h: 2 exercícios/dia, em Python, **dentro
   da plataforma**. Inglês 20 min/dia, também fora.
3. **Estações:** 1 · TicketAtlas, o produto (TS); 2 · Cérebro de IA do
   TicketAtlas (Python); 3 · App de treino (TS + Python). Cada estação é um
   repositório público próprio.
4. **Base puxada, não empurrada:** o fundamento entra quando a estação pede.
   Testes, observabilidade (back e IA) e segurança (back e OWASP LLM) são fios
   que atravessam todas as estações.
5. **Fonte da verdade:** `docs/curriculum/trilha.json` (níveis `lv1`–`lv7`) e
   o "próximo passo" de `PROGRESS.md`. O roteiro de 540 dias vira legado.
   Módulos novos usam `mode: "trail"` (sem sessões por dia).
6. **Método dinâmico:** planejamento rolante de 2–4 semanas, unidades de 6–8
   missões, sessão de 2 h, revisão semanal e mensal; progresso medido por
   evidência entregue.
7. **Painel:** layout de IDE minimalista dentro do ForgeOS; congelado depois
   disso até a Estação 2 no ar.
8. **IDs e progresso** (`js-*`, `sql-*`, `java-*`, `f00`–`f33`, `m01`–`m60`)
   não mudam.

## Consequências

- Primeira candidatura a AI Engineer/FDE prevista para junho/2027; Backend e
  Full Stack com IA a partir de março/2027.
- Marcações de dias concluídos no navegador deixam de ter significado.
- O mentor (`AGENTS.md`, `LEARNING_CONTRACT.md`) passa a seguir a trilha.
- Java continua disponível para quem mirar backend em banco ou consultoria.

## Alternativas rejeitadas

- **Mapa de metrô no painel agora:** visual fiel ao modelo mental, mas exige
  redesenho grande; reavaliar depois da Estação 2.
- **Documento-guia por cima, sem mexer no plano:** rápido, mas cria duas
  fontes da verdade.
- **Python como linguagem principal:** mais vagas de IA, mas jogaria fora as
  27 unidades de JS já feitas.
