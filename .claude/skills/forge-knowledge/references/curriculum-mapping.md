# Mapa currículo → biblioteca

Fonte autoral: `knowledge/curriculum-seed.json` (revisável por humanos). O `kb.py index` resolve cada entrada contra o sumário real dos livros e grava `knowledge/curriculum-map.json`.

Campos de cada entrada: `level` (da trilha), `module` + `moduleTitle`, `topic` (id em `topic-defs.json`), `competency`, `book`, `priority` (essential, recommended, complementary, academic), `application` (uso prático no projeto) e `pointers` (capítulo, seção, páginas).

## Regras

- Ponteiros só existem se o título casou com o sumário real; o que não casa vai para `unresolved` (hoje: nenhum).
- Prioridade vem de `docs/curriculum/biblioteca.json` quando o livro está lá; leituras novas seguem a mesma escala.
- Apenas C, TypeScript e Python são linguagens ativas. Java, Rust, Go e C# não aparecem no mapa.
- Lacunas conhecidas: C (King) e algoritmos (Grokking) ainda não foram fornecidos; o mapa usa CSAPP/OSTEP/SICP como apoio parcial e diz isso na `application`.

## Como estender

1. Adicione o livro em `knowledge/books.json` e o PDF em `books/`; rode `kb.py build`.
2. Adicione tópicos em `topic-defs.json` (regex sobre títulos) e entradas em `curriculum-seed.json`.
3. Rode `kb.py index` e confira `unresolved`; rode `kb.py retrieval-test`.
