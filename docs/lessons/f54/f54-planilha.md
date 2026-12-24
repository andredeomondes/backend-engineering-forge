# Importar a planilha do cliente, com erro por linha

> **Pergunta central:** como trago os dados que a pessoa já tem, sem perder linhas e sem aceitar lixo?

## Ideia central

Quase todo cliente já tem um sistema: a planilha. Ela tem linha em branco, nome repetido, data em três formatos e um "a confirmar" no meio. Importar bem é o que faz a pessoa **usar** o produto no primeiro dia.

A importação tem duas fases. Primeiro ela só **confere** e mostra o que vai acontecer. Depois, com a pessoa de acordo, ela grava tudo em uma transação.

## Modelo mental

```mermaid
flowchart LR
  C[arquivo CSV] --> L[ler com aspas e separador]
  L --> V{linha válida?}
  V -->|sim| B[prévia]
  V -->|não| E[linha 14: lugar repetido]
  B --> OK{pessoa confirma} --> T[(grava tudo ou nada)]
```

## Na prática

1. **CSV não é `split(",")`.** O campo pode ter vírgula, aspas e quebra de linha dentro dele. Em português, o Excel costuma salvar com `;`.
2. **O arquivo pode começar com um caractere invisível**, o BOM. Sem tirá-lo, a primeira coluna "não existe".
3. **Diga a linha do arquivo**, contando o cabeçalho, para a pessoa achar no Excel.
4. **Mostre todos os erros de uma vez.** Um erro por tentativa faz a pessoa desistir.
5. **Importar duas vezes não duplica**: use uma chave, como evento mais lugar.
6. **Célula que começa com `=`, `+`, `-` ou `@` pode virar fórmula** quando alguém exportar os dados. Guarde como texto e proteja na exportação.

No projeto real, uma biblioteca como `csv-parse` faz a leitura. Aqui você escreve a leitura uma vez, para saber o que ela resolve.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f54/f54-planilha/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f54-planilha
```

## Erros comuns

- Parar no primeiro erro.
- Gravar metade e falhar no meio.
- Numerar a linha a partir de zero.

## Teste-se

1. Por que separar conferir e gravar?
2. O que é o BOM?
3. Como evitar duplicar na segunda importação?

## Para registrar no seu resumo

- Conferir, mostrar, gravar.
- Todos os erros, com a linha do arquivo.
- Importar de novo não duplica.

## Gabarito

1. Para a pessoa ver o resultado antes e nada ficar pela metade.
2. Um caractere invisível no começo do arquivo, que gruda no nome da primeira coluna.
3. Com uma chave natural, como evento e lugar.
