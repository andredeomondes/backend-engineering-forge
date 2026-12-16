# TicketAtlas: comparação da autenticação local com Better Auth

> **Pergunta central:** depois de fazer a autenticação à mão, o que uma biblioteca pronta resolve melhor, e o que eu perco ao trocar?

## Ideia central

No marco 3.0 você escreveu a autenticação do zero: `scrypt`, sessão e cookie assinado. Isso ensina o mecanismo. Em produção, bibliotecas mantidas cobrem casos que levam meses para acertar: login social (Google, GitHub), verificação de e-mail, recuperação de senha, 2FA, rotação de sessão e proteção contra CSRF. **Better Auth** é uma biblioteca de autenticação para TypeScript que roda dentro da sua API, com o seu banco. O laboratório é trocar a sua implementação por ela e **manter os mesmos testes de acesso passando**.

## Modelo mental (UML e ER)

```mermaid
classDiagram
  direction LR
  class AuthProvider {
    <<interface>>
    +signUp(email, password) User
    +signIn(email, password) Session
    +getSession(request) Session
    +signOut(sessionId) void
  }
  class LocalAuth {
    -sessions: SessionStore
    +signIn(email, password) Session
  }
  class BetterAuthAdapter {
    -auth: BetterAuthInstance
    +signIn(email, password) Session
  }
  class Session {
    +id: string
    +userId: string
    +expiresAt: Date
  }
  AuthProvider <|.. LocalAuth : marco 3.0
  AuthProvider <|.. BetterAuthAdapter : este laboratório
  AuthProvider ..> Session
  style AuthProvider fill:#e5e7eb,stroke:#4b5563,color:#111827
  style LocalAuth fill:#bbf7d0,stroke:#15803d,color:#052e16
  style BetterAuthAdapter fill:#bbf7d0,stroke:#15803d,color:#052e16
  style Session fill:#bbf7d0,stroke:#15803d,color:#052e16
```

```mermaid
erDiagram
  USER ||--o{ SESSION : tem
  USER ||--o{ ACCOUNT : "login por provedor"
  USER {
    text id PK
    text email UK
    boolean email_verified
    text name
  }
  SESSION {
    text id PK
    text user_id FK
    text token UK
    timestamptz expires_at
  }
  ACCOUNT {
    text id PK
    text user_id FK
    text provider_id "credential | google | github"
    text password "hash, só para credential"
  }
```

| Critério | Feita à mão (3.0) | Better Auth |
|---|---|---|
| Entender o mecanismo | ótimo | esconde detalhes |
| Login social, 2FA, recuperação de senha | você escreve tudo | configuração |
| Superfície para erro de segurança | grande | menor (biblioteca revisada) |
| Controle total | sim | dentro do que a biblioteca permite |
| Manutenção | sua | atualizações da biblioteca |

## Na prática

```sh
npm install better-auth
npx @better-auth/cli generate     # gera as tabelas no seu banco
```

```ts
import { betterAuth } from "better-auth";
export const auth = betterAuth({
  database: pool,
  emailAndPassword: { enabled: true },
  session: { expiresIn: 60 * 60 * 24 * 7 },
});
// Express: app.all("/api/auth/*", toNodeHandler(auth));
```

1. Coloque a sua autenticação atrás da interface `AuthProvider` antes da troca.
2. Troque a implementação e rode **os mesmos** testes de 401, 403, senha errada e sessão expirada.
3. Anote em `docs/decisoes.md` o que melhorou, o que ficou mais difícil e qual você manteria.

> [!DICA]
> A comparação é a entrega: um ADR curto com números (linhas de código removidas, casos cobertos) mostra maturidade técnica.

> [!ATENCAO]
> Biblioteca de autenticação não substitui autorização: quem pode ver ou mudar cada chamado continua sendo regra sua, testada por você.

## Erros comuns

- Trocar sem os testes de acesso como rede de segurança.
- Achar que a biblioteca cuida da autorização por recurso.
- Duas tabelas de usuário convivendo sem migração.
- Esquecer de revisar o que ela grava no banco.

## Teste-se

1. O que a versão à mão ensinou que a biblioteca esconde?
2. Que casos a biblioteca cobre que você não fez?
3. Por que colocar uma interface antes da troca?

## Para registrar no seu resumo

- À mão para aprender; biblioteca mantida para produção.
- Mesma interface, mesmos testes de acesso.
- Autorização por recurso continua sua.

## Gabarito

1. Como a senha vira hash com sal, como a sessão é criada, assinada e expira, e por que comparar em tempo constante.
2. Login social, verificação de e-mail, recuperação de senha, 2FA, rotação de sessão e proteções contra CSRF.
3. Para trocar a implementação sem mexer no resto e rodar os mesmos testes de acesso nas duas versões.
