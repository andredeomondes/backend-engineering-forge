# Testes unitários, de integração e E2E

> **Pergunta central:** que tipo de teste escrevo para cada parte, para ter confiança sem uma suíte lenta e frágil?

## Ideia central

Cada nível de teste prova uma coisa diferente. O **unitário** testa uma regra isolada, em milissegundos. O de **integração** testa a ligação com algo real (banco, fila, HTTP do próprio app). O **E2E** (ponta a ponta) testa um fluxo como o usuário o vê, com navegador e sistema rodando. A **pirâmide** diz a proporção: muitos unitários, alguns de integração, poucos E2E. Inverter a pirâmide deixa a suíte lenta e cheia de falhas que não são bug.

## Modelo mental

```mermaid
flowchart TB
  E2E["E2E · poucos · Playwright\nabrir chamado pelo navegador"] --> INT
  INT["Integração · alguns · node:test + Postgres em container\nrepositório, transação, contrato HTTP"] --> UNI
  UNI["Unitários · muitos · node:test\ncanChangeStatus, parseTicketInput, service com fakes"]
```

| Pergunta | Teste certo |
|---|---|
| A regra de transição está certa? | unitário do domínio |
| O `CHECK` do banco recusa título vazio? | integração com Postgres real |
| A rota devolve 409 no formato certo? | integração HTTP (contrato) |
| A pessoa consegue abrir um chamado na tela? | E2E com Playwright |

## Na prática

Unitário (rápido, sem I/O):

```ts
test("canChangeStatus: open → closed é recusado", () => {
  assert.equal(canChangeStatus("open", "closed"), false);
});
```

Integração com Postgres real em container (Testcontainers):

```ts
import { PostgreSqlContainer } from "@testcontainers/postgresql";
const db = await new PostgreSqlContainer("postgres:17").start();
const pool = new pg.Pool({ connectionString: db.getConnectionUri() });
await migrate(pool);
await assert.rejects(pool.query("INSERT INTO tickets (title) VALUES ('')"), /check/i);
await db.stop();
```

E2E (Playwright):

```sh
npm init playwright@latest
npx playwright test
```

```ts
test("abre um chamado pela tela", async ({ page }) => {
  await page.goto("/chamados");
  await page.getByLabel("Título").fill("Impressora parada");
  await page.getByRole("button", { name: "Abrir chamado" }).click();
  await expect(page.getByText("Impressora parada")).toBeVisible();
});
```

1. Teste o comportamento, não a implementação.
2. Dados de teste criados pelo próprio teste e limpos no fim; nada de depender de dados manuais.
3. Teste de integração com o **mesmo banco** da produção (Postgres em container, não SQLite).
4. E2E só para os fluxos críticos; o resto fica nos níveis de baixo.

> [!DICA]
> Um teste que falha às vezes sem mudança no código (*flaky*) costuma ter espera por tempo fixo ou dados compartilhados. Troque `sleep` por espera de condição e isole os dados.

> [!ATENCAO]
> Cobertura de 100% não prova nada se os asserts forem fracos. Um teste sem `assert` relevante passa sempre.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-testes-camadas/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-testes-camadas
```

## Erros comuns

- Só E2E: suíte lenta e frágil.
- Mock do banco para testar SQL.
- Testes que dependem da ordem.
- Asserts que só verificam "não deu erro".

## Teste-se

1. O que cada nível da pirâmide prova?
2. Por que testar SQL contra Postgres de verdade?
3. Que fluxo do TicketAtlas merece E2E?

## Para registrar no seu resumo

- Pirâmide: muitos unitários, alguns de integração, poucos E2E.
- Integração com dependências reais em container.
- Comportamento, dados isolados, sem espera por tempo fixo.

## Gabarito

1. Unitário prova a regra isolada; integração prova a ligação com dependências reais (banco, HTTP); E2E prova o fluxo como o usuário o vê.
2. Porque constraints, tipos, transações e o SQL real só se comportam assim no Postgres; outro banco ou um mock escondem erros.
3. Abrir um chamado pela tela e vê-lo na lista; e o atendente mudar o status.
