# Evoluir um módulo em NestJS e preservar o contrato

> **Pergunta central:** o que muda quando a API sai do Express para o NestJS, e como provo que o cliente não percebeu?

## Ideia central

NestJS organiza a API em **módulos**, cada um com **controllers** (HTTP), **providers/services** (regras) e **injeção de dependência** feita pelo framework. É o mesmo desenho em camadas do TicketAtlas, com convenções e decorators. O que *não* pode mudar é o **contrato HTTP**: mesmas rotas, status e formato de resposta. A prova é rodar o mesmo `http.test.ts` contra a versão Nest.

## Modelo mental

```mermaid
classDiagram
  direction LR
  class TicketsModule {
    <<module>>
  }
  class TicketsController {
    <<controller>>
    +list(status?)
    +create(body)
    +changeStatus(id, body)
  }
  class TicketsService {
    <<injectable>>
    +open(input)
    +list(status?)
    +changeStatus(id, to)
  }
  class TicketRepository {
    <<interface>>
  }
  TicketsModule *-- TicketsController
  TicketsModule *-- TicketsService
  TicketsController --> TicketsService : injeta
  TicketsService --> TicketRepository : injeta
  style TicketsModule fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
```

| Express | NestJS |
|---|---|
| `router.post("/tickets", handler)` | `@Post()` num `@Controller("tickets")` |
| criar o serviço à mão e passar | `@Injectable()` + provider no módulo |
| validação manual / Zod | `ValidationPipe` com DTO ou pipe Zod |
| middleware de erro | exception filters (`HttpException`) |

## Na prática

```sh
npm install -g @nestjs/cli
nest new ticketatlas-nest
cd ticketatlas-nest
nest generate module tickets
nest generate controller tickets
nest generate service tickets
```

```ts
@Controller("tickets")
export class TicketsController {
  constructor(private readonly tickets: TicketsService) {}

  @Post()
  @HttpCode(201)
  create(@Body() body: unknown) {
    const draft = parseTicketInput(body);            // reaproveite o domínio
    if (!draft) throw new BadRequestException("Título inválido");
    return this.tickets.open(draft);
  }

  @Patch(":id/status")
  changeStatus(@Param("id", ParseIntPipe) id: number, @Body() body: { status: Status }) {
    return this.tickets.changeStatus(id, body.status); // lança ConflictException em transição recusada
  }
}
```

1. Copie o **domínio** como está: ele não depende de framework.
2. Recrie as rotas mantendo status e corpo de erro (`{ error }`, se esse era o contrato).
3. Rode o `http.test.ts` antigo apontando para a porta do Nest.
4. Anote o que ficou melhor e o que ficou mais complexo.

> [!DICA]
> O formato de erro padrão do Nest (`{ statusCode, message, error }`) é diferente do seu. Ajuste com um exception filter, senão o front quebra, e é exatamente isso que o teste de contrato deve detectar.

> [!ATENCAO]
> Migrar tudo de uma vez esconde regressões. Migre um módulo (`tickets`), prove o contrato e só então continue.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f26/f26-nest/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-nest
```

## Erros comuns

- Reescrever as regras junto com o framework.
- Aceitar o formato de erro padrão e quebrar o cliente.
- Decorators de validação sem `ValidationPipe` global (não validam nada).
- Sem teste de contrato, achar que "está igual".

## Teste-se

1. Qual parte do TicketAtlas não deveria mudar na migração?
2. O que a injeção de dependência do Nest substitui?
3. Como o teste de contrato prova que o cliente não percebeu a troca?

## Para registrar no seu resumo

- Módulo = controller + service + providers.
- Domínio reaproveitado; contrato HTTP preservado.
- Mesmo teste HTTP nas duas versões.

## Gabarito

1. O domínio (regras e tipos) e o contrato HTTP: rotas, status e formato de resposta e de erro.
2. Criar e passar as dependências à mão (`new Service(new Repo())`); o container do Nest monta e injeta.
3. O mesmo `http.test.ts` passa contra a versão Nest, inclusive nos formatos de erro.
