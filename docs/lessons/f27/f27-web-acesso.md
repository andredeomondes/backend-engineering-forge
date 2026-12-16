# Testar recurso inexistente e acesso negado

> **Pergunta central:** o que a tela mostra quando o chamado não existe, a sessão expirou ou a pessoa não tem permissão, e como provo isso com testes?

## Ideia central

Três respostas da API pedem telas diferentes. **404**: o recurso não existe (ou a API esconde que existe); mostre "não encontrado" e um caminho de volta. **401**: não há sessão válida; leve para o login guardando o destino. **403**: há sessão, mas falta permissão; explique e não ofereça a ação. Testar acesso é provar que a interface trata cada caso **e** que a API realmente recusa, porque esconder um botão não é segurança.

## Modelo mental

```mermaid
flowchart TD
  R[Resposta da API] --> S{status}
  S -->|200| OK[Mostra o conteúdo]
  S -->|404| NF["Chamado não encontrado · Voltar à lista"]
  S -->|401| LG["/entrar?voltar=/chamados/7"]
  S -->|403| FB["Você não tem acesso a este chamado"]
  S -->|5xx| ER["Erro + tentar de novo"]
```

| Cenário | API deve responder | Tela deve mostrar |
|---|---|---|
| id que não existe | 404 | não encontrado + voltar |
| chamado de outra pessoa (solicitante) | 404 (não revela) | não encontrado |
| sessão expirada | 401 | login, depois volta ao destino |
| solicitante tentando mudar status | 403 | mensagem, sem botão de mudar status |

## Na prática

Testes de API (a garantia real):

```ts
test("solicitante não vê chamado de outro", async () => {
  const response = await as(maria).get(`/tickets/${ticketDoJoao.id}`);
  assert.equal(response.status, 404);
});
test("solicitante não muda status", async () => {
  const response = await as(maria).patch(`/tickets/${ticketDaMaria.id}/status`, { status: "closed" });
  assert.equal(response.status, 403);
});
```

E2E da interface (Playwright):

```ts
test("sessão expirada volta ao destino depois do login", async ({ page, context }) => {
  await context.clearCookies();
  await page.goto("/chamados/7");
  await expect(page).toHaveURL(/\/entrar\?voltar=%2Fchamados%2F7/);
  await login(page, "maria@exemplo.dev");
  await expect(page).toHaveURL("/chamados/7");
});
```

1. Um teste de API para cada recusa (401, 403, 404).
2. Um interceptor central no cliente HTTP trata o 401 em qualquer tela.
3. Ações sem permissão não aparecem, mas a API recusa mesmo assim.
4. Mensagens humanas, sem detalhe técnico.

> [!DICA]
> Crie dois usuários de teste fixos (solicitante e atendente) no seed. Todos os testes de acesso ficam mais curtos e legíveis.

> [!ATENCAO]
> Responder 403 para o chamado de outra pessoa confirma que ele existe. Para recursos de terceiros, prefira 404.

## Erros comuns

- Testar acesso só pela interface.
- Página em branco no 404.
- Perder o destino depois do login.
- Mostrar botões que a API vai recusar.

## Teste-se

1. Qual a diferença entre 401, 403 e 404 na tela?
2. Por que 404 em vez de 403 para o recurso de outra pessoa?
3. Onde fica a garantia de acesso: tela ou API?

## Para registrar no seu resumo

- 404 → não encontrado; 401 → login com volta; 403 → sem permissão.
- Garantia na API, com teste para cada recusa.
- Interface trata, esconde ações e explica.

## Gabarito

1. 404 mostra "não encontrado" com caminho de volta; 401 leva ao login guardando o destino; 403 explica que falta permissão e esconde a ação.
2. Para não confirmar que o recurso existe; quem não pode ver não deve nem saber que ele está lá.
3. Na API. A tela só melhora a experiência; a recusa precisa acontecer no servidor, em toda rota.
