# Lista e formulário React conectados à API

> **Pergunta central:** como faço a lista e o formulário conversarem com a API real, mantendo a tela coerente depois de cada ação?

## Ideia central

A lista lê `GET /tickets`. O formulário escreve com `POST /tickets` e, ao dar certo, a lista precisa refletir o novo chamado. Há dois caminhos: **buscar de novo** a lista (simples e sempre correto) ou **adicionar localmente** o chamado devolvido pela API (rápido, mas é preciso cuidar da consistência). Comece buscando de novo. Centralize as chamadas num módulo `api.ts` para não espalhar `fetch` pela interface.

## Modelo mental

```mermaid
sequenceDiagram
  actor U as Usuário
  participant F as TicketForm
  participant P as TicketsPage
  participant API as API
  P->>API: GET /tickets
  API-->>P: 200 [..]
  U->>F: digita título e envia
  F->>API: POST /tickets
  alt 201
    API-->>F: Ticket
    F->>P: onCreated()
    P->>API: GET /tickets (recarrega)
  else 400
    API-->>F: { error }
    F-->>U: mostra a mensagem no campo
  end
```

## Na prática

```ts
// web/src/api.ts
const base = "/api";
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(base + path, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    credentials: "include",
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? `Erro ${response.status}`);
  return body as T; // valide com Zod no marco seguinte
}
export const api = {
  list: (status?: Status) => request<Ticket[]>(`/tickets${status ? `?status=${status}` : ""}`),
  create: (title: string) => request<Ticket>("/tickets", { method: "POST", body: JSON.stringify({ title }) }),
  changeStatus: (id: number, to: Status) =>
    request<Ticket>(`/tickets/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: to }) }),
};
```

```tsx
function TicketsPage() {
  const [version, setVersion] = useState(0);
  const remote = useTickets(version);             // efeito de f06-consumo-api
  return (
    <>
      <TicketForm onCreate={async ({ title }) => { await api.create(title); setVersion((v) => v + 1); }} />
      {/* carregando, erro, vazio ou lista */}
    </>
  );
}
```

1. Um módulo `api.ts` com uma função por rota.
2. Erro da API vira `Error` com a mensagem do servidor, que o formulário mostra.
3. Depois de criar ou mudar status, recarregue a lista.
4. Teste no navegador com a API desligada e com um título de 81 caracteres.

> [!DICA]
> Abra a aba **Rede** do DevTools e confira método, status e corpo de cada chamada. É o jeito mais rápido de saber se o problema está no front ou na API.

> [!ATENCAO]
> Se a API está em outra origem sem proxy, o navegador bloqueia por **CORS**. Em desenvolvimento use o proxy do Vite. Em produção, configure CORS no servidor só para a origem do front.

## Como fica a tela

![A lista de chamados que você vai construir](../../telas/ticketatlas-lista.png)

![Abrir chamado: erro no campo, envio em andamento e falha de rede](../../telas/ticketatlas-abrir.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f26-react/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-react
```

## Erros comuns

- `fetch` espalhado em vários componentes.
- Ignorar o corpo do erro e mostrar "Erro 400".
- Lista que não atualiza depois de criar.
- Desligar o CORS com `*` e cookies ao mesmo tempo.

## Teste-se

1. Qual a vantagem de recarregar a lista em vez de editar o estado local?
2. Por que centralizar as chamadas em `api.ts`?
3. Como o DevTools ajuda a separar bug de front e de back?

## Para registrar no seu resumo

- `api.ts` com uma função por rota e erro com mensagem.
- Criar → recarregar a lista.
- Proxy no dev; CORS restrito em produção.

## Gabarito

1. A tela sempre mostra o que o servidor tem, sem reproduzir regras do servidor no cliente.
2. Uma função por rota num lugar só: URL base, cabeçalhos e tratamento de erro iguais, fáceis de mudar e testar.
3. Na aba Rede você vê método, status e corpo: se a resposta está certa e a tela errada, o bug é do front; se a resposta está errada, é da API.
