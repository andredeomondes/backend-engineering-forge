# Diagnóstico e plano da reformulação curricular (7 níveis)

Data: 2026-12-06 · Decisão: [ADR 0009](../adr/0009-sete-niveis-c-ts-python.md).

## 1. Diagnóstico

### Estrutura que o sistema realmente usa

- **Fonte efetiva:** `docs/curriculum/trilha.json` (`levels` + `nodes`), lida por
  `tools/forge-core/trail-content.js` (validação) e `trail.js` (cálculo). O
  explorador do app (`ide-explorer.ts`) e a ficha do personagem derivam dela.
- **Progresso é independente dos níveis.** Itens de tópico ficam em
  `topic_checks` (por `id` de item) e unidades em `unit_progress`/`exercise_progress`
  (por `id` de unidade). Nível é só agrupamento de fases. Por isso reorganizar
  níveis **não perde progresso**, desde que IDs de nó, item e unidade não mudem.
- **Estado real do banco** (`.forge/forge.db`): 16 unidades registradas, 149
  exercícios, 67 execuções de teste, 30 revisões, 3 sessões, 4 tópicos marcados,
  0 projetos concluídos, 0 tentativas de algoritmos.
- **Antes desta mudança:** 6 níveis ativos (`lv1`–`lv6`) e `lv7` oculto com Java,
  LedgerFlow, C e produção. Total de 37 nós, 30 visíveis; 193 itens visíveis.

### Conteúdo disponível × planejado

| Tipo | O que existe |
| --- | --- |
| Disponível com teste | `exercises/`: JavaScript (27 unidades), TypeScript (8), Node (7), SQL (8), DSA (1), Java (3, agora arquivado) |
| Aula escrita sem unidade | `ai-engineering.md` (A0–A8), `browser-foundations.md`, laboratórios em `labs/` |
| Apenas catálogo | `f31` (TS aplicado) e `f30` (Linux) têm itens "catálogo planejado"; `f29` (C) tem 3 itens e nenhuma unidade |
| Projetos | `projects/`: 01 concluído (Order Workbench), TicketAtlas (11) e App de treino (12) em catálogo; 02–10 históricos (Java/LedgerFlow) |
| Avaliações | `assessments/` só com pastas vazias |

### Pontos fortes

- Trilha dirigida por dados, com validadores e 131 testes de sistema.
- Progresso preservável por ID; migrações já existem (`database.js`).
- Método (unidade → missões → dicas → gate → revisão em 2/7/30) maduro.
- Ementa de IA (A0–A8) e laboratórios de produção já escritos.

### Limitações e inconsistências

1. **C estava escondido** em opcionais, contra o novo objetivo (C é a base de CS).
2. **Sem nível de Ciência da Computação:** arquitetura de computadores, SO,
   redes, algoritmos e matemática discreta não têm fase própria.
3. **Sem fundamentos de IA além do uso:** álgebra linear, probabilidade, ML e
   transformers estão diluídos (só `f08-llm-por-dentro`).
4. **Nome × conteúdo:** `f09` se chama "Node.js e fundamentos HTTP", mas seus
   itens são de NestJS/Fastify; as unidades `node-01`–`node-07` é que ensinam o
   mecanismo. `f31` é só catálogo.
5. **Referências a Java/Spring/LedgerFlow** em `f24` e `f09-di-vs-spring`, e
   `f13` cita JVM.
6. **Documentos históricos conflitantes:** `java-spring.md`, `professional-year.md`,
   `study-sessions.md` (540 dias), `formation-map.md`, ADRs 0002–0006.
7. **Domínio não é medido:** só XP, percentual e autonomia por dica.
8. **Sem biblioteca técnica** nem recursos externos no currículo.
9. **`assessments/` vazio:** não há como evidenciar nível 4–5 de domínio.

### Reaproveitável

Motor de trilha, validadores, explorador, revisão espaçada, CLI, terminal de
algoritmos, dicas progressivas, XP, ficha do personagem e o app Tauri.

## 2. Plano incremental

| # | Etapa | Estado |
| --- | --- | --- |
| 1 | Diagnóstico e ADR 0009 | Esta entrega |
| 2 | Remapear `trilha.json` para 7 níveis, preservando IDs; arquivar Java/LedgerFlow | Esta entrega |
| 3 | Novos nós de catálogo (C, SO/redes, algoritmos, matemática e ML, agentes e evals) | Esta entrega |
| 4 | Biblioteca técnica e recursos externos (dados + validação) | Esta entrega |
| 5 | Modos Manual / AI-Assisted / AI Review e matriz de domínio (0–5) | Esta entrega (modelo e documento); persistência é a próxima etapa |
| 6 | Persistência de domínio e evidências no SQLite (migração segura) | Próxima |
| 7 | Painel: biblioteca por módulo, modos e domínio | Próxima |
| 8 | Aulas e exercícios das próximas 2–3 unidades de C e Python | Próxima, perto do bloco |
| 9 | Arquivar documentos históricos em `docs/curriculum/archive/` | Próxima |

Regra: nada é marcado como concluído automaticamente; conteúdo novo entra como
planejado.
