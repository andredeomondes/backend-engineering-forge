# Injeção de dependência: container, escopos e testes com mocks

> **Pergunta central:** por que não criar as dependências com `new` dentro da classe, e como isso facilita os testes?

## Ideia central

**Injeção de dependência (DI)** é receber de fora aquilo de que a classe precisa, em vez de criá-lo dentro. Quem monta as peças é o **container** (no NestJS, o próprio framework). A classe depende de uma **abstração** (interface ou token), e o container decide qual implementação entregar: memória no teste, Postgres em produção. Você já fez DI à mão no TicketAtlas ao passar o repositório para `createTicketService(repo)`. O container só automatiza isso.

## Modelo mental (UML)

```mermaid
classDiagram
  direction LR
  class TicketsService {
    -repo: TicketRepository
    -clock: Clock
    +open(draft) Ticket
  }
  class TicketRepository {
    <<interface>>
    +create(draft) Ticket
  }
  class PostgresTicketRepository {
    -pool: Pool
    +create(draft) Ticket
  }
  class FakeTicketRepository {
    -items: Ticket[]
    +create(draft) Ticket
  }
  class Clock {
    <<interface>>
    +now() Date
  }
  class Container {
    <<module>>
    +resolve(token) object
  }
  TicketsService "1" --> "1" TicketRepository : depende da abstração
  TicketsService "1" --> "1" Clock
  TicketRepository <|.. PostgresTicketRepository : produção
  TicketRepository <|.. FakeTicketRepository : testes
  Container ..> TicketsService : monta e injeta
  style TicketsService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style PostgresTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style FakeTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style Clock fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Container fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

| Escopo no Nest | Quantas instâncias | Use para |
|---|---|---|
| `DEFAULT` (singleton) | uma para a aplicação toda | services sem estado por requisição |
| `REQUEST` | uma por requisição | dados do usuário da requisição (cuidado: mais lento) |
| `TRANSIENT` | uma por quem injeta | objetos leves e sem estado compartilhado |

## Na prática

```ts
export const TICKET_REPOSITORY = Symbol("TICKET_REPOSITORY");

@Injectable()
export class TicketsService {
  constructor(@Inject(TICKET_REPOSITORY) private readonly repo: TicketRepository) {}
}

// Teste: troca a implementação sem tocar no service.
const moduleRef = await Test.createTestingModule({
  providers: [TicketsService, { provide: TICKET_REPOSITORY, useClass: FakeTicketRepository }],
}).compile();
const service = moduleRef.get(TicketsService);
```

1. Dependa de interfaces (ou tokens) para o que fala com o mundo de fora: banco, relógio, LLM, e-mail.
2. Use `useClass`, `useValue` ou `useFactory` para escolher a implementação.
3. Nos testes, substitua por um *fake* com comportamento simples e previsível. Um *mock* só verifica chamadas; prefira fakes para regra de negócio.
4. Mantenha o escopo padrão (singleton) salvo motivo forte.

> [!DICA]
> Um relógio injetado (`Clock`) torna testável qualquer regra com data, como "sessão expira em 30 min", sem `setTimeout` nem esperar.

> [!ATENCAO]
> Dependência circular (A injeta B, B injeta A) é sinal de responsabilidade mal dividida. Resolva extraindo a parte comum, não com `forwardRef` por padrão.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f44/f09-di-vs-spring/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f09-di-vs-spring
```

## Erros comuns

- `new PostgresTicketRepository()` dentro do service.
- Mockar tudo e testar só "chamou o método X".
- Escopo `REQUEST` sem necessidade.
- Interfaces para coisas que nunca terão duas implementações.

## Teste-se

1. Que problema a DI resolve nos testes?
2. Qual a diferença entre um fake e um mock?
3. Por que o escopo padrão é singleton?

## Para registrar no seu resumo

- Receba dependências, não as crie.
- Abstração para o que é externo; implementação escolhida pelo container.
- Fakes nos testes; singleton por padrão.

## Gabarito

1. Permite trocar banco, relógio ou provedor por versões falsas sem mudar a classe testada.
2. Fake é uma implementação simples que funciona (repositório em memória); mock só registra e verifica chamadas.
3. Porque a maioria dos services não guarda estado por requisição; uma instância só é mais rápida e simples.
