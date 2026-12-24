# Exercício · Inbox, falha parcial e tracing distribuído

Escreva a inbox sobre um PostgreSQL embutido. A tabela `inbox` já existe no teste: `message_id`, `payload`, `status` (`received`, `processed` ou `failed`), `attempts`, `last_error` e `trace_id`.

- `receber(db, mensagem, processar)`, com `mensagem` igual a `{ id, payload, traceparent }`:
  - guarda a mensagem **antes** de processar. Se já estiver `processed`, devolve `"repetida"`;
  - chama `processar(payload, { traceId })`. O `traceId` são os 32 caracteres do meio do `traceparent` (`00-<32>-<16>-01`);
  - deu certo: `processed`, e devolve `"processada"`;
  - falhou: `failed`, soma 1 em `attempts`, guarda o texto do erro com até 200 caracteres e **lança o erro de novo**.
- `pendentes(db, maximo)`: ids com status `received` ou `failed` e menos de `maximo` tentativas, em ordem de id.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-inbox-failures
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. "Já recebi" quer dizer "já processei"?
2. `INSERT ... ON CONFLICT (message_id) DO UPDATE SET message_id = EXCLUDED.message_id RETURNING status` devolve o status nos dois casos.
3. Se você engolir o erro no `catch`, o broker acha que deu certo.

## Leve para o projeto

Junte com o log estruturado: o mesmo `traceId` aparece na API e no consumidor.
