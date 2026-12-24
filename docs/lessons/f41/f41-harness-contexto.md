# Engenharia de contexto e o arnês do agente

> **Pergunta central:** o que entra na janela do modelo a cada passo, e quem decide isso?

## Ideia central

O **harness**, ou arnês, é todo o código em volta do modelo: o laço, as tools, os limites, a memória e a montagem do contexto. Dois produtos com o mesmo modelo se comportam de formas muito diferentes por causa dele.

A janela é um **orçamento**, não um depósito. Texto a mais custa, demora e atrapalha: o modelo se distrai com o que é irrelevante. O trabalho é escolher o **menor** conjunto de informação que resolve o passo atual.

## Modelo mental

```mermaid
flowchart TB
  subgraph janela [Janela do modelo]
    A["instruções e tools · fixo, no começo"]
    B[resumo do que já aconteceu]
    C[últimas mensagens inteiras]
    D[trechos buscados para este passo]
  end
  M[(memória fora da janela)] -->|busca quando precisa| D
  C -->|ficou velho| B
```

## Na prática

**Quatro movimentos:**

1. **Escrever fora:** guarde o plano e as decisões em um arquivo ou tabela, e não só na conversa.
2. **Selecionar:** busque o que o passo pede, em vez de carregar tudo no começo.
3. **Comprimir:** troque resultados antigos de tools por um resumo curto e uma referência para reler.
4. **Isolar:** uma pesquisa longa vai para um subagente, que devolve só a conclusão.

**O que nunca pode sumir na compressão:** o pedido original, as restrições ("não mexa em X"), as decisões tomadas e o que ainda falta.

**Ordem importa por custo:** o que é fixo vem primeiro, para aproveitar o cache de prefixo.

> [!ATENCAO]
> Um pedido de tool e o resultado dela andam **juntos**. Se você cortar um e deixar o outro, a API recusa a conversa.

## Teste a sua janela

O tamanho anunciado diz quanto **cabe**, e não quanto o modelo **usa bem**. Descubra o seu limite de verdade:

1. Pegue um texto grande, como as regras de 50 eventos.
2. Esconda um fato único no começo, depois no meio e depois no fim: "o camarim 7 abre às 15h42".
3. Pergunte por ele, 5 vezes em cada posição.
4. Repita com metade e com um quarto do texto.

| Posição | Texto inteiro | Metade | Um quarto |
|---|---|---|---|
| começo | ? de 5 | | |
| meio | ? de 5 | | |
| fim | ? de 5 | | |

Se o meio falha com o texto inteiro e acerta com um quarto, buscar o trecho certo vale mais do que comprar uma janela maior.

**Reserve a resposta.** Entrada e saída dividem o mesmo espaço. Se a entrada ocupar tudo, a resposta sai cortada.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f41-harness-contexto/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-harness-contexto
```

## Erros comuns

- Mandar a conversa inteira para sempre.
- Resumir e perder uma restrição do usuário.
- Cortar no meio de um par de tool e resultado.

## Teste-se

1. Por que mais contexto pode piorar a resposta?
2. O que não pode se perder ao comprimir?
3. Por que o conteúdo fixo vai no começo?

## Para registrar no seu resumo

- A janela é orçamento.
- Escrever fora, selecionar, comprimir, isolar.
- Par de tool e resultado nunca se separa.

## Gabarito

1. Porque informação irrelevante distrai o modelo, além de custar mais.
2. O pedido original, as restrições, as decisões e o que falta.
3. Para aproveitar o cache de prefixo.
