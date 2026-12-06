# Política de citação e privacidade

## Formato

`<livro>, cap. <N> «<título do capítulo>», seção «<título>», p. <página impressa> (PDF p. <N>)`

Exemplo: `ostep, cap. 14 «Interlude - Memory API», seção «14.2 The malloc() Call», PDF p. 142`.

Use a página impressa quando existir (`<!-- pdf-page: N printed: M -->`); caso contrário, a página PDF. Refactoring (cópia sem páginas impressas) só tem página PDF.

## O que pode e não pode

- **Pode:** resumir e explicar com palavras próprias; citar até uma frase curta (menos de 15 palavras) entre aspas, com a referência; apontar capítulo/seção/página.
- **Não pode:** copiar parágrafos, listagens longas ou capítulos para arquivos versionados, PRs, issues, commits ou serviços externos; publicar `books/` ou `knowledge/private/`.
- **Nunca invente** referência. Se o ponteiro não existe no índice, diga "não encontrado na biblioteca".

## Fontes livres

Eloquent JavaScript, OSTEP e SICP JavaScript são distribuídos de forma gratuita ou sob Creative Commons pelos autores; o campo `license` de `knowledge/books.json` registra isso, mas a variante exata de cada licença deve ser conferida na própria obra antes de qualquer redistribuição. O conteúdo convertido fica em `knowledge/private/` por padrão; publicar exige decisão explícita do dono do repositório.

## Privacidade

- O repositório é público: `books/` e `knowledge/private/` estão no `.gitignore` e `kb.py validate` falha se algo privado for rastreado.
- Os índices públicos guardam apenas títulos do sumário, páginas e nomes de arquivo.
- Não envie PDFs nem texto convertido a serviços externos sem autorização do estudante.
- Não contorne DRM: a biblioteca usa só PDFs fornecidos pelo estudante, com camada de texto.
