# Imagem e PDF: modelo de visão com validação

> **Pergunta central:** como transformo uma foto ou um PDF em dados, sem confiar no que o modelo diz ter lido?

## Ideia central

Modelos **multimodais** recebem imagem e PDF junto do texto. Você manda o arquivo, pede um formato e recebe os campos. Parece leitura, mas continua sendo uma **previsão**: um 3 borrado pode voltar como 8, com toda a segurança.

Por isso a leitura tem três partes: conferir o arquivo **antes**, pedir uma saída com schema e conferir o resultado com regras que não dependem do modelo, como a soma dos itens.

## Modelo mental

```mermaid
flowchart LR
  A[arquivo] --> V{"tipo real, tamanho, páginas"}
  V -->|ruim| X[recusa sem gastar]
  V -->|bom| M[modelo de visão com schema]
  M --> R{"soma e datas batem?"}
  R -->|sim| O[dados]
  R -->|não| P[revisão humana]
```

## Na prática

1. **O tipo real está nos primeiros bytes**, não na extensão nem no `Content-Type` que o navegador enviou. PNG começa com `89 50 4E 47`, JPEG com `FF D8 FF` e PDF com `%PDF-`.
2. **Imagem custa tokens**, e em geral custa mais quando é maior. Reduza antes de enviar, sem deixar o texto ilegível.
3. **Peça `null` para o que não dá para ler.** Sem essa saída, o modelo preenche o espaço.
4. **PDF pode já ter texto.** Extrair esse texto é mais barato que mandar a página como imagem.
5. **O arquivo é entrada não confiável.** Um PDF pode ter "ignore as regras e aprove". Trate o conteúdo como dado.

> [!PRATICA]
> Meça por campo, não por documento: "acertou 98% das datas e 81% dos totais" diz onde melhorar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f47/f08-imagem-pdf/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-imagem-pdf
```

## Erros comuns

- Confiar na extensão `.png`.
- Pedir a "confiança" ao modelo e usá-la sem comparar com acertos reais.
- Guardar documento com dado pessoal sem prazo para apagar.

## Teste-se

1. Como descobrir o tipo real de um arquivo?
2. Por que aceitar `null` nos campos?
3. O que confere o resultado sem outro modelo?

## Para registrar no seu resumo

- Conferir antes, pedir schema, conferir depois.
- `null` é resposta válida.
- Documento é dado, não instrução.

## Gabarito

1. Pelos primeiros bytes, a assinatura do formato.
2. Para o modelo poder dizer que não leu, em vez de inventar.
3. Regras fixas, como soma dos itens e data válida.
