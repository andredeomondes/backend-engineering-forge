# Rotas de chamados em TypeScript e Express

> **Pergunta central:** como levo o fluxo do `ts-09` para um servidor Express sem misturar HTTP com regra de negócio?

## Ideia central

Express recebe a requisição, passa por **middlewares** (JSON, log, autenticação) e chega a um **handler** de rota. O handler deve ser fino: lê a entrada, chama o serviço, traduz o resultado em status HTTP. A regra ("só `open → in_progress`") fica no domínio, que não sabe que Express existe. Assim o mesmo domínio serve para teste, CLI ou outro framework.

## Modelo mental

```mermaid
flowchart LR
  Req[HTTP request] --> MW1[express.json] --> MW2[log] --> H[handler da rota]
  H --> S[TicketService]
  S --> D[domínio: canChangeStatus]
  S --> Repo[(repositório)]
  H --> Res[status + JSON]
  H -. erro .-> EH[middleware de erro → 4xx/5xx]
```

| Método e rota | Sucesso | Falhas |
|---|---|---|
| `GET /tickets?status=` | 200 lista | 400 status inválido |
| `POST /tickets` | 201 chamado | 400 título inválido |
| `GET /tickets/:id` | 200 chamado | 404 |
| `PATCH /tickets/:id/status` | 200 chamado | 404, 409 transição recusada |

## Na prática

```sh
npm install express
npm install -D @types/express
```

```ts
// src/http/routes.ts
import { Router } from "express";
import type { TicketService } from "../services/ticket-service.ts";

export function ticketRoutes(service: TicketService) {
  const router = Router();
  router.post("/tickets", async (req, res, next) => {
    try {
      const result = await service.open(req.body);       // body chega como unknown
      if (!result.ok) return res.status(400).json({ error: result.error });
      res.status(201).json(result.ticket);
    } catch (error) { next(error); }
  });
  return router;
}
```

```ts
// src/server.ts
const app = express();
app.use(express.json({ limit: "10kb" }));
app.use(ticketRoutes(createTicketService(new InMemoryTicketRepository())));
app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.error(error);          // o detalhe fica no log, não na resposta
  const message = { 400: "JSON inválido", 413: "Corpo grande demais" }[status];
  res.status(status).json({ error: message ?? (status === 500 ? "Erro interno" : "Requisição inválida") });
});
app.listen(3000);
```

1. **Injete dependências** (o serviço recebe o repositório): o teste troca por memória.
2. Respostas de erro com o mesmo formato (`{ error: string }`). O `express.json` já marca JSON malformado com `status` 400 e corpo grande com 413: respeite esse valor.
3. `409 Conflict` para transição de status recusada: a requisição é válida, mas o estado atual não permite.
4. Teste HTTP com `fetch` contra o servidor numa porta livre, ou com `supertest`.

> [!DICA]
> Rode o `http.test.ts` do marco 1 contra o Express. Se o contrato não mudou, os mesmos testes devem passar sem alteração.

> [!ATENCAO]
> Erro não tratado numa rota `async` pode derrubar o processo em versões antigas do Express. Use `try/catch` + `next(error)` ou Express 5, que repassa a rejeição.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f45/f26-express-http/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-express-http
```

## Erros comuns

- Regra de negócio dentro do handler.
- `res.json` duas vezes no mesmo fluxo.
- Confiar em `req.body` sem validar.
- 500 para erro do cliente (deveria ser 4xx), inclusive JSON malformado.

## Teste-se

1. O que fica no handler e o que fica no serviço?
2. Por que 409 e não 400 para uma transição recusada?
3. Como o mesmo teste HTTP prova que a migração não quebrou o contrato?

## Para registrar no seu resumo

- Middleware → handler fino → serviço → domínio.
- Dependências injetadas.
- Status HTTP que descreve o problema.

## Gabarito

1. O handler lê a requisição, valida e traduz o resultado em status HTTP. O serviço contém a regra de negócio, sem saber de HTTP.
2. O pedido é válido em formato; o que impede é o estado atual do recurso, que conflita com a transição pedida.
3. Os mesmos casos de entrada e saída passam contra o servidor novo; se nada no contrato mudou, o cliente não percebe.
