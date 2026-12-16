# Simular falha e recuperar sem duplicar ações

> **Pergunta central:** se a rede cai no meio do envio, como a pessoa tenta de novo sem abrir o mesmo chamado duas vezes?

## Ideia central

Quando um `POST` falha por rede, o cliente não sabe se o servidor **recebeu ou não**. Se reenviar, pode duplicar. A solução tem duas partes. No **cliente**: desabilitar o botão durante o envio e gerar uma **chave de idempotência** por tentativa de criação, reaproveitada nos reenvios. No **servidor**: guardar a chave e, se ela chegar de novo, devolver a mesma resposta em vez de criar outro registro. Leituras (`GET`) podem ser repetidas à vontade; escritas precisam desse cuidado.

## Modelo mental

```mermaid
sequenceDiagram
  participant W as Formulário
  participant API
  participant DB as Postgres
  W->>API: POST /tickets · Idempotency-Key: k-81
  API->>DB: INSERT ticket + chave k-81
  API--xW: resposta perdida (rede caiu)
  W->>W: mostra "Falhou ao confirmar. Tentar de novo"
  W->>API: POST /tickets · Idempotency-Key: k-81 (mesma)
  API->>DB: chave k-81 já existe
  API-->>W: 201 com o MESMO chamado
```

```mermaid
erDiagram
  TICKETS ||--o| IDEMPOTENCY_KEYS : "criado por"
  TICKETS {
    int id PK
    text title
    text status
  }
  IDEMPOTENCY_KEYS {
    text key PK
    int user_id
    int ticket_id FK
    text request_hash "mesmo corpo?"
    int response_status
    timestamptz created_at
  }
```

## Na prática

```tsx
function TicketForm() {
  const [key] = useState(() => crypto.randomUUID());       // uma chave por formulário
  const create = useMutation({
    mutationFn: (title: string) => api.create(title, { headers: { "Idempotency-Key": key } }),
    retry: 2,                                              // reenvio usa a mesma chave
  });
  return <button disabled={create.isPending}>{create.isPending ? "Enviando…" : "Abrir chamado"}</button>;
}
```

```ts
// Servidor: mesma chave + mesmo usuário → mesma resposta.
const existing = await repo.findIdempotency(key, user.id);
if (existing) {
  if (existing.requestHash !== hash(req.body)) return res.status(422).json({ error: "Chave reutilizada com outro conteúdo" });
  return res.status(existing.responseStatus).json(await repo.ticket(existing.ticketId));
}
```

Simule:

```text
DevTools › Rede › Offline depois de clicar · ou atraso de 10 s + recarregar
```

1. Botão desabilitado enquanto envia.
2. Uma chave por intenção de criar, reaproveitada nos reenvios.
3. Servidor guarda a chave numa transação com o registro criado.
4. Teste: dois envios com a mesma chave → um chamado.

> [!DICA]
> Pagamentos (Stripe e outros) usam exatamente esse cabeçalho. É o mesmo padrão do consumidor idempotente, agora do lado HTTP.

> [!ATENCAO]
> Gerar uma chave nova a cada clique anula a proteção: cada reenvio vira um pedido diferente.

## Erros comuns

- Botão ativo durante o envio.
- Chave nova em cada tentativa.
- Servidor que ignora a chave.
- Retry automático em `POST` sem idempotência.

## Teste-se

1. Por que o cliente não sabe se o `POST` falhou de verdade?
2. Por que a chave precisa ser a mesma nos reenvios?
3. O que o servidor faz com uma chave repetida e corpo diferente?

## Para registrar no seu resumo

- Escrita com chave de idempotência; leitura repete livre.
- Mesma chave = mesma resposta.
- Simule a queda e teste a duplicata.

## Gabarito

1. A falha pode ter acontecido antes ou depois de o servidor gravar; o cliente só sabe que não recebeu a resposta.
2. Porque é ela que permite ao servidor reconhecer o reenvio como o mesmo pedido; chave nova vira pedido novo e duplica.
3. Recusa com 422 (ou 409), avisando que a chave foi reutilizada com conteúdo diferente.
