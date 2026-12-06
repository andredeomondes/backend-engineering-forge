# Recuperação hierárquica

A biblioteca não usa banco vetorial nem RAG. A busca é **hierárquica**, com texto completo (SQLite FTS5) só como rede de segurança.

## Camadas

| Camada | Arquivo | Para quê |
|---|---|---|
| Mapa currículo → leitura | `knowledge/curriculum-map.json` | O que ler para o módulo atual, com prioridade |
| Tópicos globais | `knowledge/topics.json` | Onde cada assunto aparece (livro, capítulo, seção, página) |
| Catálogo | `knowledge/catalog.json` | Livros, hashes, status |
| Índice do livro | `private/books/<slug>/INDEX.md` | Capítulos e seções com linhas e páginas |
| Contexto do livro | `private/books/<slug>/CONTEXT.md` | Objetivo, escopo, quando consultar |
| Capítulo | `private/books/<slug>/chapters/NN-*.md` | Texto convertido |
| FTS | `private/fts.sqlite` | Busca no corpo por seção |

## Como carregar pouco

1. `map`/`topic` devolvem ponteiros (livro, capítulo, seção, página PDF).
2. `show <livro> <cap> --section "título"` imprime só aquela seção e as subseções (intervalo de linhas do manifesto).
3. `search` devolve seções ranqueadas com snippet; abra a melhor com `show --lines`.
4. Pergunte-se: o ponteiro responde? Se sim, pare. Cada seção típica tem 10–500 linhas.

## Marcadores no texto

- `<!-- pdf-page: N printed: M -->`: página PDF e página impressa (quando existe).
- Imagens em `assets/`: figuras extraídas e páginas renderizadas (diagramas vetoriais, páginas com tabelas).
- Código em blocos cercados com indentação preservada; números de linha de listagens ficam como prefixo.

## Limites

- Tabelas: o texto original permanece no fluxo; a página também é renderizada como imagem (`assets/page-*.jpg`).
- Fórmulas em fonte de símbolos podem perder glifos (estatística `symbol_glyphs_lost`).
- Capítulos de apêndice, índice remissivo e créditos são omitidos.
