# SOLID, coesão e acoplamento

> **Pergunta central:** por que um código que funciona fica difícil de mudar, e como escrevo classes que aguentam mudanças?

## Ideia central

**Coesão** mede o quanto as partes de um módulo trabalham para o mesmo objetivo. **Acoplamento** mede o quanto um módulo depende dos detalhes de outro. O alvo é alta coesão e baixo acoplamento: cada peça faz uma coisa e conversa com as outras por contratos pequenos. **SOLID** são cinco princípios que levam a isso:

| Letra | Princípio | Em uma frase |
|---|---|---|
| S | Responsabilidade única | uma classe tem um motivo para mudar |
| O | Aberto/fechado | adicione comportamento sem editar o que funciona |
| L | Substituição de Liskov | um subtipo funciona onde o tipo base é esperado |
| I | Segregação de interfaces | interfaces pequenas, do tamanho de quem usa |
| D | Inversão de dependência | dependa de abstrações; detalhes dependem delas |

## Modelo mental (UML): antes e depois

Antes: uma classe faz tudo, ligada a Postgres e a um provedor de e-mail específicos.

```mermaid
classDiagram
  class TicketManager {
    -pool: Pool
    -smtp: SmtpClient
    +open(body) Ticket
    +changeStatus(id, to) Ticket
    +sendEmail(to, text) void
    +renderReport() string
  }
  style TicketManager fill:#bbf7d0,stroke:#15803d,color:#052e16
```

Depois: cada classe com um motivo para mudar, dependendo de interfaces.

```mermaid
classDiagram
  direction LR
  class TicketService {
    -repo: TicketRepository
    -notifier: Notifier
    +open(draft) Ticket
    +changeStatus(id, to) Ticket
  }
  class TicketRepository {
    <<interface>>
    +create(draft) Ticket
    +updateStatus(id, status) Ticket
  }
  class Notifier {
    <<interface>>
    +notify(event) void
  }
  class PostgresTicketRepository {
    -pool: Pool
  }
  class EmailNotifier {
    -smtp: SmtpClient
  }
  class SlackNotifier {
    -webhookUrl: string
  }
  class TicketReport {
    +render(tickets) string
  }
  TicketService "1" --> "1" TicketRepository
  TicketService "1" --> "1" Notifier
  TicketRepository <|.. PostgresTicketRepository
  Notifier <|.. EmailNotifier
  Notifier <|.. SlackNotifier
  style TicketService fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketRepository fill:#e5e7eb,stroke:#4b5563,color:#111827
  style Notifier fill:#e5e7eb,stroke:#4b5563,color:#111827
  style PostgresTicketRepository fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style EmailNotifier fill:#bbf7d0,stroke:#15803d,color:#052e16
  style SlackNotifier fill:#bbf7d0,stroke:#15803d,color:#052e16
  style TicketReport fill:#bbf7d0,stroke:#15803d,color:#052e16
```

## Na prática

```ts
// O (aberto/fechado) + D (inversão): notificar no Slack = nova classe, nenhum if novo.
interface Notifier { notify(event: TicketEvent): Promise<void> }

class TicketService {
  constructor(private repo: TicketRepository, private notifier: Notifier) {}
  async changeStatus(id: number, to: Status) {
    const ticket = await this.repo.findById(id);
    if (!ticket) throw new NotFoundError(id);
    if (!canChangeStatus(ticket.status, to)) throw new TransitionError(ticket.status, to);
    const updated = await this.repo.updateStatus(id, to);
    await this.notifier.notify({ type: "status_changed", ticketId: id, to });
    return updated;
  }
}
```

1. Pergunte "quem pediria mudança nesta classe?". Mais de uma resposta = mais de uma responsabilidade.
2. Interfaces nascem do uso: `Notifier` tem só o que o service chama.
3. Não crie interface para tudo: use quando houver duas implementações ou quando o detalhe for externo (banco, rede, relógio).

> [!DICA]
> Um teste difícil de escrever (precisa de banco, SMTP e relógio para testar uma regra) é o sintoma mais confiável de acoplamento alto.

> [!ATENCAO]
> SOLID é bússola, não lei. Dividir uma função de 10 linhas em cinco classes também deixa o código difícil de mudar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f11-solid-coesao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f11-solid-coesao
```

## Erros comuns

- Classe "Manager" ou "Utils" que faz de tudo.
- Interface gigante que obriga implementações a ter métodos vazios.
- Herança para reaproveitar código (prefira composição).
- Abstração antes de existir a segunda necessidade.

## Teste-se

1. Qual a diferença entre coesão e acoplamento?
2. Como o princípio aberto/fechado aparece no `Notifier`?
3. Que sinal no teste indica acoplamento alto?

## Para registrar no seu resumo

- Alta coesão, baixo acoplamento.
- SOLID em uma frase por letra.
- Interfaces pequenas, nascidas do uso; composição antes de herança.

## Gabarito

1. Coesão é o quanto as partes de um módulo servem ao mesmo objetivo; acoplamento é o quanto um módulo depende dos detalhes de outro.
2. Notificar por um novo canal é criar uma nova classe que implementa `Notifier`, sem editar o `TicketService`.
3. Precisar de banco, rede ou relógio reais (ou mockar muita coisa) para testar uma regra simples.
