# React essencial para o TicketAtlas (só o que o fluxo usa)

> **Pergunta central:** qual é o mínimo de React para montar a tela de chamados sem me perder em teoria?

## Ideia central

O TicketAtlas precisa de três telas: **lista** de chamados, **formulário** para abrir e **detalhe** com a mudança de status. Para isso bastam componentes com props tipadas, `useState`, um efeito (ou TanStack Query) para buscar dados e eventos de formulário. O resto (context, reducers, memo) entra só quando um problema real pedir. As lições de f06 detalham cada parte. Aqui está o mapa de como elas se encaixam no projeto.

## Modelo mental

```mermaid
flowchart TD
  App --> Router
  Router --> ListPage["/chamados · TicketsPage"]
  Router --> NewPage["/chamados/novo · TicketForm"]
  Router --> Detail["/chamados/:id · TicketDetail"]
  ListPage --> Filter[StatusFilter]
  ListPage --> List[TicketList] --> Item[TicketItem]
  Detail --> Change[ChangeStatusButton]
  ListPage -. "GET /tickets" .-> API[(API)]
  NewPage -. "POST /tickets" .-> API
  Change -. "PATCH /tickets/:id/status" .-> API
```

## Na prática

Criar o front dentro do repositório do projeto:

```sh
npm create vite@latest web -- --template react-ts
cd web
npm install
npm run dev
```

No `web/vite.config.ts`, mande `/api` para o backend durante o desenvolvimento:

```ts
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": { target: "http://localhost:3000", rewrite: (p) => p.replace(/^\/api/, "") } } },
});
```

Tipos compartilhados (copie do backend ou crie um pacote `shared/`):

```ts
export type Status = "open" | "in_progress" | "closed";
export type Ticket = { id: number; title: string; status: Status };
```

1. Comece pela lista com dados fixos no código, só para a tela existir.
2. Troque pelos dados da API e trate carregando, erro e vazio.
3. Faça o formulário e atualize a lista depois de criar.
4. Por último, o detalhe e a mudança de status (mostre a mensagem do 409).

> [!DICA]
> A transição válida já existe no domínio (`canChangeStatus`). Use a mesma regra para mostrar só os botões permitidos, mas confie no 409 do servidor.

> [!ATENCAO]
> Não instale bibliotecas "por precaução". Cada dependência a mais é algo para entender, atualizar e depurar.

## Como fica a tela

![A lista de chamados que você vai construir](../../telas/ticketatlas-lista.png)

![Detalhe do chamado, com o resumo da IA](../../telas/ticketatlas-detalhe.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f26-react-base/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-react-base
```

## Erros comuns

- Começar pelo visual antes do fluxo funcionar.
- Duplicar tipos com nomes diferentes no front e no back.
- Chamar a API com URL fixa `http://localhost:3000` espalhada pelo código.
- Esquecer de atualizar a lista após criar ou mudar status.

## Teste-se

1. Quais são as três telas e que rota da API cada uma chama?
2. Para que serve o proxy do Vite?
3. Onde mora a regra de transição e quem tem a palavra final?

## Para registrar no seu resumo

- Três telas, um tipo `Ticket` compartilhado.
- Dados fixos → API → estados de rede → formulário → status.
- Regra no domínio; o servidor decide.

## Gabarito

1. Lista (`GET /tickets`), formulário (`POST /tickets`) e detalhe com mudança de status (`GET /tickets/:id` e `PATCH /tickets/:id/status`).
2. Encaminhar `/api` do servidor do Vite para a API durante o desenvolvimento, evitando CORS e URLs fixas.
3. No domínio do backend (`canChangeStatus`); o servidor tem a palavra final com o 409, e a tela só usa a regra para mostrar os botões.
