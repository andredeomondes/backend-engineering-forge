# Testes de aceite da plate.ia

São os exercícios de cada versão. Eles conversam com a sua API por HTTP, como um usuário. No começo
todos falham.

```sh
BASE_URL=http://localhost:3000 \
AUTH_BUYER="Bearer ..." AUTH_OTHER="Bearer ..." \
AUTH_ORGANIZER="Bearer ..." AUTH_RIVAL="Bearer ..." AUTH_STAFF="Bearer ..." \
node --test projects/24-plateia/aceite/v1.test.ts
```

No PowerShell, use `$env:BASE_URL="http://localhost:3000"` antes do comando, e o mesmo para as outras.
Ou grave num `.env` seu e rode com `node --env-file=caminho/.env --test ...`. Se você escolheu cookie, use
`sid=...` como valor.

## Pessoas do teste

`BUYER` e `OTHER` são compradores. `ORGANIZER` e `RIVAL` são organizadores diferentes. `STAFF` é a portaria,
escalada para os eventos de `ORGANIZER`. Na v5 entram `SUPPORT`, do atendimento, e `ADMIN`: use `AUTH_SUPPORT` e `AUTH_ADMIN`.

## Ajustes da API durante o teste

| Variável | Para quê |
|---|---|
| `HOLD_SECONDS` | prazo da reserva. Suba a API com 2 e diga o mesmo ao teste |
| `PAYMENT_SECRET` | segredo do webhook da v3, igual nos dois lados |
| `STAFF_REFUND_LIMIT` | limite de reembolso da portaria, em centavos |
| `VERSAO` | até qual versão cobrar os ataques |
| `LOGIN_EMAIL` | conta de teste que existe, só para errar a senha |
| `POSTER_HOST` | host aceito para pôster; o padrão é `image.tmdb.org` |

| Arquivo | O que cobra |
|---|---|
| `v1.test.ts` | contrato, papéis, disputa, prazo, ingresso usado uma vez e isolamento |
| `v2.test.ts` | fonte, abstenção, proposta, confirmação e histórico de cada pessoa |
| `v3.test.ts` | webhook assinado e repetido, reembolso sem duplicar |
| `salas.test.ts` | espaços, formatos de sala, preço por setor, inteira e meia, e nenhuma sessão em cima da outra (v3) |
| `v4.test.ts` | consentimento, ver e apagar memória |
| `v5.test.ts` | copiloto que propõe, suporte com passagem para pessoa e assistente do admin |
| `seguranca.test.ts` | matriz de papéis, login, SSO, SQL, CSRF, SSRF e auditoria; `VERSAO=1` a `5` diz o que já existe |

Na v2, publique um evento com as regras de `regras-exemplo.md` e informe `EVENT_ID`.
