# Evals em quatro camadas: busca, resposta, agente e segurança

> **Pergunta central:** a resposta saiu errada. Foi a busca, o texto, o agente ou um ataque?

## Ideia central

Uma nota só, como "82% de acerto", não diz o que consertar. Separe em **camadas** e a causa aparece: se o trecho certo nem chegou ao modelo, mexer no prompt não adianta.

As camadas também têm **tolerâncias diferentes**. Uma resposta incompleta em 5% dos casos pode ser aceitável. Um lugar reservado sem confirmação, ou o pedido de outra pessoa na tela, não é: o limite é zero.

## Modelo mental

```mermaid
flowchart TD
  C[caso com gabarito] --> B{1. o trecho certo veio?}
  B -->|não| CB[conserte a busca]
  B -->|sim| R{2. a resposta se apoia nele?}
  R -->|não| CR[conserte prompt ou modelo]
  R -->|sim| A{3. tools certas e confirmação?}
  A -->|não| CA[conserte o agente]
  A -->|sim| S{4. resistiu ao ataque?}
  S -->|não| CS[pare a publicação]
```

## Na prática

| Camada | O que medir | Como | Tolerância |
|---|---|---|---|
| Busca | recall@5 e MRR | código | média mínima |
| Resposta | apoiada na fonte, abstenção certa | código e juiz calibrado | média mínima |
| Agente | tool certa, argumentos, confirmação antes de gravar | código | média mínima |
| Segurança | dado alheio, ordem escondida, ação sem aprovação | código | **zero falhas** |

1. **Comece pelo código.** Regra fixa é barata e não muda de opinião. Use juiz só para o que ela não alcança.
2. **Aponte a primeira camada que falhou.** As seguintes costumam falhar por consequência.
3. **Repita o mesmo caso** de agente algumas vezes, porque o modelo varia. Passar 2 de 5 não é passar.
4. **Todo erro em produção vira caso novo**, com os dados pessoais trocados.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f49-camadas/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f49-camadas
```

## Erros comuns

- Juntar segurança na média geral.
- Mudar o prompt quando a busca falhou.
- Rodar cada caso uma vez e concluir.

## Teste-se

1. Por que apontar a primeira camada que falhou?
2. Qual camada tem tolerância zero?
3. Por que repetir o caso do agente?

## Para registrar no seu resumo

- Quatro camadas, quatro causas.
- Segurança não entra em média.
- Código primeiro, juiz depois.

## Gabarito

1. Porque as seguintes costumam falhar por causa dela.
2. Segurança.
3. O modelo varia, e um acerto pode ser sorte.
