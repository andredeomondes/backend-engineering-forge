# Tool use com validação e limites

> **Pergunta central:** o modelo pediu para executar uma função. O que o meu código confere antes de obedecer?

## Ideia central

O modelo não executa nada. Ele devolve um **pedido**: nome da ferramenta e argumentos. Quem decide se executa é o seu código, e esse pedido merece a mesma desconfiança que um formulário preenchido por um desconhecido.

Três proteções vêm antes de qualquer framework: **validar** os argumentos, **limitar** o laço (passos, tempo e custo) e **separar** leitura de escrita. Uma tool de escrita não executa: cria uma proposta.

## Modelo mental

```mermaid
flowchart TB
  M[modelo pede uma tool] --> E{existe?}
  E -->|não| R[devolve o erro ao modelo]
  E -->|sim| V{argumentos válidos?}
  V -->|não| R
  V -->|sim| L{dentro dos limites?}
  L -->|não| P[para e explica]
  L -->|sim| T{leitura ou escrita?}
  T -->|leitura| X[executa com a permissão do usuário]
  T -->|escrita| Y[cria proposta e espera aprovação]
```

## Na prática

**Descreva bem a tool.** O modelo escolhe pela descrição: diga quando usar, quando **não** usar e o que ela devolve. `get_ticket(ticketId)` é melhor que `query(sql)`.

**Fluxo fixo ou agente?** Se você consegue desenhar os passos antes, escreva o fluxo em código: é mais barato, rápido e testável. Use agente quando o caminho **depende** do que for encontrado.

| Limite | Por quê |
|---|---|
| passos | o modelo pode repetir a mesma busca para sempre |
| tempo | alguém está esperando |
| tokens ou dinheiro | cada passo reenvia todo o histórico |
| tamanho do resultado | uma tool que devolve 5 MB estoura o contexto |

**Erro é informação.** "O chamado 99 não existe" ajuda o modelo a corrigir. Uma pilha de erro inteira só gasta token e pode vazar detalhe interno.

> [!ATENCAO]
> O id do usuário e o papel vêm da **sessão**, nunca dos argumentos. Senão o modelo escolhe por quem agir.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f41-tool-use/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-tool-use
```

## Erros comuns

- Uma tool genérica que roda qualquer SQL.
- Repassar `userId` como argumento da tool.
- Derrubar o laço quando uma tool falha.

## Teste-se

1. Quem executa a tool?
2. Quando preferir um fluxo fixo a um agente?
3. Por que o papel do usuário não é argumento da tool?

## Para registrar no seu resumo

- Validar, limitar, separar leitura de escrita.
- Identidade vem da sessão.
- Erro curto e útil volta para o modelo.

## Gabarito

1. O seu código; o modelo só pede.
2. Quando os passos são conhecidos antes.
3. Porque o modelo poderia escolher agir como outra pessoa.
