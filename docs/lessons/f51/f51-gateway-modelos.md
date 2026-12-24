# Porta única para modelos: troca, limite de gasto e modelo local

> **Pergunta central:** como troco de provedor, ou sobrevivo à queda dele, sem mexer no produto inteiro?

## Ideia central

Um **gateway de modelos** é o único lugar do sistema que fala com provedores. O resto do código pede uma **capacidade**, como `resumo` ou `resposta`, e não um modelo com nome e versão. Ali ficam tempo limite, tentativa em outro provedor, custo, orçamento e registro.

Isso também abre a porta para um **modelo aberto** rodando na sua máquina, com Ollama, ou em um servidor próprio, com vLLM. Serve para desenvolver sem custo e para dados que não podem sair da empresa.

## Modelo mental

```mermaid
flowchart LR
  A[API e worker] -->|capacidade e empresa| G[gateway]
  G --> O{ainda há orçamento?}
  O -->|não| N[recusa clara]
  O -->|sim| P1[provedor principal]
  P1 -->|queda ou limite| P2[provedor reserva]
  P2 -->|queda| N
  P1 --> R[(registro: modelo, tokens, custo)]
  P2 --> R
```

## Na prática

| Situação | O gateway faz |
|---|---|
| 429, 5xx ou tempo esgotado | tenta o próximo da lista |
| 400 ou pedido inválido | **não** troca: o erro é seu e falharia de novo |
| recusa por segurança | não troca: outro modelo não é atalho para a regra |
| orçamento da empresa acabou | recusa antes de gastar |

1. **O reserva precisa passar nos mesmos evals.** Um prompt afinado para um modelo pode piorar em outro.
2. **Reserve antes, acerte depois.** Vinte chamadas simultâneas furam um orçamento que só é conferido no fim. Reserve o custo máximo, faça a chamada e devolva a diferença.
3. **Preço muda.** Fica em configuração com data, não espalhado no código.
4. **Nuvem:** serviços como Amazon Bedrock dão vários modelos com o login e a rede da AWS. É mais um adaptador do gateway.

LiteLLM é um gateway pronto. Vale a pena quando há muitos provedores ou times. Com dois provedores, cem linhas suas resolvem.

> [!ATENCAO]
> Rodar um modelo próprio troca o preço por token pelo preço da máquina ligada o dia inteiro. Compare com o seu volume real antes de decidir.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f51-gateway-modelos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f51-gateway-modelos
```

## Erros comuns

- Chamar o SDK do provedor direto de cinco lugares.
- Trocar de provedor em erro 400 e pagar duas vezes pelo mesmo erro.
- Conferir o orçamento só depois da resposta.

## Teste-se

1. O que o resto do sistema pede ao gateway?
2. Em quais erros vale tentar outro provedor?
3. Por que reservar o orçamento antes da chamada?

## Para registrar no seu resumo

- Um lugar só fala com provedores.
- Troca em falha passageira, nunca em erro do pedido.
- Reserva, chamada, acerto.

## Gabarito

1. Uma capacidade, não um modelo específico.
2. Queda, limite de uso e tempo esgotado.
3. Para chamadas simultâneas não passarem do limite juntas.
