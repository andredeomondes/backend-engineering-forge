# Módulos, controllers e providers (NestJS)

> **Pergunta central:** como o NestJS organiza uma API em peças que se encaixam, e onde fica cada responsabilidade?

## Ideia central

O NestJS divide a aplicação em **módulos**. Cada módulo agrupa uma funcionalidade (chamados, usuários) e declara três coisas: **controllers** recebem HTTP e devolvem respostas; **providers** (em geral *services*) guardam a lógica e o acesso a dados; **imports/exports** dizem o que o módulo usa de outros e o que oferece. O framework monta tudo sozinho com **injeção de dependência**: você declara no construtor o que precisa e ele entrega a instância. É o mesmo desenho em camadas do TicketAtlas (rota → serviço → repositório), só que com convenções e decorators.

## Modelo mental (UML)

```mermaid
classDiagram
  direction LR
  class AppModule {
    <<module>>
    +imports: Module[]
  }
  class TicketsModule {
    <<module>>
    +controllers: TicketsController[]
    +providers: TicketsService[]
    +exports: TicketsService[]
  }
  class TicketsController {
    <<controller>>
    -tickets: TicketsService
    +list(status) Ticket[]
    +create(body) Ticket
  }
  class TicketsService {
    <<injectable>>
    -repo: TicketRepository
    +open(draft) Ticket
    +list(status) Ticket[]
  }
  class TicketRepository {
    <<interface>>
    +create(draft) Ticket
    +list(status) Ticket[]
  }
  class Ticket {
    +id: number
    +title: string
    +status: Status
  }
  AppModule "1" *-- "1..*" TicketsModule : importa
  TicketsModule "1" *-- "1..*" TicketsController
  TicketsModule "1" *-- "1..*" TicketsService
  TicketsController "1" --> "1" TicketsService : injeta
  TicketsService "1" --> "1" TicketRepository : injeta
  TicketsService ..> Ticket : devolve
  style AppModule fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsModule fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Ticket fill:#bbf7d0,stroke:#15803d,color:#052e16
```

## Na prática

```sh
npm install -g @nestjs/cli
nest new ticketatlas-nest
cd ticketatlas-nest
nest g module tickets
nest g controller tickets
nest g service tickets
npm run start:dev
```

```ts
// tickets.module.ts
@Module({
  controllers: [TicketsController],
  providers: [TicketsService, { provide: TICKET_REPOSITORY, useClass: InMemoryTicketRepository }],
  exports: [TicketsService],
})
export class TicketsModule {}

// tickets.controller.ts
@Controller("tickets")
export class TicketsController {
  constructor(private readonly tickets: TicketsService) {}

  @Get()
  list(@Query("status") status?: Status) {
    return this.tickets.list(status);
  }

  @Post()
  create(@Body() body: CreateTicketDto) {
    return this.tickets.open(body);
  }
}
```

1. Um módulo por funcionalidade (`tickets`, `users`, `auth`), não por tipo técnico.
2. Controller fino: lê a requisição e chama o service. Nenhuma regra de negócio aqui.
3. Service com a regra; recebe o repositório pelo construtor.
4. Exporte do módulo só o que outros módulos precisam usar.

> [!DICA]
> Compare com o seu `server.ts` do `ts-09`: o `if (method === "POST" && path === "/tickets")` virou `@Post()` num `@Controller("tickets")`. O resto do desenho é o mesmo.

> [!ATENCAO]
> Se o Nest disser "Nest can't resolve dependencies of TicketsService", o provider pedido no construtor não está em `providers` do módulo nem foi importado de outro módulo que o exporte.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f44/f09-modulos-providers/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f09-modulos-providers
```

## Erros comuns

- Colocar regra de negócio no controller.
- Um módulo gigante com tudo dentro.
- Esquecer de exportar o service e tentar usá-lo em outro módulo.
- Instanciar o service com `new` em vez de deixar o Nest injetar.

## Teste-se

1. Qual a diferença entre controller e provider?
2. O que `exports` permite que `providers` sozinho não permite?
3. Onde fica a regra "só `open → in_progress`"?

## Para registrar no seu resumo

- Módulo = controllers + providers + imports/exports.
- Controller fino, service com regra, repositório por interface.
- O Nest monta o grafo de dependências pelos construtores.

## Gabarito

1. Controller recebe HTTP e chama o service; provider (o service) contém a regra e pode ser injetado.
2. Permite que outros módulos que importam este usem o provider; sem `exports`, ele fica privado ao módulo.
3. No service ou no domínio, nunca no controller.
