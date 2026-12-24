# Exercício · Entrar com a conta da empresa e registrar o que foi feito

O provedor da empresa já confirmou a senha, e a biblioteca já conferiu a **assinatura** do token. Faltam as regras que são suas.

- `conferirToken(token, esperado, agora)`: devolve `null` se está certo, ou o primeiro motivo, nesta ordem:
  1. `"emissor"`: `iss` diferente de `esperado.iss`.
  2. `"destino"`: `aud`, que pode ser texto ou lista, não inclui `esperado.clientId`. Se for lista com mais de um item, `azp` precisa ser o `clientId`.
  3. `"validade"`: `exp <= agora - 60`, ou `iat > agora + 60`. Tudo em segundos, com folga de 60.
  4. `"nonce"`: diferente do `esperado.nonce`, ou ausente.
- `chaveDaPessoa(token)`: texto único com `iss` e `sub`. Duas pessoas diferentes nunca dão a mesma chave. E-mail não serve: ele muda de dono.
- `papelDe(grupos, mapa)`: o papel de **menor** poder entre os grupos conhecidos, na ordem `staff`, `support`, `organizer`, `admin`. Nenhum conhecido: `null`.
- `podeAdmin(token, papel)`: só com papel `admin` e `amr` contendo `"mfa"`.
- `registrar(evento)`: devolve só `at`, `actorId`, `action`, `targetId` e `traceId`, congelado. Falta algum ou está vazio: lança erro. O resto (corpo, token, e-mail) fica de fora.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f55-seguranca-cliente
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Os `return` antecipados na ordem pedida deixam `conferirToken` com uma linha por regra.
2. Juntar com `|` falha se o próprio `iss` tiver `|`. `JSON.stringify([iss, sub])` não tem esse problema.
3. `mapa` é um objeto comum. Um grupo chamado `toString` não pode virar papel.

## Leve para o projeto

Vira o módulo `auth/sso` e a tabela `audit_log` da plate.ia. O teste que cobra é `aceite/seguranca.test.ts`.
