# Backend Engineering Forge — Claude Code

As regras do projeto estão em [AGENTS.md](AGENTS.md); leia-o primeiro. Estado real: `PROGRESS.md`. Trilha: `docs/curriculum/trilha.json`.

## Biblioteca técnica (livros)

Ao ensinar, preparar aula ou revisar algo ligado a C, SO, redes, TypeScript, Node, Python, arquitetura, bancos distribuídos, refatoração, LLMs, RAG, agentes ou evals, use a skill **`forge-knowledge`** (`.claude/skills/forge-knowledge/SKILL.md`).

- Fluxo: objetivo → módulo atual → `kb.py map`/`topic` → índice do livro → seção (`kb.py show`) → registre a referência. Não carregue capítulos inteiros sem necessidade.
- Os PDFs (`books/`) e o texto convertido (`knowledge/private/`) são **privados** e ignorados pelo Git. Nunca os versione, publique ou envie a serviços externos. Resuma com palavras próprias; cite com livro, capítulo, seção e página.
- Comandos: `npm run kb -- status | build | index | validate | search "termo" | show <livro> <cap> --section "..." | topic <id> | map --module f37 | retrieval-test`.
- Documentação: `docs/knowledge-library.md`.
