# Resposta com fonte, permissão e abstenção

> **Pergunta central:** o que precisa acontecer entre os trechos achados e a resposta na tela, para ela ser confiável?

## Ideia central

Achar o trecho certo não garante a resposta certa. O modelo pode misturar trechos, completar com o que "sabe" ou citar uma fonte que não diz aquilo. Por isso a resposta passa por um caminho com **três saídas possíveis**: responder com fonte, dizer que não encontrou ou recusar por falha técnica. As três aparecem diferentes na tela.

A permissão é conferida de novo aqui. A busca já filtrou, mas quem monta o contexto confere outra vez. Um erro num lugar só não pode vazar um guia.

## Modelo mental

```mermaid
flowchart TB
  T[trechos da busca] --> P{permitidos para o papel?}
  P -->|nenhum| N[não encontrei nos guias]
  P -->|sim| C[contexto numerado: 1, 2, 3]
  C --> M[modelo responde com os números]
  M --> V{"toda citação existe?"}
  V -->|não| N
  V -->|sim| R[resposta com links para os guias]
  M -.erro ou prazo.-> E[tente de novo em instantes]
```

## Na prática

1. **Numere os trechos** e peça para citar `[1]`. Números curtos erram menos que ids longos, e o código troca pelo guia de verdade.
2. **Delimite:** o texto dos guias é dado. Um guia pode ter uma instrução maliciosa escrita nele.
3. **Diga o que fazer sem resposta:** "Se os trechos não respondem, devolva só NAO_ENCONTRADO".
4. **Confira no código:** número fora da lista invalida a resposta.
5. **Mostre a fonte com data.** Quem lê decide se o guia está velho.

| Situação | Mensagem na tela |
|---|---|
| respondeu | texto e guias citados |
| sem evidência | "Não encontrei nos guias", com o botão Abrir chamado |
| só há guia proibido | **a mesma** de sem evidência |
| falha técnica | "Não consegui responder agora. Tente de novo." |

> [!ATENCAO]
> Não diga "existe um guia, mas você não pode ver". Isso já revela uma informação.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-citacao-abstencao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-citacao-abstencao
```

## Erros comuns

- Tratar falha técnica como "não encontrei": a pessoa desiste de algo que existe.
- Revelar que há conteúdo proibido.
- Mostrar a citação sem conferir se ela existe.

## Teste-se

1. Por que conferir a permissão de novo ao montar o contexto?
2. Por que a falha técnica tem mensagem própria?
3. O que mostrar quando só há guia proibido?

## Para registrar no seu resumo

- Três saídas: resposta, abstenção e falha.
- Citação numerada e conferida no código.
- Permissão conferida em mais de um lugar.

## Gabarito

1. Para que um erro na busca não seja suficiente para vazar um guia.
2. Porque a informação pode existir, e vale tentar de novo.
3. A mesma mensagem de quando não há evidência.
