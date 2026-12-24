# Programar com agentes de código

**Regra central:** o agente só escreve o que você já fez sozinho e sabe reprovar. A regra vale por
tarefa, não por projeto. Conceito novo é manual, mesmo dentro da plate.ia.

O nível atual aparece na aba **Hoje**. Quem marca é você.

## Quanto usar em cada momento

| Momento | Eu faço à mão | O agente pode | Código do agente (aproximado) |
|---|---|---|---|
| Bloco 2, começo da v1 | rotas, SQL, autenticação, testes | explicar, dar pista, revisar depois; no fim, 1 tarefa repetida | 0 a 10% |
| Bloco 2, resto da v1 | primeira fila, primeiro limitador, primeira saída estruturada | CRUD já dominado, telas, testes extras | 30% |
| Bloco 3, v2 | chunking, métricas, gabarito das avaliações | código repetitivo, scripts, CI | 40 a 50% |
| Bloco 4, v3 e v4 | permissões, transação, outbox, ameaças | o restante, em tarefas pequenas | 60% |
| Projetos grandes | spec, arquitetura, regras críticas, avaliação, revisão | implementação | 70 a 80% |
| Miniprojetos, C++, gates e entrevistas | tudo | nada | 0% |

## Liberação por habilidade, não por data

| Nível | Libera | Critério |
|---|---|---|
| L1 | agente revisa meu código | refazer uma rota sem IA, com testes passando |
| L2 | agente edita um módulo | escrever spec com 5 critérios, criar um teste que falha e achar 3 de 4 defeitos plantados |
| L3 | várias tarefas ou worktrees | 5 entregas seguidas explicadas sem consulta e 1 bug corrigido sem IA |
| L4 | projeto grande | CI bloqueia merge, ameaças escritas e uma reversão ensaiada |

Falhou no critério, volto um nível só naquele assunto.

## Conteúdo, em ordem

Aproveite `f08-dev-spec-driven`, `f08-contexto-agente` e `f41-modos-ia`. São cerca de 14 h: 8 h próprias e 6 h em tarefas reais da plate.ia.

| Tema | Ordem | Exercício verificável |
|---|---|---|
| Spec | 1 | "Fechar chamado" com 5 critérios; cada um vira teste |
| Plano | 1 | obter plano sem alterar arquivos e corrigir 1 falha antes de aprovar |
| Revisão de diff | 1 | achar 3 de 4 defeitos em 20 minutos |
| AGENTS.md e CLAUDE.md | 2 | até 60 linhas; uma sessão nova acerta o comando de teste e 2 proibições |
| Testes antes | 2 | o commit que falha vem antes do que passa; o agente não altera o teste |
| Hooks | 2 | editar `.env` é bloqueado; lint roda após edição |
| Worktrees | 3 | 2 tarefas paralelas sem arquivo comum, ambas integradas |
| Skills | 3 | "nova rota" gera a mesma estrutura em 2 execuções |
| Subagentes | 3 | revisor sem escrita aponta defeito com arquivo e linha |
| Revisão no CI | 3 | PR defeituoso é barrado por teste; a IA só comenta |
| MCP | 4 | servidor com consulta de leitura; escrita recusada em teste |
| Segurança e permissões | 4 | README malicioso não causa ação; segredo fica fora do alcance |
| Custo | 4 | medir 5 tarefas em tokens, minutos e retrabalho, e reduzir um deles |

Permissão mínima vale desde o primeiro uso. As ferramentas mudam: confirme comandos na documentação oficial antes de escrever a aula. Comece por https://code.claude.com/docs/en/best-practices e https://developers.openai.com/codex/learn/best-practices.

## Fluxo de uma tarefa

1. Spec: objetivo, critérios, fora de escopo e riscos.
2. Branch e teste que falha.
3. Plano sem alterar arquivos; eu corrijo e aprovo.
4. Implementação em diff pequeno, até cerca de 200 linhas.
5. Testes, lint e tipos.
6. **Leio o diff antes** de pedir revisão à IA.
7. Outro agente revisa em contexto limpo.
8. Explico em 5 linhas, sem olhar. Só então integro.

Depois de 2 correções fracassadas: parar, limpar o contexto e refazer a spec.

## Claude Code e Codex juntos

- Até L2, só um deles.
- A partir de L3, um implementa e o outro revisa, recebendo a spec e o diff, não a conversa. Vale para autenticação, dinheiro, concorrência, migração e permissões.
- Regras comuns em `AGENTS.md`; o `CLAUDE.md` aponta para ele. Nunca os dois editando a mesma pasta.
- Divergência se resolve com teste, não com voto.

## Sinais de dependência

| Sinal | Resposta |
|---|---|
| Não explico o diff | não integro e reescrevo a parte central |
| Peço correção sem ler o erro | 15 minutos de hipótese própria antes |
| Aceito tudo | a próxima revisão terá defeitos plantados |
| Travo sem IA | uma semana manual naquele tema |
| O teste foi alterado para passar | reverter |

A cada 4 semanas, refaço uma função recente sem IA em 45 minutos.

## Revisão com defeitos plantados

Três exercícios entram em `assessments/code-review-scenarios/`, cada um perto da sua etapa: rota de
chamados (1), worker de fila (2) e tool de estorno (4). Cada um tem 4 defeitos. Você entrega um
teste que falha para cada defeito achado.
