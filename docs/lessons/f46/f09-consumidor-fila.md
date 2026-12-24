# Consumidor de fila no NestJS

> **Pergunta central:** como tiro um trabalho lento de dentro da requisição e garanto que ele acontece, mesmo se algo falhar no meio?

## Ideia central

Algumas tarefas não precisam acontecer enquanto o cliente espera: gerar o resumo de um chamado com IA, mandar e-mail, sincronizar com outro sistema. A API **publica um job** numa fila e responde na hora: `201 Created` quando a rota criou algo (o chamado já existe, só o resumo fica para depois) ou `202 Accepted` quando o próprio pedido ainda será processado. Um **consumidor** (worker) pega o job depois e faz o trabalho. Se falhar, a fila tenta de novo com espera crescente (*backoff*). Se continuar falhando, o job vai para uma fila de falhas (*dead-letter*) para alguém olhar. No NestJS, isso costuma ser feito com **BullMQ** (fila sobre Redis).

## Modelo mental (UML)

```mermaid
classDiagram
  direction LR
  class TicketsService {
    <<service>>
    -queue: Queue
    +open(draft) Ticket
  }
  class Queue {
    <<service>>
    +name: string
    +add(name, data, options) Job
  }
  class Job {
    +id: string
    +name: string
    +data: SummaryJobData
    +attemptsMade: number
    +failedReason: string
  }
  class SummaryJobData {
    <<value>>
    +ticketId: number
  }
  class SummaryProcessor {
    <<service>>
    -tickets: TicketRepository
    -llm: SummaryProvider
    +process(job) void
  }
  class TicketRepository {
    <<interface>>
    +findById(id) Ticket
    +saveSummary(id, text) void
  }
  TicketsService "1" --> "1" Queue : publica
  Queue "1" *-- "0..*" Job
  Job "1" --> "1" SummaryJobData
  SummaryProcessor ..> Job : consome
  SummaryProcessor "1" --> "1" TicketRepository
  style TicketsService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style Queue fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style Job fill:#bbf7d0,stroke:#15803d,color:#052e16
  style SummaryJobData fill:#fef9c3,stroke:#a16207,color:#422006
  style SummaryProcessor fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
```

```mermaid
sequenceDiagram
  participant API as POST /tickets
  participant Q as Fila (Redis)
  participant W as SummaryProcessor
  API->>Q: add("summarize", { ticketId: 7 })
  API-->>API: 201 (não espera a IA)
  Q->>W: job 7 (tentativa 1)
  W--xQ: falha: provedor fora do ar
  Q->>W: job 7 (tentativa 2, depois da espera)
  W->>W: salva o resumo
  W-->>Q: concluído
```

## Na prática

```sh
npm install @nestjs/bullmq bullmq
docker run -d --name redis -p 6379:6379 redis:7
```

```ts
// app.module.ts
BullModule.forRoot({ connection: { host: "localhost", port: 6379 } }),
BullModule.registerQueue({ name: "summaries" }),

// tickets.service.ts — produtor
await this.queue.add("summarize", { ticketId: ticket.id }, {
  attempts: 5, backoff: { type: "exponential", delay: 1000 }, jobId: `summary-${ticket.id}`,
});

// summary.processor.ts — consumidor
@Processor("summaries")
export class SummaryProcessor extends WorkerHost {
  async process(job: Job<{ ticketId: number }>) {
    const ticket = await this.tickets.findById(job.data.ticketId);
    if (!ticket || ticket.summary) return;          // idempotente: já feito, não faz de novo
    await this.tickets.saveSummary(ticket.id, await this.llm.summarize(ticket));
  }
}
```

1. O job leva só o **id**, não o objeto inteiro: o consumidor lê o estado atual do banco.
2. `jobId` fixo evita dois jobs para o mesmo chamado. Cuidado: enquanto o job antigo estiver guardado, concluído ou com falha, um novo com o mesmo id é ignorado. Para reprocessar, use o retry do job que falhou.
3. O consumidor precisa ser **idempotente**: rodar duas vezes não pode duplicar o efeito.
4. Defina `attempts` e `backoff`; trate os jobs que esgotam as tentativas.

> [!DICA]
> Teste o consumidor chamando `process()` direto com um job falso e um provedor falso. Não precisa subir Redis para testar a regra.

> [!ATENCAO]
> Publicar o job **antes** de o chamado estar salvo no banco gera um job para um id que ainda não existe. Publique depois do commit (ou use o padrão outbox do Bloco 4).

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f46/f09-consumidor-fila/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f09-consumidor-fila
```

## Erros comuns

- Mandar o objeto inteiro no job e processar dados velhos.
- Consumidor que não aguenta rodar duas vezes.
- Sem limite de tentativas: o job fica falhando para sempre.
- Responder 201 dizendo que o resumo está pronto.

## Teste-se

1. Por que a API responde antes do trabalho terminar?
2. O que torna um consumidor idempotente?
3. O que acontece com um job que esgota as tentativas?

## Para registrar no seu resumo

- Fila = trabalho fora da requisição, com nova tentativa.
- Job leva o id; consumidor idempotente.
- `attempts`, `backoff` e destino para falhas definitivas.

## Gabarito

1. Porque o trabalho é lento ou depende de terceiros; a pessoa não precisa esperar, e a fila garante que ele acontece depois.
2. Ler o estado atual pelo id e não refazer o que já foi feito (ou registrar o job processado), para rodar duas vezes sem duplicar efeito.
3. Vai para o conjunto de jobs falhos (dead-letter) para análise e reprocesso manual.
