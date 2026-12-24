# Testes de serviço no NestJS

> **Pergunta central:** como testo a regra de um service do NestJS sem subir o servidor nem o banco?

## Ideia central

O service é onde mora a regra, então é ali que os testes rendem mais. O NestJS tem o `Test.createTestingModule`, que monta um módulo só com o que o teste precisa e permite **trocar providers** por versões falsas. Assim o teste fica rápido (milissegundos), determinístico e focado no comportamento. Testes que passam pelo HTTP (e2e) ficam em menor número e provam o contrato.

## Modelo mental (UML)

```mermaid
classDiagram
  direction LR
  class TicketsServiceSpec {
    <<service>>
    -service: TicketsService
    -repo: FakeTicketRepository
    +beforeEach() void
    +rejectsOpenToClosed() void
  }
  class TicketsService {
    <<service>>
    -repo: TicketRepository
    +changeStatus(id, to) Ticket
  }
  class TicketRepository {
    <<interface>>
    +findById(id) Ticket
    +updateStatus(id, status) Ticket
  }
  class FakeTicketRepository {
    -items: Ticket[]
    +findById(id) Ticket
    +updateStatus(id, status) Ticket
  }
  class TestingModule {
    <<module>>
    +get(token) object
  }
  TicketsServiceSpec ..> TestingModule : monta
  TestingModule ..> TicketsService : cria
  TicketsService "1" --> "1" TicketRepository
  TicketRepository <|.. FakeTicketRepository : no teste
  style TicketsServiceSpec fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style FakeTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TestingModule fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

| Tipo | O que prova | Quantidade |
|---|---|---|
| Unidade do service | regras e transições | muitos |
| Integração com banco | SQL, constraints, transação | alguns |
| e2e (HTTP) | rotas, status, validação, formato do erro | poucos |

## Na prática

```ts
describe("TicketsService", () => {
  let service: TicketsService;
  let repo: FakeTicketRepository;

  beforeEach(async () => {
    repo = new FakeTicketRepository([{ id: 1, title: "Impressora", status: "open" }]);
    const moduleRef = await Test.createTestingModule({
      providers: [TicketsService, { provide: TICKET_REPOSITORY, useValue: repo }],
    }).compile();
    service = moduleRef.get(TicketsService);
  });

  it("recusa open → closed", async () => {
    await expect(service.changeStatus(1, "closed")).rejects.toBeInstanceOf(ConflictException);
    expect((await repo.findById(1)).status).toBe("open");   // nada mudou
  });

  it("aceita open → in_progress", async () => {
    expect((await service.changeStatus(1, "in_progress")).status).toBe("in_progress");
  });
});
```

e2e com o app inteiro:

```ts
const app = (await Test.createTestingModule({ imports: [AppModule] }).compile()).createNestApplication();
await app.init();
await request(app.getHttpServer()).post("/tickets").send({ title: "" }).expect(400);
```

1. Um teste por regra, com nome que descreve o comportamento.
2. Verifique também o que **não** pode mudar (o status continua `open` após a recusa).
3. Fake com estado simples > mock que só confere chamadas.
4. e2e só para o contrato: status, validação e formato do erro.

> [!DICA]
> Os testes do `ts-09` viram os testes do service quase sem mudança. Se não virarem, a regra ficou presa no controller.

> [!ATENCAO]
> `jest.mock` de módulo inteiro esconde acoplamento. Se precisa mockar meio mundo para testar uma regra, a classe está fazendo coisa demais.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f44/f09-testes-nest/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f09-testes-nest
```

## Erros comuns

- Testar o service subindo HTTP e banco.
- Só testar o caminho feliz.
- Assert em detalhe interno (quantas vezes chamou `save`).
- Testes que dependem da ordem de execução.

## Teste-se

1. O que `createTestingModule` permite trocar?
2. Por que um fake costuma ser melhor que um mock aqui?
3. Que teste pertence ao e2e e não ao de service?

## Para registrar no seu resumo

- Regra no service, testada com fakes.
- Poucos e2e para o contrato HTTP.
- Teste também o que deve continuar igual.

## Gabarito

1. Qualquer provider: repositório, cliente de fila, relógio, por um fake ou valor (`useValue`, `useClass`).
2. O fake se comporta como o real (guarda e devolve dados), então o teste verifica o resultado e não detalhes de chamadas.
3. Validação do corpo (400), rotas, autenticação e o formato final da resposta e do erro.
