---
name: forge-knowledge
description: Consulta a biblioteca técnica privada do Forge (13 livros convertidos em Markdown por capítulo) para ensinar, revisar ou apoiar um módulo da trilha. Use quando o estudante pedir explicação de C, memória, SO, redes, TypeScript, Node, Python, arquitetura, bancos distribuídos, refatoração, LLMs, RAG, agentes ou evals; quando preparar uma aula, exercício ou revisão ligada a um módulo; ou quando precisar citar onde um assunto aparece nos livros. Não use para assuntos fora da biblioteca nem para reproduzir capítulos inteiros.
---

# forge-knowledge

Biblioteca privada em `knowledge/private/` (fora do Git). Índices públicos em `knowledge/`.
Todos os comandos: `python .claude/skills/forge-knowledge/scripts/kb.py <comando>` (ou `npm run kb -- <comando>`).

## Fluxo (carregue o mínimo, nesta ordem)

1. **Objetivo e módulo atual** — leia a seção "Próxima sessão" de `PROGRESS.md` e o nó em `docs/curriculum/trilha.json`.
2. **Mapa do módulo** — `kb.py map --module f37` lista leituras com prioridade, tópico e aplicação prática.
   Para um assunto solto: `kb.py topic <id>` (ids em `knowledge/topics.json`).
3. **Índice global** — `knowledge/INDEX.md` só se o assunto não estiver no mapa.
4. **Índice do livro** — `knowledge/private/books/<livro>/INDEX.md` (capítulos, seções, páginas). `CONTEXT.md` diz quando consultar o livro.
5. **Trecho** — `kb.py show <livro> <capítulo> --section "título"` (ou `--lines a-b`). Nunca carregue o capítulo inteiro sem necessidade.
6. **Não achou?** — `kb.py search "termo" [--book X]` (FTS5 no corpo) ou `--toc` (só títulos).
7. **Registre a referência** ao responder (veja `references/citation-policy.md`).

Detalhes: `references/retrieval.md` · `references/curriculum-mapping.md` · `references/teaching-methodology.md` · `references/citation-policy.md`.

## Regras

- Idiomas ativos: **C, TypeScript, Python**. Livros de Java, Go, Rust ou C# não fazem parte da formação ativa.
- O conteúdo dos livros é **privado**: resuma e explique com palavras próprias; trechos literais só curtos, com citação. Nunca copie capítulos para arquivos versionados.
- Nunca invente capítulo, seção ou página. Se um tópico não está na biblioteca, diga isso (lacunas: K&R/King para C e Grokking Algorithms ausentes; Refactoring sem páginas impressas).
- Ensine pelo método do Forge (`LEARNING_CONTRACT.md`): o livro apoia a tentativa do estudante, não substitui. Sem soluções antes da tentativa.
- Manutenção: `kb.py status` (o que mudou), `kb.py build` (converte só o que mudou; idempotente), `kb.py validate` (qualidade e privacidade).
