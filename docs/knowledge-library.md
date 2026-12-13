# Forge Knowledge Library

Biblioteca técnica **privada** que transforma PDFs de livros em Markdown por capítulo, com índices para agentes consultarem poucos trechos de cada vez. Decisão de design: busca hierárquica, sem banco vetorial nem RAG; SQLite FTS5 só como rede de segurança.

## Camadas

```text
books/                              PDFs originais (ignorado pelo Git)
knowledge/
  books.json                        registro dos livros (público: metadados e contexto autoral)
  topic-defs.json                   definição dos tópicos (regex sobre títulos do sumário)
  curriculum-seed.json              semente autoral currículo → leitura
  retrieval-queries.json            perguntas de validação
  INDEX.md  catalog.json  topics.json  curriculum-map.json   (gerados, só ponteiros)
  QUALITY.md  RETRIEVAL.md          (gerados: qualidade e recuperação)
  private/                          (ignorado pelo Git)
    fts.sqlite
    books/<slug>/{CONTEXT.md, INDEX.md, metadata.json, topics.json, manifest.json, QUALITY.md, chapters/, assets/}
.claude/skills/forge-knowledge/     skill + scripts (SKILL.md, references/, scripts/kb.py, forge_kb/convert.py)
```

Camada 1 = conteúdo convertido (`chapters/`, `assets/`). Camada 2 = contexto para agentes (`CONTEXT.md`, `INDEX.md`, `topics.json`, mapas).

## Pipeline (idempotente e retomável)

```powershell
npm run kb -- status        # o que está ok, pendente ou desatualizado
npm run kb -- build         # converte só livros novos ou alterados (hash do PDF, versão do conversor, configuração)
npm run kb -- index         # regenera índices, contextos, mapas e FTS
npm run kb -- validate      # qualidade + privacidade (gera knowledge/QUALITY.md)
npm run kb -- retrieval-test
```

Adicionar um livro: copie o PDF para `books/`, adicione uma entrada em `knowledge/books.json` (slug, trecho do nome do arquivo em `match`, título, autores, `chapterLevel` do sumário PDF; `splitParts` se os capítulos estiverem sob "Part N"; `headingsFromFonts` se o sumário for pobre) e rode `build`. Cada livro é convertido de forma atômica (`.tmp` → rename); uma falha no meio não corrompe os já convertidos.

## Avaliação de ferramentas

| Ferramenta | Resultado |
|---|---|
| **PyMuPDF 2.0** (escolhida) | Extração por spans com fonte, flags e bbox; sumário do PDF; imagens; renderização de página. Base do conversor próprio. |
| PyMuPDF4LLM 2.0 | Rejeitada: perde espaços em código com layout ligado; modo legado gera artefatos. |
| Docling | Rejeitada: custo de CPU para ~8.000 páginas e desnecessária (todos os PDFs têm camada de texto). |
| Tesseract/OCR | Não instalado e não necessário (sem PDFs escaneados). |
| book-to-skill, the-knowledge-guy, corpus-to-skill | Inspiração de estrutura (uma skill por livro foi descartada: skill única com divulgação progressiva e índices). |

O conversor próprio faz: remoção de cabeçalhos/rodapés por detecção de linhas repetidas; segmentação de capítulos pelo sumário do PDF; títulos a partir do sumário (ou da fonte, quando o sumário é pobre); parágrafos por espaçamento adaptativo; dehifenização por vocabulário do livro; código monoespaçado em blocos cercados com indentação e números de linha preservados; imagens extraídas para `assets/`; diagramas vetoriais e páginas com tabelas renderizados como JPG; marcadores `<!-- pdf-page: N printed: M -->`.

## Inventário (lote de 13 PDFs)

| Livro | Área | Capítulos | Páginas PDF | Observação |
|---|---|---|---|---|
| CSAPP (3ª ed.) | C / SO | 15 | 1105 | |
| OSTEP | SO | 59 | 675 | gratuito do autor |
| Computer Networking (Kurose/Ross) | redes | 10 | 889 | |
| SICP JavaScript | CS | 12 | 640 | Creative Commons |
| Eloquent JavaScript | JS | 23 | 676 | Creative Commons |
| Effective TypeScript | TS | 13 | 403 | |
| Node.js Design Patterns (3ª ed.) | Node | 16 | 661 | |
| Fluent Python (2ª ed.) | Python | 31 | 1011 | |
| Refactoring (2ª ed.) | design | 12 | 455 | cópia sem páginas impressas e com marca de site de terceiros; prefira uma cópia legítima |
| Fundamentals of Software Architecture | arquitetura | 29 | 422 | arquivo com nome em hash |
| DDIA | sistemas | 15 | 491 | pré-lançamento (2016/2017): sem o último capítulo da edição final |
| AI Engineering (Huyen) | IA | 12 | 991 | |
| Hands-On LLMs | IA | 17 | 428 | |

**Ausentes (não fornecidos):** *C Programming: A Modern Approach* (King) e *Grokking Algorithms*. O mapa de C e de algoritmos usa CSAPP, OSTEP e SICP como apoio parcial e registra isso.

## Privacidade e licenças

- Repositório público: `books/` e `knowledge/private/` no `.gitignore`; `kb.py validate` falha se algo privado for rastreado ou se um arquivo público tiver linhas longas (possível texto copiado).
- Índices públicos guardam títulos do sumário, páginas e nomes de arquivo, nunca trechos.
- Livros de licença livre/Creative Commons têm o campo `license`, mas a variante exata deve ser conferida na obra antes de publicar qualquer conteúdo. Os demais são obras protegidas, de uso privado.
- Nada é enviado a serviços externos; não há contorno de DRM.

## Qualidade e recuperação

Relatórios gerados: [`knowledge/QUALITY.md`](../knowledge/QUALITY.md) e [`knowledge/RETRIEVAL.md`](../knowledge/RETRIEVAL.md). Cada recuperação carrega, no caminho típico, dois arquivos: o índice do livro e uma seção do capítulo.

## Limitações e pendências

- Tabelas não viram Markdown tabular (a extração geométrica perdia espaços); o texto permanece e a página é renderizada como imagem.
- Fórmulas em fonte de símbolos perdem glifos (contadas em `symbol_glyphs_lost`); diagramas vetoriais viram imagem de página.
- Sem OCR; PDFs escaneados futuros exigiriam esse passo.
- Cobertura de ponteiros em C é parcial até chegar o King; complexidade de algoritmos só tem SICP (`Orders of Growth`) até chegar Grokking/CLRS.
- Títulos de seção vêm do sumário do PDF; em livros com sumário pobre (Refactoring, OSTEP) vêm da fonte e podem incluir cabeçalhos de caixas.
- `curriculum-seed.json` é autoral e deve ser revisado quando a trilha mudar.

## Leitura no ForgeOS

O leitor abre cada capítulo em português quando o PDF de origem está cadastrado
com `language: "pt"` ou `"pt-BR"`, ou quando há uma tradução local em
`knowledge/private/books/<slug>/translations/pt/` com o mesmo nome do
Markdown original. Quando só há a edição em inglês, o leitor informa isso.

O catálogo `knowledge/catalog.pt-BR.json` mantém os rótulos em português
para o painel. Para livros novos, o registro em `knowledge/books.json` aceita
`titlePt`, e o leitor pode usar o primeiro título Markdown de cada tradução.
