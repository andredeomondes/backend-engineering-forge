# Navegar da lista para o detalhe no React

> **Pergunta central:** como abro a página de um chamado a partir da lista, com endereço próprio que pode ser recarregado e compartilhado?

## Ideia central

Cada tela importante merece uma **URL**: `/chamados` (lista) e `/chamados/7` (detalhe). Assim a pessoa recarrega a página, usa o botão voltar e manda o link para alguém. O roteador (React Router) lê o parâmetro `:id` da URL, a página busca aquele chamado na API e trata os casos de carregando, não encontrado e erro. A lista usa **links de verdade** (`<Link>`), não `onClick` em `div`, para funcionar com teclado, botão do meio do mouse e leitor de tela.

## Modelo mental

```mermaid
flowchart LR
  L["/chamados · TicketsPage"] -->|"Link to=/chamados/7"| D["/chamados/:id · TicketDetailPage"]
  D -->|useParams → id = 7| Q["useQuery ['ticket', 7]"]
  Q -->|200| V[Mostra título, status e histórico]
  Q -->|404| N[Chamado não encontrado + voltar à lista]
  Q -->|erro| E[Mensagem + tentar de novo]
  D -->|voltar| L
```

```mermaid
classDiagram
  direction LR
  class TicketsPage {
    <<controller>>
    +render() JSX
  }
  class TicketDetailPage {
    <<controller>>
    -id: number
    +render() JSX
  }
  class TicketDetail {
    +id: number
    +title: string
    +status: Status
    +events: TicketEvent[]
  }
  class TicketEvent {
    +from: Status
    +to: Status
    +at: string
  }
  TicketsPage ..> TicketDetailPage : link por id
  TicketDetailPage ..> TicketDetail : busca na API
  TicketDetail "1" *-- "0..*" TicketEvent
  style TicketsPage fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketDetailPage fill:#bfdbfe,stroke:#1d4ed8,color:#172554
  style TicketDetail fill:#bbf7d0,stroke:#15803d,color:#052e16
  style TicketEvent fill:#bbf7d0,stroke:#15803d,color:#052e16
```

## Na prática

```tsx
const router = createBrowserRouter([
  { path: "/chamados", element: <TicketsPage /> },
  { path: "/chamados/:id", element: <TicketDetailPage />, errorElement: <NotFound /> },
]);

function TicketItem({ ticket }: { ticket: Ticket }) {
  return <li><Link to={`/chamados/${ticket.id}`}>#{ticket.id} {ticket.title}</Link></li>;
}

function TicketDetailPage() {
  const id = Number(useParams().id);
  const ticket = useQuery({ queryKey: ["ticket", id], queryFn: () => api.ticket(id), enabled: Number.isInteger(id) });
  if (!Number.isInteger(id)) return <NotFound />;
  if (ticket.isPending) return <p role="status">Carregando chamado…</p>;
  if (ticket.isError) return ticket.error.status === 404
    ? <NotFound /> : <p role="alert">{ticket.error.message} <button onClick={() => ticket.refetch()}>Tentar de novo</button></p>;
  return <article><h1>{ticket.data.title}</h1><StatusBadge status={ticket.data.status} /></article>;
}
```

1. A URL guarda o que define a tela (id, filtros); o estado local guarda o resto.
2. Valide o parâmetro: `/chamados/abc` não deve quebrar a página.
3. Ao voltar, a lista mantém filtro e rolagem (filtros na URL: `?status=open`).
4. Título da aba com o nome do chamado (`document.title`).

> [!DICA]
> Recarregue o detalhe direto pela URL. Se aparecer 404 do servidor de arquivos em produção, falta configurar o fallback do SPA para `index.html`.

> [!ATENCAO]
> Linha clicável com `onClick` numa `<div>` não abre em nova aba, não recebe foco pelo teclado e não é anunciada como link.

## Erros comuns

- Detalhe sem URL própria (modal sem rota).
- Não tratar id inválido nem 404.
- Perder os filtros ao voltar para a lista.
- `div` com `onClick` no lugar de link.

## Teste-se

1. Por que o detalhe precisa de URL própria?
2. Onde ficam os filtros da lista para sobreviver ao voltar?
3. Que estados a página de detalhe trata?

## Para registrar no seu resumo

- Uma URL por tela importante; `:id` lido com `useParams`.
- Carregando, 404 e erro tratados.
- Links de verdade, filtros na URL.

## Gabarito

1. Para poder recarregar, usar o botão voltar, abrir em nova aba e compartilhar o link de um chamado específico.
2. Na URL, como query string (`?status=open`), que o roteador lê ao voltar.
3. Id inválido, carregando, não encontrado (404), erro com tentar de novo e o chamado carregado.
