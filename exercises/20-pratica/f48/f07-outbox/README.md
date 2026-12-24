# Exercício · Outbox pattern para consistência

Escreva os dois lados da outbox com PostgreSQL embutido. As tabelas `tickets` e `outbox` existem no teste.

- `abrirChamado(db, titulo)`: grava o chamado e o evento `ticket.created` na **mesma transação**. O `payload` é `{ ticketId }`. Devolve o id. Se o evento falhar, o chamado também não fica.
- `publicarLote(db, enviar, limite)`: numa transação, lê até `limite` pendentes, do mais antigo para o mais novo (`created_at`, depois `id`), com `FOR UPDATE SKIP LOCKED`. Chama `await enviar({ eventId, type, payload })` para cada um e marca `published_at`. Devolve quantos publicou.
  - Se `enviar` falhar, **pare**: os já enviados neste lote ficam marcados, e o que falhou e os seguintes continuam pendentes. Não lance erro.
- `limpar(db, dias)`: apaga os publicados há mais de `dias` dias e devolve quantos.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-outbox
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o terceiro envio falha, os dois primeiros devem sair de novo?
2. Capture o erro dentro da função da transação e saia do laço com `break`: a transação termina com `COMMIT`.
3. `now() - make_interval(days => $1)` calcula a data de corte.

## Leve para o projeto

Rode com dois relays e um broker real, como no teste que corrigiu esta aula.
