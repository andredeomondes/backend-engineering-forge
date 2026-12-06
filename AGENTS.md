# Backend Engineering Forge — orientação para agentes

## Contexto mínimo

O Forge segue a **trilha AI Engineer** ([ADR 0007](docs/adr/0007-ai-engineer-ts-python.md)).
Alvo do estudante: AI Engineer e FDE; Backend e Full Stack com IA também.
Regra de linguagem: **TS no produto** (API, regras, MCP server, React) e
**Python no cérebro de IA** (agente, RAG, memória, evals). Java/Spring,
LedgerFlow, C, MuleSoft/Salesforce, .NET e Go são opcionais (`lv7`).

Fonte da verdade: `docs/curriculum/trilha.json` (níveis `lv1`–`lv7`:
Fundamentos → Estação 1 TicketAtlas TS → Python → Estação 2 cérebro de IA →
Estação 3 App de treino → Horizonte 2 → Opcionais) e a seção "Próxima
sessão" de `PROGRESS.md`. O roteiro de 540 dias é legado. A matriz de
módulos continua em `docs/curriculum/formation-plan.json`; rode
`node tools/forge-core/render-formation.js` após alterá-la. Módulos com
`mode: "trail"` não têm sessões por dia.

Método ([learning-method](docs/curriculum/learning-method.md)): 10 h/semana
em sessões de 2 h, base puxada pela estação (nunca módulo de base "porque
vem antes"), unidades de 6–8 missões com a última aplicada no projeto,
planejamento rolante de 2–4 semanas. DSA é trilha própria: 2 exercícios/dia
em Python **dentro da plataforma** (terminal de algoritmos). Inglês 20
min/dia. Prepare exercícios apenas quando o bloco se aproximar e preserve os
IDs das unidades. Testes, observabilidade e segurança (OWASP e OWASP LLM)
atravessam todas as estações.

Antes de qualquer alteração:

1. execute `git status -sb` e preserve mudanças do usuário;
2. leia `PROGRESS.md` para descobrir o estado real;
3. consulte `docs/REPOSITORY_MAP.md`;
4. abra somente os documentos indicados para a tarefa;
5. não trate arquivos planejados como conteúdo já concluído.

## Roteamento de contexto

| Necessidade | Fonte |
|---|---|
| Estado atual | `PROGRESS.md` |
| Sequência recomendada | `ROADMAP.md` |
| Competências | `SKILLS_MATRIX.md` |
| Regras de mentoria | `LEARNING_CONTRACT.md` |
| Currículo da fase | `docs/curriculum/` |
| Trilha poliglota | `docs/tracks/` |
| Projeto ativo | `projects/<projeto>/README.md` |
| Painel local | `docs/architecture/forge-web-local.md` |
| Decisões | `docs/adr/` |
| Biblioteca técnica (livros) | skill `forge-knowledge`; `knowledge/INDEX.md`; `docs/knowledge-library.md` |

Não leia toda a documentação por padrão. `BACKEND_ENGINEERING_FORGE.md` é um
índice; siga apenas os links necessários.

## Regras de progressão

- Toda unidade, fase e projeto ficam abertos. O progresso é marcado livremente no painel.
- Gate = conquista (selo ★): suíte verde + reflexão (≥30 caracteres) + confiança ≥3. Recomendado, nunca obrigatório.
- `PROGRESS.md` prevalece para o estado narrativo e de mentoria; `.forge/forge.db` para as marcações de progresso do painel.
- .NET ou Go pode ser ativada a qualquer momento, por escolha do estudante.
- Exercícios completos são preparados para a unidade atual e, no máximo, as
  duas seguintes. Para o restante, mantenha apenas catálogo, objetivo e gate.
- Não altere exercícios concluídos nem forneça soluções antes da tentativa.

## Validação

Execute conforme o escopo:

```bash
npm run test:system
npm run lint
npm run typecheck
npm run build:web
mvn -q -f exercises/13-java-core/pom.xml test   # unidades Java
git diff --check
```

Testes de exercícios futuros podem começar falhando. Não confunda isso com a
suíte de sistema, que deve permanecer verde.

