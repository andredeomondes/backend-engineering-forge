---
id: project-20-mini-bullmq
title: Fila de resumos
status: planned
trail: true
estimatedHours: 6
unlockAfter: null
---

# Fila de resumos

**Na trilha:** Bloco 2 · sem IA, depois do Limitador Redis.

## O que você vai construir

Uma API que aceita o pedido na hora e um worker, em outro processo, que faz o trabalho
lento. O provedor de IA é falso e falha quando você mandar. **Única novidade:** trabalho
fora da requisição.

## Tela opcional

O mini é de backend e não pede tela. Se quiser ver a ideia funcionando, siga este desenho.

![Tela opcional](../../docs/telas/mini-bullmq.png)

## Guia do projeto

### Casos de uso

```mermaid
flowchart LR
  U([Usuário]) --> P[Pedir resumo] --> A[Receber 202 e o endereço do resultado]
  U --> C[Consultar o resultado]
  O([Operador]) --> F[Ver falhas] --> R[Reprocessar]
```

### Classes do código

```mermaid
classDiagram
  direction LR
  class SummaryRequest {
    +ticketId: number
    +status: RequestStatus
    +summary: string
    +attempts: number
  }
  class RequestStatus {
    <<enumeration>>
    pending
    done
    failed
  }
  class SummaryQueue {
    <<service>>
    +enqueue(ticketId) void
    +retry(ticketId) void
  }
  class SummaryWorker {
    <<service>>
    -provider: SummaryProvider
    +process(job) void
  }
  class SummaryProvider {
    <<interface>>
    +summarize(text) string
  }
  class FakeProvider
  SummaryRequest --> RequestStatus
  SummaryQueue ..> SummaryRequest : cria
  SummaryWorker "1" --> "1" SummaryProvider
  SummaryWorker ..> SummaryRequest : atualiza
  SummaryProvider <|.. FakeProvider
  style SummaryRequest fill:#bbf7d0,stroke:#15803d,color:#052e16
  style RequestStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style SummaryQueue fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style SummaryWorker fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style SummaryProvider fill:#e5e7eb,stroke:#4b5563,color:#111827
  style FakeProvider fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

### Uma falha que se recupera

```mermaid
sequenceDiagram
  participant API
  participant Q as Fila
  participant W as Worker
  participant P as Provedor falso
  API->>Q: trabalho do chamado 7
  API-->>API: responde 202
  Q->>W: tentativa 1
  W->>P: resumir
  P--xW: erro
  Q->>W: tentativa 2, depois de esperar
  W->>P: resumir
  P-->>W: resumo
  W->>W: grava só se ainda não houver
```

### Estrutura de pastas

```text
20-mini-bullmq/
├── compose.yaml            redis
├── src/api.ts              processo 1
├── src/worker.ts           processo 2
├── src/process-summary.ts  regra pura, testada sem Redis
├── src/fake-provider.ts    falha N vezes e depois responde
├── src/queue.ts            tentativas, espera e id do trabalho
└── tests/                  a regra sem Redis e a fila com Redis
```

## Passo a passo

### Passo 1 · Preparar (20 min)

```sh
cd projects/20-mini-bullmq
npm install
npm test
docker compose up -d --wait
npm run test:fila
```

### Passo 2 · Regra sem fila (80 min)

Faça passar `tests/process-summary.test.ts`: resumo novo, resumo que já existe e erro.

### Passo 3 · Fila e worker (120 min)

Configure tentativas e espera crescente. O trabalho leva só o id, porque o texto pode
mudar até ser processado. Rode API e worker em terminais separados.

### Passo 4 · Falhas de verdade (100 min)

- Derrube o worker no meio e suba de novo.
- Esgote as tentativas e reprocesse pela rota do operador.
- Envie o mesmo pedido duas vezes.

Atenção: um trabalho com `jobId` fixo que ficou guardado, concluído ou com falha, pode
impedir uma nova adição com o mesmo id. Descubra como o BullMQ trata isso e decida
como reprocessar.

### Passo 5 · Encerrar limpo (40 min)

Ao receber `SIGTERM`, o worker termina o trabalho atual antes de sair.

## Pronto quando

- [ ] O provedor falha 2 vezes e o resultado são 3 tentativas e 1 resumo.
- [ ] O mesmo pedido entregue 2 vezes gera 1 resumo.
- [ ] Tentativas esgotadas aparecem como falha e podem ser reprocessadas.
- [ ] Com o worker parado, a API continua aceitando pedidos.

## Como trabalhar

- Todo o código é seu: neste miniprojeto a IA não escreve código. Ela pode explicar um conceito depois da sua tentativa.
- Tente 25 minutos antes de pedir uma pista. As dicas têm 3 níveis: pergunta, direção e exemplo parecido.
- Passou de 1,5 vez o tempo previsto? Reduza o escopo ao critério principal e feche.
- Só abra o próximo miniprojeto depois de fazer a parte "Leve para o TicketAtlas".

## Dicas

1. A fila entrega pelo menos uma vez. O que isso exige do seu código?
2. Verifique o estado atual antes de chamar o provedor.
3. Procure por `attempts`, `backoff` e `worker.close()`.

## Leve para o TicketAtlas

- A mesma forma do worker da plate.ia, para lembretes e reservas que vencem.
- O mesmo desenho servirá para gerar embeddings no Bloco 3.

## Pergunta de entrevista

"O que acontece se o worker gravar o resumo e cair antes de avisar a fila?"

O código inicial e os testes já estão na pasta, e os testes começam falhando.
Só este roteiro já pode ser estudado e desenhado antes de a unidade chegar.
