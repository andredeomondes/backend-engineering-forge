# Domain-Driven Design e monólito modular

> **Pergunta central:** como organizo um sistema grande em partes que falam a língua do negócio e podem evoluir separadas, sem partir logo para microsserviços?

## Ideia central

**DDD** começa pela linguagem: o código usa as mesmas palavras do negócio (chamado, atendente, transição), a **linguagem ubíqua**. O sistema é dividido em **contextos delimitados** (*bounded contexts*): Atendimento, Identidade, Conhecimento (RAG), cada um com o seu modelo. Dentro de um contexto, um **agregado** é um grupo de objetos que muda junto e protege suas regras por uma **raiz** (o `Ticket` controla os próprios eventos). Um **monólito modular** coloca esses contextos num só deploy, mas com fronteiras rígidas entre módulos: a maior parte dos benefícios dos microsserviços, sem o custo de rede e operação.

## Modelo mental

```mermaid
flowchart LR
  subgraph App[TicketAtlas · um deploy]
    subgraph ATD[Atendimento]
      T[Ticket · agregado]
    end
    subgraph IDN[Identidade]
      U[User, Session]
    end
    subgraph CON[Conhecimento]
      G[Guia, Trecho, Busca]
    end
  end
  ATD -->|userId, não o objeto User| IDN
  ATD -->|evento TicketCreated| CON
```

```mermaid
classDiagram
  direction LR
  class Ticket {
    <<aggregate root>>
    -id: TicketId
    -title: Title
    -status: Status
    -events: TicketEvent[]
    +changeStatus(to, by) void
    +pullEvents() DomainEvent[]
  }
  class Title {
    <<value>>
    -value: string
    +of(raw) Title
  }
  class TicketId {
    <<value>>
    -value: number
  }
  class TicketEvent {
    +from: Status
    +to: Status
    +at: Date
  }
  class TicketRepository {
    <<interface>>
    +save(ticket) void
    +byId(id) Ticket
  }
  Ticket "1" *-- "1" Title
  Ticket "1" *-- "1" TicketId
  Ticket "1" *-- "0..*" TicketEvent : só muda pela raiz
  TicketRepository ..> Ticket : salva o agregado inteiro
  style Ticket fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Title fill:#fef9c3,stroke:#a16207,color:#422006
  style TicketId fill:#fef9c3,stroke:#a16207,color:#422006
  style TicketEvent fill:#bbf7d0,stroke:#15803d,color:#052e16
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
```

## Na prática

```text
src/modules/
├── atendimento/   domain/ application/ infra/ index.ts  ← só o index.ts é público
├── identidade/    domain/ application/ infra/ index.ts
└── conhecimento/  domain/ application/ infra/ index.ts
```

```ts
// Value object: título válido por construção.
export class Title {
  private constructor(readonly value: string) {}
  static of(raw: string) {
    const value = raw.trim();
    if (value.length < 1 || value.length > 80) throw new InvalidTitle(raw);
    return new Title(value);
  }
}
```

1. Escreva um glossário curto do domínio e use os termos no código.
2. Um módulo só conversa com outro pelo `index.ts` público ou por eventos. Nunca importe o `infra/` de outro módulo.
3. Um agregado por transação; entre agregados, use eventos.
4. Referencie outros agregados por **id**, não por objeto.

> [!DICA]
> Se um dia um módulo precisar escalar sozinho, o monólito modular vira microsserviço com pouco esforço, porque a fronteira já existe.

> [!ATENCAO]
> DDD completo (agregados, eventos, contextos) num CRUD de 3 tabelas é cerimônia sem retorno. Use onde a regra de negócio é rica.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-ddd-monolito/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-ddd-monolito
```

## Erros comuns

- Começar por microsserviços antes de conhecer as fronteiras.
- Módulos que importam o banco uns dos outros.
- Agregado gigante que trava tudo numa transação.
- Nomes técnicos (`DataManager`) no lugar dos termos do negócio.

## Teste-se

1. O que é um contexto delimitado?
2. Por que um agregado é alterado só pela raiz?
3. Que vantagem o monólito modular tem sobre microsserviços no início?

## Para registrar no seu resumo

- Linguagem do negócio no código.
- Contextos com fronteira; agregado protege regras pela raiz.
- Monólito modular primeiro; separar só quando medir a necessidade.

## Gabarito

1. Uma parte do sistema com modelo e linguagem próprios (Atendimento, Identidade), com fronteira clara em relação às outras.
2. Para as regras e invariantes do grupo serem verificadas num lugar só; ninguém altera um evento do chamado por fora.
3. Fronteiras entre módulos sem custo de rede, deploy separado e consistência distribuída; dá para separar depois, quando medir a necessidade.
