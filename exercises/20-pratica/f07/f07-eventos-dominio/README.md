# Exercício · Eventos de domínio: criado e atribuído

Defina o contrato dos eventos do TicketAtlas e proteja quem os lê.

- `criarEvento(tipo, dados, { id, agora })` devolve o envelope `{ eventId, type, version, occurredAt, data }`, com `occurredAt` em ISO e `version` 1. Os tipos são `ticket.created` (`ticketId`, `requesterId`) e `ticket.assigned` (`ticketId`, `agentId`), com números inteiros positivos. Dados inválidos ou **a mais** lançam erro: um evento com o título ou o e-mail por engano seria copiado para todos os consumidores.
- `lerEvento(texto)` devolve:
  - `{ kind: "ok", event }`;
  - `{ kind: "ignore" }` para tipo desconhecido ou versão **maior** que a conhecida: outro time pode ter publicado algo novo;
  - `{ kind: "invalid", reason }` para JSON quebrado ou tipo conhecido com dados errados. Campo a mais em `data` é aceito na leitura e **não** aparece no resultado.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-eventos-dominio
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que ser rígido ao escrever e tolerante ao ler?
2. Um mapa `{ tipo: schema }` serve para os dois; `z.strictObject` para criar e `z.object` para ler.
3. Confira tipo e versão **antes** de validar `data`.

## Leve para o projeto

Vira o pacote de eventos usado pela outbox e pelo RabbitMQ.
