# Autenticação no backend: hash de senha, sessão ou JWT e autorização por papel

> **Pergunta central:** como sei quem está chamando a API e o que essa pessoa pode fazer com cada chamado?

## Ideia central

**Autenticar** é provar quem você é (e-mail e senha). **Autorizar** é decidir o que você pode fazer (só o atendente muda status, cada solicitante vê só os próprios chamados). A senha nunca é guardada: guarda-se um **hash lento com sal** (bcrypt ou argon2). Depois do login, o servidor emite uma **sessão** (id aleatório guardado no servidor e enviado por cookie) ou um **JWT** (token assinado com os dados do usuário). A autorização é checada em **toda** rota, no servidor.

## Modelo mental

```mermaid
sequenceDiagram
  actor U as Usuário
  participant A as API
  participant DB as users
  U->>A: POST /sessions {email, senha}
  A->>DB: busca password_hash por email
  A->>A: bcrypt.compare(senha, hash)
  alt confere
    A-->>U: 204 + Set-Cookie sid (httpOnly) ou { token }
  else não confere
    A-->>U: 401 "E-mail ou senha inválidos"
  end
  U->>A: PATCH /tickets/7/status (cookie)
  A->>A: middleware: quem é? (401 se ninguém)
  A->>A: pode? role === "agent" (403 se não)
  A-->>U: 200 ou 409
```

| | Sessão no servidor | JWT |
|---|---|---|
| Onde fica o estado | banco ou Redis | dentro do token |
| Revogar (logout, ban) | apaga a sessão | difícil antes de expirar |
| Bom para | app web com cookie | serviço a serviço, APIs públicas |

## Na prática

```sh
npm install bcrypt jsonwebtoken
npm install -D @types/bcrypt @types/jsonwebtoken
```

```ts
const hash = await bcrypt.hash(password, 12);            // no cadastro
const ok = await bcrypt.compare(password, user.password_hash); // no login

function requireRole(role: "agent" | "requester") {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: "Entre para continuar" });
    if (req.user.role !== role) return res.status(403).json({ error: "Sem permissão" });
    next();
  };
}
router.patch("/tickets/:id/status", requireRole("agent"), changeStatusHandler);
```

1. Mesma mensagem para e-mail inexistente e senha errada (não revele quais contas existem).
2. Autorização **por recurso**: o solicitante só lê `WHERE requester_id = $user`.
3. Rate limit no login (Redis) contra força bruta.
4. Segredo do JWT e do cookie em variável de ambiente.
5. Testes: sem login → 401; papel errado → 403; dono errado → 404 ou 403.

> [!DICA]
> Escreva primeiro os testes de recusa. São eles que provam que a segurança existe.

> [!ATENCAO]
> `SHA-256(senha)` não é hash de senha: é rápido demais e permite força bruta. Use bcrypt ou argon2.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f26/f26-auth-backend/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-auth-backend
```

## Erros comuns

- Guardar senha em texto ou com hash rápido.
- Autorizar só no front.
- JWT sem expiração ou com dados sensíveis (o conteúdo é legível).
- Esquecer o filtro por dono nas consultas.

## Teste-se

1. Diferença entre autenticação e autorização?
2. Por que o hash de senha precisa ser lento?
3. Quando escolher sessão em vez de JWT?

## Para registrar no seu resumo

- bcrypt/argon2 com sal; nunca a senha.
- 401 = quem é você?; 403 = você não pode.
- Autorização em toda rota, por papel e por dono.

## Gabarito

1. Autenticação prova quem você é; autorização decide o que você pode fazer.
2. Para tornar cada tentativa cara e inviabilizar força bruta se a base de hashes vazar.
3. Em app web com navegador, quando é preciso revogar acesso na hora (logout, bloqueio) e o servidor pode guardar a sessão.
