# Verificar carregamento, lista vazia e erro

> **Pergunta central:** como provo que a tela diz a verdade em todos os estados, e não só quando tudo dá certo?

## Ideia central

Toda tela que busca dados tem pelo menos quatro estados: **carregando**, **erro**, **vazio** e **com dados**. Uma interface de qualidade mostra cada um de forma clara e acessível, e a pessoa sabe o que fazer em cada caso. "Verificar" quer dizer forçar cada estado de propósito, à mão e com testes, em vez de esperar que ele aconteça.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> Carregando
  Carregando --> ComDados: 200 com itens
  Carregando --> Vazio: 200 com lista vazia
  Carregando --> Erro: rede, 4xx, 5xx ou JSON inválido
  Erro --> Carregando: tentar de novo
  Vazio --> Carregando: criou o primeiro
  ComDados --> Carregando: filtro mudou
```

| Estado | O que a tela mostra | Acessibilidade |
|---|---|---|
| Carregando | esqueleto ou "Carregando chamados…" | `role="status"` |
| Erro | o que houve e botão "Tentar de novo" | `role="alert"` |
| Vazio | "Nenhum chamado ainda" + ação "Abrir o primeiro" | texto, não só imagem |
| Com dados | a lista | lista semântica `<ul>` |

## Na prática

Forçar cada estado à mão:

```text
Carregando → DevTools › Rede › Throttling "Slow 3G"
Erro       → DevTools › Rede › Offline, ou parar a API
Vazio      → banco limpo, ou filtro sem resultado
```

Testes com a API falsa (MSW):

```sh
npm install -D msw
```

```ts
test("mostra erro e tenta de novo", async () => {
  server.use(http.get("/api/tickets", () => HttpResponse.json({ error: "fora do ar" }, { status: 503 })));
  render(<TicketsPage />);
  expect(await screen.findByRole("alert")).toHaveTextContent(/fora do ar/i);
  server.use(http.get("/api/tickets", () => HttpResponse.json([])));
  await userEvent.click(screen.getByRole("button", { name: /tentar de novo/i }));
  expect(await screen.findByText(/nenhum chamado/i)).toBeVisible();
});
```

1. Um teste por estado, com a API falsa controlando a resposta.
2. Erro com mensagem útil e ação; nunca só "Erro".
3. Vazio diferente de erro: lista vazia não é falha.
4. Filtro sem resultado diz qual filtro está ativo e como limpar.

> [!DICA]
> Faça uma "volta dos estados" antes de cada entrega: lento, offline, vazio e cheio. Leva dois minutos e pega a maioria dos bugs de interface.

> [!ATENCAO]
> Mostrar "Nenhum chamado" quando a API caiu faz a pessoa achar que os dados sumiram. Esse é o bug mais grave de estado.

## Erros comuns

- Só testar com a API funcionando.
- Confundir vazio com erro.
- Spinner eterno quando a requisição falha.
- Mensagens de estado invisíveis para leitores de tela.

## Teste-se

1. Quais os quatro estados de uma tela com dados?
2. Como forçar o estado de carregando no navegador?
3. Por que vazio e erro precisam de mensagens diferentes?

## Para registrar no seu resumo

- Quatro estados, cada um com mensagem e ação.
- Forçar à mão (DevTools) e testar com API falsa (MSW).
- `role="status"` e `role="alert"`.

## Gabarito

1. Carregando, erro, vazio e com dados.
2. No DevTools, aba Rede, com o throttling em "Slow 3G" (ou um atraso na API falsa).
3. Porque vazio é um resultado válido (convida a criar o primeiro) e erro é uma falha (pede tentar de novo); trocar um pelo outro engana a pessoa.
