# Exercício · Contrato entre o backend TS e o serviço Python

Escreva `criarClienteIa({ url, token, prazoMs, fetchFn })`, com `answer({ question, role }, requestId)`.

- Envia `POST {url}/answers`, com JSON, `x-internal-token` e `x-request-id`. `fetchFn` recebe um `signal`.
- Resposta válida: `{ status, text, sources }`, com status `ok`, `nao_encontrado` ou `indisponivel`. Campo a mais é ignorado e **não** aparece no resultado.
- Devolve `{ kind: "ok", answer }` ou `{ kind: "unavailable" }` (rede, prazo, 429 e 5xx) ou `{ kind: "bug", detail }` (outros 4xx, resposta fora do contrato ou que não é JSON).
- `detail` traz o `requestId` e o status ou o motivo, **sem** o token e **sem** a pergunta.
- Status `indisponivel` no corpo também vira `{ kind: "unavailable" }`.
- Nunca lança erro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-contrato-ts-python
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quem precisa ser acordado de madrugada: o caso `unavailable` ou o caso `bug`?
2. `AbortSignal.timeout(prazoMs)` serve aqui. O erro do abort cai no mesmo `catch` da rede.
3. Leia o corpo com `response.json()` dentro de um `try` próprio: JSON ruim é `bug`, não rede.

## Leve para o projeto

Vira o módulo `answers/` da API na Plateia.
