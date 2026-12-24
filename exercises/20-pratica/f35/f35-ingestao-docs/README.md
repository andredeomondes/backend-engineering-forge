# Exercício · Ingestão de documentos: parsing, OCR e pipeline idempotente

Escreva a limpeza e o plano da ingestão.

- `limpar(paginas)`: recebe o texto de cada página e devolve um texto só.
  - Junte a palavra cortada no fim da linha: `configu-\nrar` vira `configurar`.
  - Remova linhas só com número ou `Página 3`.
  - Com 3 páginas ou mais, remova linhas que aparecem em **todas** elas.
  - Espaços repetidos viram um; três ou mais quebras de linha viram duas.
- `impressao(texto, versao)`: hash SHA-256, em hexadecimal, que muda com o texto ou com a versão.
- `planejar(lidos, guardados, versao)`: `lidos` é `{id: texto}`, com `None` para falha de leitura; `guardados` é `{id: hash}`. Devolve `{"novos", "alterados", "iguais", "removidos", "falhas"}`, listas de ids em ordem.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-ingestao-docs
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com seu índice se o disco ficar fora do ar por um minuto?
2. Remova as linhas repetidas antes de juntar as páginas. `re.sub(r"(\w)-\n(\w)", r"\1\2", texto)` une a palavra.
3. `removidos` são os ids guardados que **não aparecem** em `lidos`; os que têm `None` são falhas.

## Leve para o projeto

É o começo do indexador da Plateia.
