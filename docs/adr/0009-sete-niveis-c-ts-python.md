# ADR 0009 — Sete níveis, C + TypeScript + Python e domínio por evidência

Status: aceito · Data: 2026-12-06 · Complementa o [ADR 0007](0007-ai-engineer-ts-python.md)
e o [ADR 0008](0008-niveis-por-evidencia-era-ia.md).

## Contexto

A trilha tinha 6 níveis ativos, com C escondido em opcionais e sem fase de Ciência
da Computação. O objetivo passou a ser uma formação integrada de CS, engenharia de
software, backend, IA aplicada e produção, com autonomia e fundamentos centrais na
era da IA.

## Decisão

1. **Três linguagens ativas:** C (base computacional), TypeScript (produto e
   engenharia) e Python (IA, algoritmos e automação). Java, Spring, C#/.NET, Go e
   Rust saem da formação ativa; ficam arquivados e não afetam o progresso. (O Rust
   do app ForgeOS é ferramenta do projeto, não conteúdo de estudo.)
2. **Sete níveis** (organização pedagógica, sem bloqueio): LV1 Programming
   Foundations, LV2 Computer Science Foundations, LV3 Software & Backend
   Engineering, LV4 Python & AI Foundations, LV5 Applied AI Engineering, LV6
   Production Engineering, LV7 Advanced Engineering.
3. **Progressão espiral:** fundamentos de CS evoluem em paralelo ao produto; não
   se exige concluir um nível antes de construir.
4. **Metodologia:** CS50 para profundidade, Boot.dev para exercícios e projetos
   progressivos, com os modos Learn, Practice, Debug, Build, Review, Challenge,
   Explain e Retain, distribuídos por módulo.
5. **IA como ferramenta de engenharia:** três modos de prática — Manual,
   AI-Assisted e AI Review.
6. **Biblioteca técnica integrada:** leituras associadas a módulos, com prioridade
   (essencial, recomendada, complementar, referência) e sem reproduzir conteúdo
   protegido. Dados em `docs/curriculum/biblioteca.json`.
7. **Domínio por evidência (0–5)**, separado de progresso curricular, autonomia,
   retenção, projetos e experiência prática. XP e gamificação permanecem.
8. **Preservação:** IDs de nós, itens e unidades não mudam; progresso, banco,
   testes e soluções são mantidos. Conteúdo fora do escopo vai para o nível oculto
   de arquivo, sem contar no percentual.
9. **Geração gradual:** primeiro a arquitetura curricular; aulas e exercícios só
   para as próximas 2–3 unidades; o resto fica catalogado com objetivo e critério.

## Consequências

- `trilha.json` passa a ter `lv1`–`lv7` ativos e `lv8` oculto (arquivo histórico).
- As fases mudam de nível, mas não de ID; o progresso permanece válido.
- Surgem nós de catálogo novos (C, SO e redes, algoritmos e discreta, matemática
  e ML, agentes e evals), marcados como planejados.
- Documentos que descrevem a formação Java-first ficam como histórico.
