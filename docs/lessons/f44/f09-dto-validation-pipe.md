# DTOs e ValidationPipe

> **Pergunta central:** como garanto que só dados válidos entram no service, sem repetir `if` de validação em cada rota?

## Ideia central

Um **DTO** (Data Transfer Object) descreve a forma do dado que atravessa a fronteira HTTP: o que o cliente pode mandar e o que a API devolve. No NestJS, um **pipe** roda antes do handler. O `ValidationPipe` transforma o corpo (`unknown`) numa instância do DTO e o valida. Se falhar, responde **400** com a lista de erros, e o handler nem é chamado. É o `parseTicketInput` do `ts-09` transformado em regra declarativa.

## Modelo mental (UML)

```mermaid
classDiagram
  direction LR
  class CreateTicketDto {
    <<value>>
    +title: string
  }
  class ChangeStatusDto {
    <<value>>
    +status: Status
  }
  class TicketResponseDto {
    <<value>>
    +id: number
    +title: string
    +status: Status
  }
  class ValidationPipe {
    <<service>>
    +whitelist: boolean
    +forbidNonWhitelisted: boolean
    +transform(value, metadata) object
  }
  class TicketsController {
    <<controller>>
    +create(dto) TicketResponseDto
    +changeStatus(id, dto) TicketResponseDto
  }
  ValidationPipe ..> CreateTicketDto : valida
  ValidationPipe ..> ChangeStatusDto : valida
  TicketsController ..> CreateTicketDto : recebe
  TicketsController ..> TicketResponseDto : devolve
  style CreateTicketDto fill:#fef9c3,stroke:#a16207,color:#422006
  style ChangeStatusDto fill:#fef9c3,stroke:#a16207,color:#422006
  style TicketResponseDto fill:#fef9c3,stroke:#a16207,color:#422006
  style ValidationPipe fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketsController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

```mermaid
sequenceDiagram
  participant C as Cliente
  participant P as ValidationPipe
  participant H as Controller
  C->>P: POST /tickets {"title":"", "admin":true}
  P->>P: whitelist remove "admin", valida title
  P-->>C: 400 ["title must be longer than or equal to 1 characters"]
  Note over H: o handler não roda
```

## Na prática

```sh
npm install class-validator class-transformer
```

```ts
export class CreateTicketDto {
  @IsString()
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @Length(1, 80)
  title!: string;
}

// main.ts: vale para todas as rotas
app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
```

Alternativa com **Zod** (o mesmo schema do front):

```ts
@Injectable()
export class ZodPipe<T> implements PipeTransform {
  constructor(private schema: z.ZodType<T>) {}
  transform(value: unknown): T {
    const parsed = this.schema.safeParse(value);
    if (!parsed.success) throw new BadRequestException(parsed.error.issues);
    return parsed.data;
  }
}
// @Body(new ZodPipe(NewTicketSchema)) body: NewTicket
```

1. `whitelist: true` descarta campos que o DTO não declara (ninguém manda `role: "admin"` escondido).
2. Um DTO de entrada e outro de saída: não devolva a entidade inteira (ex.: `passwordHash`).
3. Teste os limites: vazio, só espaços, 80 e 81 caracteres, tipo errado.

> [!DICA]
> Se o projeto já usa Zod no front (marco 5), um pacote `contracts` com os schemas evita regra duplicada e divergente.

> [!ATENCAO]
> Sem `ValidationPipe` registrado, os decorators `@IsString()` não fazem nada: o dado passa sem validação.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f44/f09-dto-validation-pipe/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f09-dto-validation-pipe
```

## Erros comuns

- Validar dentro do service com `if` espalhado.
- Esquecer `whitelist` e aceitar campos extras.
- Devolver a entidade do banco como resposta.
- Mensagem de erro que não diz qual campo falhou.

## Teste-se

1. Em que momento o pipe roda?
2. O que `whitelist` protege?
3. Por que separar DTO de entrada e de saída?

## Para registrar no seu resumo

- DTO = forma do dado na fronteira.
- `ValidationPipe` global: 400 antes do handler.
- Entrada e saída com DTOs diferentes.

## Gabarito

1. Antes do handler: transforma e valida o argumento; se falhar, responde 400 e o handler nem roda.
2. Remove campos não declarados no DTO, impedindo que o cliente mande, por exemplo, `role: "admin"` escondido.
3. Para não vazar campos internos (como `passwordHash`) e para a entrada e a saída evoluírem separadas.
