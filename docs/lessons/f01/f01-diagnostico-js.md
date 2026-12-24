# Diagnóstico de JavaScript assíncrono

> **Pergunta central:** o que de `js-18` a `js-23` você já sabe, e o que precisa estudar de verdade?

## Ideia central

Estudar tudo de novo gasta horas que poderiam ir para a API. Pular tudo deixa buracos que aparecem depois, quando uma requisição trava ou um erro some. O diagnóstico resolve isso com **8 tarefas curtas em até 60 minutos, sem IA**. Você estuda só o que falhar.

## Modelo mental

```mermaid
flowchart LR
  A[js-13 fechada] --> B[Diagnóstico · 60 min]
  B --> C{Passou e você explica?}
  C -->|sim| D[Segue para a próxima]
  C -->|não| E[Faz a unidade indicada]
  E --> F[Refaz só aquela tarefa]
  D --> G[TypeScript · ts-01]
  F --> G
```

## Veja em movimento

```animacao
event-loop
```

## Na prática

As tarefas estão na aba **Exercício**:

| Tarefas | Unidade |
|---|---|
| 1 | `js-18` callbacks |
| 2 | `js-19` promises |
| 3 | `js-20` async/await |
| 4 e 5 | `js-21` combinadores |
| 6 | `js-22` erros assíncronos |
| 7 e 8 | `js-23` event loop |

1. Marque 60 minutos e feche a IA. A MDN pode ficar aberta.
2. Travou 8 minutos numa tarefa? Anote a hipótese e passe para a próxima.
3. No fim, explique em voz alta cada tarefa que passou.

> [!ATENCAO]
> Teste verde sem explicação conta como falha. O objetivo é saber onde estudar, não tirar nota.

## Exercício

Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f01/f01-diagnostico-js/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f01-diagnostico-js
```

## Erros comuns

- Abrir a unidade no meio para "só conferir".
- Ajustar o código até o teste passar sem saber o motivo.
- Estudar tudo mesmo tendo passado.

## Teste-se

1. Por que o diagnóstico vem antes das unidades, e não depois?
2. O que fazer com uma tarefa que passou, mas que você não consegue explicar?

## Para registrar no seu resumo

- Data, tempo usado e tarefas que passaram.
- Uma hipótese para cada falha.
- A lista de unidades que vou estudar.

## Gabarito

1. Porque ele escolhe o que estudar. Depois das unidades, só confirmaria o que você acabou de ler.
2. Contar como falha e fazer a unidade indicada.
