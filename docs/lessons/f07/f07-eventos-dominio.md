# Eventos de domínio: criado e atribuído

> **Pergunta central:** como aviso o resto do sistema de que algo importante aconteceu, sem o módulo de chamados conhecer quem vai reagir?

## Ideia central

Um **evento de domínio** é um fato do negócio, no passado: `TicketCreated`, `TicketAssigned`, `TicketClosed`. Quem o emite não sabe quem ouve; quem ouve decide o que fazer (notificar, gerar resumo com IA, atualizar métricas). Isso tira dependências do caminho principal: abrir um chamado não precisa esperar o e-mail. Um bom evento é **imutável**, tem **id próprio**, a **data** em que aconteceu, uma **versão** do formato e só os dados necessários (em geral ids).

## Modelo mental (UML)

```mermaid
classDiagram
  direction TB
  class DomainEvent {
    <<abstract>>
    +eventId: string
    +type: string
    +version: number
    +occurredAt: Date
    +ticketId: number
  }
  class TicketCreated {
    +requesterId: number
    +title: string
  }
  class TicketAssigned {
    +agentId: number
  }
  class TicketStatusChanged {
    +from: Status
    +to: Status
  }
  class Ticket {
    -pending: DomainEvent[]
    +changeStatus(to, by) void
    +pullEvents() DomainEvent[]
  }
  class EventPublisher {
    <<interface>>
    +publish(events) void
  }
  class NotificationHandler {
    <<service>>
    +on(event) void
  }
  class SummaryHandler {
    <<service>>
    +on(event) void
  }
  DomainEvent <|-- TicketCreated
  DomainEvent <|-- TicketAssigned
  DomainEvent <|-- TicketStatusChanged
  Ticket "1" *-- "0..*" DomainEvent : registra
  EventPublisher ..> DomainEvent : publica
  NotificationHandler ..> TicketAssigned : reage
  SummaryHandler ..> TicketCreated : reage
  style DomainEvent fill:#e5e7eb,stroke:#4b5563,color:#111827
  style TicketCreated fill:#bbf7d0,stroke:#15803d,color:#052e16
  style TicketAssigned fill:#bbf7d0,stroke:#15803d,color:#052e16
  style TicketStatusChanged fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Ticket fill:#bbf7d0,stroke:#15803d,color:#052e16
  style EventPublisher fill:#e5e7eb,stroke:#4b5563,color:#111827
  style NotificationHandler fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style SummaryHandler fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

## Na prática

```ts
type TicketCreated = {
  eventId: string; type: "ticket.created"; version: 1; occurredAt: string;
  ticketId: number; requesterId: number; title: string;
};

class Ticket {
  private pending: DomainEvent[] = [];
  changeStatus(to: Status, by: number) {
    if (!canChangeStatus(this.status, to)) throw new TransitionError(this.status, to);
    const from = this.status;
    this.status = to;
    this.pending.push({ eventId: randomUUID(), type: "ticket.status_changed", version: 1,
      occurredAt: new Date().toISOString(), ticketId: this.id, from, to, by });
  }
  pullEvents() { const events = this.pending; this.pending = []; return events; }
}
```

1. Nome no passado e na linguagem do negócio (`ticket.assigned`, não `updateTicketAgentRow`).
2. Versione o formato (`version: 1`); mudança incompatível = `version: 2`, com os dois convivendo por um tempo.
3. Mande ids e o mínimo de dados; quem precisar de mais consulta a fonte.
4. O evento é publicado **depois** de o estado estar salvo (a próxima lição, outbox, garante isso).

> [!DICA]
> Escreva um catálogo de eventos em `docs/events.md`: nome, quando acontece, campos e quem consome. É o contrato entre os módulos.

> [!ATENCAO]
> Evento não é comando. `ticket.created` diz o que aconteceu; `send-email` diz o que fazer. Misturar os dois acopla quem emite a quem reage.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f07/f07-eventos-dominio/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-eventos-dominio
```

## Erros comuns

- Eventos com nome de operação técnica.
- Publicar antes do commit e anunciar algo que não aconteceu.
- Evento gigante com o objeto inteiro.
- Mudar o formato sem versionar.

## Teste-se

1. Qual a diferença entre evento e comando?
2. Por que o evento tem id próprio?
3. O que muda quando o formato do evento precisa mudar?

## Para registrar no seu resumo

- Fato no passado, imutável, com id, data e versão.
- Quem emite não conhece quem reage.
- Publicar só depois de salvar.

## Gabarito

1. Evento é um fato que já aconteceu (`ticket.created`) e quem emite não sabe quem reage. Comando é uma ordem para alguém fazer algo (`send-email`) e tem um destinatário.
2. Para o consumidor identificar duplicatas (idempotência) e para rastrear o evento em logs e traces.
3. Cria-se uma nova versão (`version: 2`) e as duas convivem enquanto os consumidores migram; mudança incompatível nunca altera a versão antiga.
