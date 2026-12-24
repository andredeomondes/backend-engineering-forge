# Refatoração e design patterns

> **Pergunta central:** como melhoro um código que já funciona sem quebrar nada, e quando um padrão de projeto ajuda de verdade?

## Ideia central

**Refatorar** é mudar a estrutura sem mudar o comportamento. A rede de segurança são os **testes**: você roda a suíte antes, faz um passo pequeno, roda de novo. **Design patterns** são soluções conhecidas para problemas recorrentes, com nome. Use quando o problema aparece, não para enfeitar. Os mais úteis no dia a dia de backend: **Strategy** (trocar algoritmo), **Factory** (criar objetos com regra), **Adapter** (encaixar uma API externa no seu contrato), **Decorator** (somar comportamento, como log ou cache) e **Repository** (esconder o armazenamento).

## Modelo mental (UML): Strategy e Decorator

```mermaid
classDiagram
  direction LR
  class PriorityStrategy {
    <<interface>>
    +classify(ticket) Priority
  }
  class KeywordPriority {
    -urgentWords: string[]
    +classify(ticket) Priority
  }
  class LlmPriority {
    -llm: LlmClient
    +classify(ticket) Priority
  }
  class TicketService {
    -priority: PriorityStrategy
    +open(draft) Ticket
  }
  class SummaryProvider {
    <<interface>>
    +summarize(ticket) string
  }
  class LlmSummaryProvider {
    +summarize(ticket) string
  }
  class CachedSummaryProvider {
    -inner: SummaryProvider
    -cache: Map
    +summarize(ticket) string
  }
  PriorityStrategy <|.. KeywordPriority
  PriorityStrategy <|.. LlmPriority
  TicketService "1" --> "1" PriorityStrategy : Strategy
  SummaryProvider <|.. LlmSummaryProvider
  SummaryProvider <|.. CachedSummaryProvider
  CachedSummaryProvider "1" --> "1" SummaryProvider : Decorator envolve
  style PriorityStrategy fill:#e5e7eb,stroke:#4b5563,color:#111827
  style KeywordPriority fill:#bbf7d0,stroke:#15803d,color:#052e16
  style LlmPriority fill:#bbf7d0,stroke:#15803d,color:#052e16
  style TicketService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style SummaryProvider fill:#e5e7eb,stroke:#4b5563,color:#111827
  style LlmSummaryProvider fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style CachedSummaryProvider fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

## Na prática

Ciclo de refatoração segura:

```text
testes verdes → um passo pequeno → testes verdes → commit → próximo passo
```

Refatorações mais comuns, com atalhos do editor:

| Cheiro no código | Refatoração |
|---|---|
| função longa | extrair função |
| `if/else` por tipo repetido em vários lugares | substituir condicional por polimorfismo (Strategy) |
| muitos parâmetros soltos | introduzir objeto de parâmetro |
| nome que não diz o que faz | renomear |
| número mágico | extrair constante com nome |

```ts
// Decorator: cache sem mexer no provedor original.
class CachedSummaryProvider implements SummaryProvider {
  private cache = new Map<number, string>();
  constructor(private inner: SummaryProvider) {}
  async summarize(ticket: Ticket) {
    const hit = this.cache.get(ticket.id);
    if (hit) return hit;
    const summary = await this.inner.summarize(ticket);
    this.cache.set(ticket.id, summary);
    return summary;
  }
}
```

1. Nunca refatore e mude comportamento no mesmo commit.
2. Sem teste cobrindo o trecho? Escreva um teste de caracterização (registra o comportamento atual) antes.
3. Nomeie o padrão no código ou no PR só se ajudar quem lê.

> [!DICA]
> O livro *Refactoring* (Fowler) cataloga as refatorações com nome. Vale como consulta quando o cheiro aparecer, não para ler de uma vez.

> [!ATENCAO]
> Padrão aplicado sem o problema existir é complexidade extra: uma Factory que só faz `new` não ajuda ninguém.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-refatoracao-patterns/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-refatoracao-patterns
```

## Erros comuns

- Refatorar sem testes.
- Passos grandes demais, difíceis de reverter.
- Misturar refatoração com funcionalidade nova.
- Usar padrão para parecer sofisticado.

## Teste-se

1. Qual a diferença entre refatorar e reescrever?
2. Quando o Strategy substitui bem um `if/else`?
3. O que é um teste de caracterização?

## Para registrar no seu resumo

- Refatorar = mesma saída, estrutura melhor, protegido por testes.
- Passos pequenos e commits separados.
- Strategy, Decorator, Adapter, Factory, Repository quando o problema pedir.

## Gabarito

1. Refatorar muda a estrutura em passos pequenos mantendo o comportamento, protegido por testes; reescrever troca tudo de uma vez, com mais risco.
2. Quando o mesmo `if/else` por tipo se repete em vários lugares e novos casos aparecem com frequência.
3. Um teste que registra o comportamento atual (mesmo estranho) de um código sem testes, para refatorar sem mudá-lo sem querer.
