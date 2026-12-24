# Laboratório NestJS: identidade por serviço e REST/gRPC

> **Pergunta central:** quando um serviço chama outro, como o chamado sabe quem está chamando, e quando usar REST ou gRPC entre eles?

## Ideia central

Entre usuário e API, quem se identifica é a pessoa (sessão, JWT). Entre serviços, quem se identifica é o **serviço**: o worker de resumo chamando a API de chamados precisa provar que é ele, e só pode fazer o que lhe cabe. As formas comuns são **token de serviço** (JWT assinado com escopos, emitido por credenciais do serviço) e **mTLS** (certificado de cada lado). Para o formato da conversa: **REST/JSON** é simples e fácil de depurar; **gRPC** usa contrato em `.proto`, binário e tipado, com streaming, e é melhor para chamadas internas de alto volume.

## Modelo mental

```mermaid
sequenceDiagram
  participant W as summary-worker
  participant IdP as Emissor de tokens
  participant API as tickets-api
  W->>IdP: client_credentials (id + segredo do serviço)
  IdP-->>W: JWT { sub: summary-worker, scope: tickets:read tickets:summary:write }
  W->>API: GET /tickets/7 · Authorization: Bearer JWT
  API->>API: valida assinatura, emissor, expiração e escopo
  API-->>W: 200
  W->>API: DELETE /tickets/7
  API-->>W: 403 (escopo não permite)
```

```mermaid
classDiagram
  direction LR
  class ServiceIdentity {
    +serviceId: string
    +scopes: string[]
    +expiresAt: Date
  }
  class ServiceAuthGuard {
    <<service>>
    -verifier: TokenVerifier
    +canActivate(context) boolean
  }
  class TokenVerifier {
    <<interface>>
    +verify(token) ServiceIdentity
  }
  class TicketsGrpcController {
    <<controller>>
    +getTicket(request) TicketReply
  }
  ServiceAuthGuard "1" --> "1" TokenVerifier
  TokenVerifier ..> ServiceIdentity : produz
  TicketsGrpcController ..> ServiceAuthGuard : protegido por
  style ServiceIdentity fill:#bbf7d0,stroke:#15803d,color:#052e16
  style ServiceAuthGuard fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TokenVerifier fill:#e5e7eb,stroke:#4b5563,color:#111827
  style TicketsGrpcController fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

| | REST/JSON | gRPC |
|---|---|---|
| Contrato | OpenAPI (opcional) | `.proto` obrigatório |
| Formato | texto | binário (protobuf) |
| Ferramentas | curl, navegador | grpcurl, clientes gerados |
| Bom para | APIs públicas e front | chamadas internas frequentes, streaming |

## Na prática

```proto
// tickets.proto
syntax = "proto3";
package tickets;
service Tickets { rpc GetTicket (GetTicketRequest) returns (Ticket); }
message GetTicketRequest { int32 id = 1; }
message Ticket { int32 id = 1; string title = 2; string status = 3; }
```

```sh
npm install @nestjs/microservices @grpc/grpc-js @grpc/proto-loader
grpcurl -plaintext -d '{"id": 7}' localhost:5000 tickets.Tickets/GetTicket
```

```ts
@Injectable()
export class ServiceAuthGuard implements CanActivate {
  constructor(private verifier: TokenVerifier, private reflector: Reflector) {}
  async canActivate(context: ExecutionContext) {
    const needed = this.reflector.get<string>("scope", context.getHandler());
    const identity = await this.verifier.verify(extractBearer(context));
    return identity.scopes.includes(needed);
  }
}
```

1. Cada serviço tem a própria credencial e só os escopos de que precisa.
2. Tokens de serviço curtos (minutos) e renovados automaticamente.
3. REST para o que o front e terceiros usam; gRPC para tráfego interno pesado, se medir ganho.

> [!DICA]
> Comece com REST e token de serviço. Adote gRPC quando houver muitas chamadas internas ou necessidade de streaming, não antes.

> [!ATENCAO]
> "Está na rede interna, então é confiável" é como incidentes se espalham. Cada serviço verifica quem chama.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f48/f07-service-identity/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-service-identity
```

## Erros comuns

- Serviços chamando uns aos outros sem autenticação.
- Um segredo compartilhado por todos os serviços.
- Token de serviço com acesso total.
- gRPC por moda, sem medir.

## Teste-se

1. Qual a diferença entre identidade de usuário e de serviço?
2. Para que servem os escopos no token?
3. Quando gRPC compensa?

## Para registrar no seu resumo

- Serviço se identifica com credencial própria e escopos mínimos.
- REST para fora; gRPC para dentro, se medir ganho.
- Rede interna não é confiança automática.

## Gabarito

1. Usuário é uma pessoa autenticada por sessão ou login; serviço é um programa autenticado por credencial própria (client credentials ou certificado), sem pessoa envolvida.
2. Limitar o que aquele token pode fazer (ler chamados, gravar resumo), para um serviço invadido não poder tudo.
3. Em chamadas internas frequentes, com contrato estável, onde desempenho, tipagem forte ou streaming bidirecional fazem diferença medida.
