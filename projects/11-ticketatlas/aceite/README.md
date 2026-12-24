# Testes de aceite do TicketAtlas

São os exercícios de cada etapa do projeto. Eles não olham o seu código: conversam com a API por
HTTP, como um usuário faria. No começo todos falham, e cada parte pronta deixa alguns verdes.

```sh
BASE_URL=http://localhost:3000 \
AUTH_REQUESTER="Bearer ..." AUTH_OTHER="Bearer ..." \
AUTH_AGENT="Bearer ..." AUTH_MANAGER="Bearer ..." \
node --test projects/11-ticketatlas/aceite/etapa-1.test.ts
```

No PowerShell, use `$env:BASE_URL="http://localhost:3000"` antes do comando, e o mesmo para as
outras variáveis. Se preferir, grave tudo em um arquivo `.env` seu e rode com
`node --env-file=caminho/.env --test ...`.

Você escolheu cookie em vez de token? Use `sid=...` como valor: sem a palavra `Bearer`, o teste
envia no cabeçalho `Cookie`.

| Arquivo | Item da trilha | O que cobra |
|---|---|---|
| `etapa-1.test.ts` | 1.7 e 1.8 | contrato, papéis, disputa entre dois atendentes, paginação e saúde |
| `etapa-2.test.ts` | 2.6 | o chamado abre sem esperar a IA, e o resumo sai depois |
| `etapa-3.test.ts` | 3.7 | fonte, abstenção e guia proibido |
| `etapa-4-estornos.test.ts` | 4.4 | uma vez só, limite do pedido e papel |
| `etapa-4-agente.test.ts` | 4.3 | proposta não executa, e a aprovação vale só para o que foi visto |

## Pessoas do teste

Crie quatro usuários fictícios: `REQUESTER` e `OTHER` são solicitantes, `AGENT` é atendente e
`MANAGER` é gestor.

## Contrato

As rotas da Etapa 1 estão no [guia do projeto](../README.md). As que entram depois:

| Rota | Quem | Sucesso | Recusas |
|---|---|---|---|
| `GET /tickets/:id` | dono ou atendente | chamado com `summary: { status, text, suggestedPriority }` | 404 |
| `POST /answers` com `{ question }` | os dois | 200 com `{ answer, citations: [{ guide, quote }], abstained }` | 400 |
| `POST /orders` com `{ totalCents }` | gestor | 201 com `{ id, totalCents, refundedCents }` | 400, 403 |
| `GET /orders/:id` | atendente e gestor | 200 com o mesmo corpo | 404 |
| `POST /orders/:id/refunds` com `{ amountCents }` e o cabeçalho `Idempotency-Key` | atendente até o limite dele, gestor acima | 201 com `{ id, amountCents }` | 400, 403, 409 |
| `POST /proposals` com `{ tool, args }` | atendente ou agente em nome dele | 201 com `{ id, status, args, argsHash, expiresAt }` | 400 |
| `GET /proposals/:id` | atendente e gestor | 200 com o mesmo corpo | 404 |
| `POST /proposals/:id/approve` com `{ argsHash }` | quem **não** propôs | 200 com `status: "executed"` | 403, 409 |

Repetir a mesma `Idempotency-Key` com o mesmo valor devolve o mesmo estorno. Com outro valor, 409.

```mermaid
flowchart LR
  T[Teste de aceite] -->|HTTP| A[Sua API]
  A --> P[(PostgreSQL)]
  A --> W[Worker]
  T -. não vê .-> P
```
