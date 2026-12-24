# Backend Engineering Forge — orientação para agentes

## Contexto mínimo

O Forge segue a **trilha AI Engineer** ([ADR 0007](docs/adr/0007-ai-engineer-ts-python.md)), em
quatro etapas guiadas pelo TicketAtlas ([ADR 0011](docs/adr/0011-quatro-etapas-por-projetos.md)).
Alvo do estudante: AI Engineer e FDE; Backend e Full Stack com IA também.
TypeScript é a linguagem principal, da primeira API à integração inicial
com IA. Python entra quando a prática de avaliação, busca ou agente pedir.

Fonte da verdade: `docs/curriculum/trilha.json` e a seção "Próxima sessão"
de `PROGRESS.md`. Use a ponte de JavaScript para TypeScript em `ts-01` antes
do `ts-09`, primeira fatia do TicketAtlas.
O roteiro de 540 dias é legado. A matriz de
módulos continua em `docs/curriculum/formation-plan.json`; rode
`node tools/forge-core/render-formation.js` após alterá-la. Módulos com
`mode: "trail"` não têm sessões por dia.

Mentoria e avaliação: siga o [contrato](LEARNING_CONTRACT.md). Comece pelo
comportamento esperado, uma tentativa e um teste. Em missões de tutoria, peça
hipótese e observação e dê uma pista por vez. Planeje 2–4 semanas pela entrega
do projeto. DSA e inglês são complementares. Preserve IDs e prepare conteúdo
quando o bloco se aproximar.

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
| Decisões sobre estudo com IA e referências do MIT | [Auditoria de aprendizagem](docs/curriculum/auditoria-aprendizado-mit.md) |
| Currículo da fase | `docs/curriculum/` |
| Trilha poliglota | `docs/tracks/` |
| Projeto ativo | `projects/<projeto>/README.md` |
| Painel local | `docs/architecture/forge-web-local.md` |
| Etapas, destinos e níveis de agente | `docs/plano-reorg/` |
| Decisões | `docs/adr/` |
| Biblioteca técnica (livros) | skill `forge-knowledge`; `knowledge/INDEX.md`; `docs/knowledge-library.md` |

Não leia toda a documentação por padrão. `BACKEND_ENGINEERING_FORGE.md` é um
índice; siga apenas os links necessários.

## Regras de progressão

- Toda unidade, fase e projeto ficam abertos. O progresso é marcado livremente no painel.
- Gate = conquista (selo ★): suíte verde + reflexão (≥30 caracteres) + confiança ≥3. Recomendado, nunca obrigatório.
- `PROGRESS.md` prevalece para o estado narrativo e de mentoria; `.forge/forge.db` para as marcações de progresso do painel.
- Commits `sync: …` são automáticos do ForgeOS (progresso entre computadores). Não edite `progress/forge-state.json` à mão nem reescreva esses commits.
- .NET ou Go pode ser ativada a qualquer momento, por escolha do estudante.
- Exercícios completos são preparados para a unidade atual e, no máximo, as
  duas seguintes. Para o restante, mantenha apenas catálogo, objetivo e gate.
- Guias de projeto podem estar completos antes; o código inicial e os testes seguem a regra acima.
- O agente só escreve código do estudante conforme o nível dele, de L1 a L4 ([critérios](docs/plano-reorg/03-agentes.md)).
- Não altere exercícios concluídos nem forneça soluções antes da tentativa.
- Gabaritos ficam em `solutions/locked/`, ignorada pelo Git. Não os cite em relatórios.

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

