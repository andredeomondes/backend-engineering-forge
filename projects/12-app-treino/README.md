---
id: project-12-app-treino
title: App de treino — agente pessoal ponta a ponta
status: planned
trail: true
estimatedHours: 120
unlockAfter: null
---

# App de treino

Projeto da **Estação 3** da trilha AI Engineer ([ADR 0007](../../docs/adr/0007-ai-engineer-ts-python.md)).
Um usuário conversa com um agente que conhece os treinos dele, lembra do
histórico e consulta as regras do treino por MCP. Junta TS e Python num
sistema só e é o projeto de system design do portfólio. Repositório público
próprio (`app-treino`), criado no início da estação.

```
Frontend (Next.js)        app do usuário: login, chat do agente, painel
   ↓
API (TS)                  expõe o agente
   ↓
Agente (Python)  ──────── Redis (memória curta) · Mem0 (memória longa)
   ↓
MCP server (TS)           tools sobre as regras
   ↓
API de regras (NestJS)    regras do treino
   ↓
PostgreSQL                treinos · usuários
```

| Marco | Entrega | Evidência |
|---|---|---|
| 1 · Regras e dados | API de regras em NestJS sobre PostgreSQL | Testes de regra e de contrato |
| 2 · MCP | Servidor MCP em TS expondo as regras como tools com argumentos validados | Cliente MCP de teste chama cada tool |
| 3 · Agente e memória | LangGraph em Python, Redis para a conversa, Mem0 para o longo prazo | O agente lembra uma preferência entre sessões e esquece quando pedido |
| 4 · Roteador e agentes longos | Roteador de skills; workflow durável com retomada e aprovação humana | Execução interrompida retoma do checkpoint |
| 5 · AI Gateway | Fallback entre provedores, cache semântico, roteamento de modelos, orçamento de tokens e latência | Painel de custo e latência; teste de fallback |
| 6 · Produção e governança | Terraform na AWS, multi-tenant, LGPD (retenção, exclusão, auditoria) | Um tenant nunca vê dado de outro; doc de system design com ADRs |
