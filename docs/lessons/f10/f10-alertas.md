# Alertas e health checks

> **Pergunta central:** que alertas valem acordar alguém, e quais só ensinam a ignorar alertas?

## Ideia central

Um bom alerta tem três qualidades: **alguém sente** o problema, há **algo a fazer agora** e ele não dispara à toa. "CPU em 80%" falha nas três. "5% dos chamados não abrem há 10 minutos" passa em todas.

A base é o **SLO**: a meta de qualidade, como "99,5% das aberturas de chamado dão certo em 30 dias". O que sobra, 0,5%, é o **orçamento de erro**. O alerta olha a **velocidade** com que esse orçamento é gasto.

## Modelo mental

```mermaid
flowchart TB
  S["SLO 99,5% → orçamento 0,5%"] --> V{"queimando em que velocidade?"}
  V -->|"14x · acaba em 2 dias"| P[acorda alguém]
  V -->|"3x · acaba em 10 dias"| T[tarefa para o dia]
  V -->|1x ou menos| N[nada]
```

## Na prática

**Velocidade de queima** = taxa de erro ÷ orçamento. Com SLO de 99,5% e 7% de erro: `0,07 / 0,005 = 14`. Nesse ritmo, 30 dias de orçamento somem em cerca de 2.

**Duas janelas juntas:** uma longa, como 1 h, prova que é sério; uma curta, como 5 min, prova que **ainda** está acontecendo. Sem a curta, o alerta continua tocando depois do conserto.

**Health checks:**

| | Pergunta | Se falhar |
|---|---|---|
| vivo | o processo responde? | reinicia |
| pronto | consegue atender agora? | sai do tráfego |
| sintético | abrir um chamado funciona, de fora? | alerta |

**Todo alerta leva a um runbook**: o que olhar primeiro, o que fazer e quem chamar. Se ninguém agiu nas últimas três vezes, apague o alerta ou mude o limite.

> [!ATENCAO]
> Silêncio também é sinal. "Nenhum resumo gerado em 30 minutos" pega o worker morto, que não produz erro nenhum.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-alertas/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-alertas
```

## Erros comuns

- Alertar pela causa (CPU, memória), e não pelo sintoma.
- Um limite fixo que dispara com um único erro de madrugada.
- Alerta sem dono e sem runbook.

## Teste-se

1. O que é o orçamento de erro?
2. Por que usar duas janelas?
3. Por que alertar também sobre o silêncio?

## Para registrar no seu resumo

- Sintoma, ação e poucos falsos.
- Velocidade de queima em duas janelas.
- Alerta com runbook ou alerta apagado.

## Gabarito

1. A parte de falhas que o SLO permite, como 0,5% quando a meta é 99,5%.
2. A longa mostra que é sério; a curta, que ainda está acontecendo.
3. Porque um processo morto não produz erros.
