# RBAC, empresas separadas e segurança por linha

> **Pergunta central:** como garanto que cada pessoa só faça o que o papel permite e só veja os dados da própria empresa?

## Ideia central

**RBAC** é controle de acesso por papel: a pessoa tem papéis, e cada papel tem permissões como `refund:approve`. O código pergunta pela **permissão**, e não pelo papel. Assim, criar um papel novo não obriga a mexer nas rotas.

O papel responde "o que pode fazer?". Falta "em quais dados?". Quando várias empresas usam o mesmo sistema, cada linha tem um `tenant_id`, e uma consulta sem esse filtro mostra dados de outra empresa. A **segurança por linha** do PostgreSQL (**RLS**) é a segunda trava: o próprio banco esconde a linha.

## Modelo mental

```mermaid
flowchart LR
  R[requisição] --> A{quem é?}
  A -->|não sei| E401[401]
  A -->|sei| P{o papel tem a permissão?}
  P -->|não| E403[403]
  P -->|sim| T["transação com o tenant definido"]
  T --> D[("RLS: só linhas da empresa")]
  D -->|não achou| E404[404]
  D -->|achou| OK[200]
```

```mermaid
erDiagram
  TENANTS ||--o{ USERS : tem
  TENANTS ||--o{ TICKETS : tem
  USERS {
    int id PK
    int tenant_id FK
    text role
  }
  TICKETS {
    int id PK
    int tenant_id FK
    text title
  }
```

## Na prática

```sql
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets FORCE ROW LEVEL SECURITY;
CREATE POLICY por_empresa ON tickets
  USING (tenant_id = current_setting('app.tenant_id', true)::int);
```

1. A API abre a transação e diz a empresa: `SELECT set_config('app.tenant_id', $1, true)`. O `true` faz o valor sumir no fim da transação, para não vazar para a próxima requisição que usar a mesma conexão.
2. `current_setting(..., true)` devolve nulo se ninguém definiu a empresa. Sem empresa, **nenhuma** linha aparece.
3. O superusuário ignora RLS, e o dono da tabela também, a menos que você use `FORCE`. A aplicação entra no banco com um papel comum.
4. A empresa e o papel vêm da **sessão**. Um `tenantId` no corpo da requisição é só um palpite do cliente.

**Em RAG, a mesma regra vale para os trechos.** A política na tabela `chunks` impede que um guia de outra empresa chegue ao modelo, mesmo se a consulta esquecer o filtro.

> [!ATENCAO]
> Teste sempre com **duas** empresas. Com uma só, o vazamento não aparece.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-rbac-rls/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-rbac-rls
```

## Erros comuns

- Espalhar `if (role === "admin")` pelas rotas.
- Testar a política conectado como superusuário e achar que funcionou.
- Responder 403 para o registro de outra empresa e confirmar que ele existe.

## Teste-se

1. Por que perguntar pela permissão, e não pelo papel?
2. O que o RLS protege que o código não garante?
3. Por que o `set_config` é local à transação?

## Para registrar no seu resumo

- Papel tem permissões; o código pergunta a permissão.
- Empresa vem da sessão e vai para a transação.
- RLS é a segunda trava.

## Gabarito

1. Para criar ou mudar papéis sem mexer nas rotas.
2. A consulta que esqueceu o filtro de empresa.
3. Porque a conexão volta para o pool e serviria outra empresa.
