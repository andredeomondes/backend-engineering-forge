# Segurança de aplicações web

> **Pergunta central:** quais falhas aparecem em quase toda API, e como o TicketAtlas se protege de cada uma?

## Ideia central

A maioria das invasões explora erros conhecidos, catalogados no **OWASP Top 10**. Os mais comuns em APIs: **controle de acesso quebrado** (ver o chamado de outra pessoa trocando o id na URL), **injeção** (SQL montado com texto do usuário), **falhas de autenticação**, **exposição de dados** (devolver `passwordHash`), **configuração insegura** (CORS aberto, stack trace na resposta) e **dependências vulneráveis**. Segurança é defesa em camadas: validar a entrada, autorizar em toda rota, parametrizar o SQL, limitar taxa, registrar e revisar dependências.

## Modelo mental

```mermaid
flowchart LR
  R[Requisição] --> RL[Rate limit]
  RL --> AU[Autenticação: quem é?]
  AU --> VA[Validação: o dado é válido?]
  VA --> AZ[Autorização: pode neste recurso?]
  AZ --> S[Service]
  S --> DB[(SQL parametrizado)]
  S --> OUT[Resposta sem campos sensíveis]
```

| Ameaça | Exemplo no TicketAtlas | Defesa |
|---|---|---|
| Acesso quebrado (IDOR) | `GET /tickets/8` de outro usuário | filtrar por dono: `WHERE id = $1 AND requester_id = $2` |
| Injeção SQL | `?status=open' OR '1'='1` | parâmetros `$1`, nunca concatenar |
| XSS | título com `<script>` exibido no front | React escapa por padrão; nunca `dangerouslySetInnerHTML` com dado do usuário |
| Força bruta no login | milhares de tentativas | rate limit + bloqueio progressivo |
| Exposição de dados | resposta com `passwordHash` | DTO de saída explícito |
| CSRF | site malicioso dispara `PATCH` com o cookie | `SameSite=Lax`/`Strict` e token CSRF |
| Dependência vulnerável | biblioteca com CVE | `npm audit`, Dependabot, lockfile |

## Na prática

```ts
// Autorização por recurso: o dono vê; o atendente vê todos.
const { rows } = await pool.query(
  "SELECT id, title, status FROM tickets WHERE id = $1 AND (requester_id = $2 OR $3 = 'agent')",
  [ticketId, user.id, user.role],
);
if (!rows[0]) throw new NotFoundError(); // 404 em vez de 403: não revela que o recurso existe
```

```ts
app.use(helmet());                                     // cabeçalhos de segurança
app.use(cors({ origin: "https://app.ticketatlas.dev", credentials: true }));
app.use(express.json({ limit: "10kb" }));              // corpo limitado
```

```sh
npm audit --omit=dev
npx eslint-plugin-security   # regras que acham padrões perigosos
```

1. Escreva um teste para cada ameaça da tabela (acesso de outro usuário, SQL malicioso, corpo enorme).
2. Erros 500 com mensagem genérica; detalhes só no log.
3. Segredos em variável de ambiente, nunca no repositório.
4. Revise as dependências a cada mês, ou com Dependabot.

> [!DICA]
> Faça um "ataque" ao próprio TicketAtlas: tente ver um chamado de outro usuário, mandar SQL no filtro e um título de 1 MB. Cada tentativa que funcionar vira um teste antes da correção.

> [!ATENCAO]
> Esconder o botão na tela não é controle de acesso. Toda regra de permissão é verificada no servidor, em toda rota.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-seguranca-aplicacao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-seguranca-aplicacao
```

## Erros comuns

- Autorizar só no front.
- Concatenar texto do usuário no SQL.
- CORS `*` com cookies.
- Stack trace e mensagem do banco na resposta.

## Teste-se

1. O que é IDOR e como o filtro por dono o impede?
2. Por que devolver 404 em vez de 403 para recurso de outra pessoa?
3. Que camadas uma requisição atravessa antes do service?

## Para registrar no seu resumo

- OWASP Top 10: acesso, injeção, autenticação, exposição, configuração, dependências.
- Defesa em camadas: rate limit → autenticação → validação → autorização.
- Um teste por ataque conhecido.

## Gabarito

1. Acesso a um objeto de outra pessoa trocando o id na URL; o filtro `WHERE id = $1 AND requester_id = $2` só devolve o que é do usuário.
2. Para não revelar que o recurso existe a quem não pode vê-lo.
3. Rate limit, autenticação, validação da entrada e autorização no recurso.
