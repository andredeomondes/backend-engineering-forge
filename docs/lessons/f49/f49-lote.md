# Trabalho em lote: o que pode esperar custa menos

> **Pergunta central:** você vai avaliar 300 perguntas ou indexar 2 mil trechos. Por que pagar o preço de quem está esperando na tela?

## Ideia central

Alguns provedores aceitam um **lote**: você manda muitos pedidos de uma vez, eles rodam quando há folga, e o preço cai. Na API da Anthropic, em dezembro de 2026, o desconto é de 50%, e a maioria dos lotes termina em menos de uma hora, com limite de 24. Confira na [documentação](https://platform.claude.com/docs/en/build-with-claude/batch-processing) antes de contar com isso.

O preço da economia é a organização. As respostas voltam **fora de ordem**, e algumas não voltam. Quem liga resposta a pergunta é o seu id.

## Modelo mental

```mermaid
flowchart LR
  I[itens com id] --> M[montar lotes]
  M --> E[enviar e guardar o id do lote]
  E --> C{terminou?}
  C -->|não| W[tarefa agendada confere depois]
  W --> C
  C -->|sim| J[juntar por id]
  J --> P[prontos]
  J --> R[repetir: expirou, caiu ou faltou]
  J --> X[corrigir: pedido inválido]
  R --> M
```

## Na prática

| Serve para lote | Não serve |
|---|---|
| gerar vetores e resumos dos trechos | conversa com a pessoa esperando |
| rodar as avaliações da noite | agente, que depende da resposta anterior |
| classificar o histórico de chamados | aviso que precisa sair agora |

1. **Id que você entende**, como `evento-12-regra-3`. Ele tem limite de tamanho e de letras.
2. **Guarde o id do lote no banco.** Se o worker cair, outro continua de onde parou.
3. **Três destinos.** Pronto, repetir e corrigir. Repetir pedido inválido gasta tempo e nunca passa.
4. **Baixe logo.** O resultado fica disponível por um prazo e depois some.
5. **Gravar duas vezes não pode duplicar.** Use o id como chave única na tabela.

**No CI, use os dois:** um conjunto pequeno na hora, que barra o PR, e o conjunto grande em lote, de madrugada.

> [!ATENCAO]
> Lote e cache de prompt podem se somar, mas o acerto do cache em lote não é garantido. Meça em vez de prometer a soma.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f49-lote/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f49-lote
```

## Erros comuns

- Casar resposta com pergunta pela posição.
- Esperar o lote com a conexão aberta.
- Tratar item que faltou como se tivesse dado certo.

## Teste-se

1. Por que a ordem das respostas não importa quando há id?
2. Qual erro não se repete?
3. Que parte da plate.ia pode ir em lote?

## Para registrar no seu resumo

- Pode esperar? Então vai em lote.
- Id liga; posição engana.
- Pronto, repetir, corrigir.

## Gabarito

1. Porque o id volta junto com a resposta e aponta o pedido certo.
2. Pedido inválido: ele falharia de novo do mesmo jeito.
3. Indexar regras e rodar as avaliações grandes. O chat, não.
