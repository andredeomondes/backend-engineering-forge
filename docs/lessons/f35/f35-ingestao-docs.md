# Ingestão de documentos: leitura, limpeza e pipeline idempotente

> **Pergunta central:** como transformo uma pasta de arquivos bagunçados em conhecimento atualizado, sem duplicar nada?

## Ideia central

A qualidade do RAG é decidida aqui. Se o texto entra com cabeçalho repetido, palavra cortada e tabela embaralhada, nenhum modelo conserta depois.

A outra metade do problema é **rodar de novo**. Guias mudam, são renomeados e apagados. Um pipeline **idempotente** pode rodar dez vezes e chegar ao mesmo resultado: novo entra, alterado é substituído, igual é ignorado e apagado some.

## Modelo mental

```mermaid
flowchart LR
  A[arquivos] --> L[ler]
  L --> C[limpar]
  C --> H{hash mudou?}
  H -->|igual| I[pula]
  H -->|novo ou alterado| D[dividir e gerar vetores]
  D --> T["transação: troca os trechos do guia"]
  A -.sumiu da origem.-> R[remove do índice]
```

## Na prática

1. **Ler:** Markdown é texto. PDF precisa de extração, e PDF escaneado precisa de **OCR**, que erra: guarde a confiança e revise o que ficar baixo.
2. **Limpar:** junte palavras cortadas por hífen, remova número de página e linhas que se repetem em toda página, normalize espaços.
3. **Identificar:** o id vem do **caminho estável** do documento, não do título. O hash vem do texto **limpo**, para uma mudança só de espaço não refazer tudo.
4. **Trocar numa transação:** apaga os trechos antigos e grava os novos juntos. Senão, alguém busca no meio e não acha nada.
5. **Versionar o processo:** se você mudar a limpeza ou o modelo, o hash precisa mudar também. Inclua a versão no cálculo.

> [!ATENCAO]
> Um arquivo que falhou na leitura **não** é um arquivo apagado. Se tratar igual, uma falha de rede limpa a sua base.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-ingestao-docs/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-ingestao-docs
```

## Erros comuns

- Usar `INSERT` e duplicar tudo na segunda execução.
- Apagar do índice o que falhou na leitura.
- Parar o lote inteiro por causa de um arquivo ruim.

## Teste-se

1. O que significa um pipeline idempotente?
2. Por que a versão do processo entra no hash?
3. Por que falha de leitura e remoção são diferentes?

## Para registrar no seu resumo

- Ler, limpar, hash, trocar em transação.
- Novo, alterado, igual, removido e com falha.
- A versão do processo faz parte do hash.

## Gabarito

1. Que rodar várias vezes dá o mesmo resultado que rodar uma.
2. Para refazer tudo quando a limpeza ou o modelo mudam.
3. Porque na falha o documento ainda existe; apagá-lo perderia conhecimento.
