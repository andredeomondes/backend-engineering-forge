# Dados da API com TanStack Query e formulário validado com Zod

> **Pergunta central:** como paro de reescrever carregando, erro, cache e recarga à mão em cada tela?

## Ideia central

**TanStack Query** guarda o resultado de cada consulta num cache identificado por uma chave (`["tickets", status]`). Ele cuida de carregando, erro, nova tentativa, recarga ao voltar para a aba e **invalidação** depois de uma escrita. **Zod** valida o JSON que chega e o formulário que sai com o mesmo schema, e o tipo TypeScript vem dele. Juntos eliminam a maior parte do código repetido do marco anterior.

## Modelo mental

```mermaid
flowchart LR
  Q["useQuery ['tickets', status]"] -->|cache vazio ou velho| F[fetch + Zod.parse]
  F --> C[(cache)]
  C --> UI[TicketList]
  M[useMutation create] -->|sucesso| I["invalidateQueries ['tickets']"]
  I --> Q
```

## Na prática

```sh
cd web
npm install @tanstack/react-query zod
```

```ts
// web/src/schemas.ts
import { z } from "zod";
export const StatusSchema = z.enum(["open", "in_progress", "closed"]);
export const TicketSchema = z.object({ id: z.number().int(), title: z.string(), status: StatusSchema });
export const TicketListSchema = z.array(TicketSchema);
export const NewTicketSchema = z.object({ title: z.string().trim().min(1).max(80) });
export type Ticket = z.infer<typeof TicketSchema>;
```

```tsx
const queryClient = new QueryClient();
// <QueryClientProvider client={queryClient}><App /></QueryClientProvider>

function useTickets(status?: Ticket["status"]) {
  return useQuery({
    queryKey: ["tickets", status ?? "all"],
    queryFn: async () => TicketListSchema.parse(await api.list(status)),
  });
}

function useCreateTicket() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: z.infer<typeof NewTicketSchema>) => api.create(input.title),
    onSuccess: () => client.invalidateQueries({ queryKey: ["tickets"] }),
  });
}

function TicketsPage() {
  const tickets = useTickets();
  if (tickets.isPending) return <p role="status">Carregando…</p>;
  if (tickets.isError) return <p role="alert">{tickets.error.message}</p>;
  return tickets.data.length ? <TicketList tickets={tickets.data} /> : <p>Nenhum chamado.</p>;
}
```

1. A chave da query inclui tudo de que o resultado depende (o filtro de status).
2. Valide a resposta com Zod no `queryFn`: um campo renomeado na API vira erro claro.
3. Depois de criar ou mudar status, invalide `["tickets"]`.
4. Use o mesmo `NewTicketSchema` no formulário (ou com React Hook Form e `zodResolver`).

> [!DICA]
> Instale o `@tanstack/react-query-devtools` para ver as queries, as chaves e quando cada uma recarrega.

> [!ATENCAO]
> Chave igual para dados diferentes mistura o cache: `["tickets"]` para todos e para "abertos" mostra a lista errada.

## Como fica a tela

![A lista de chamados que você vai construir](../../telas/ticketatlas-lista.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f26-react-dados/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-react-dados
```

## Erros comuns

- Guardar dados da API também num `useState` e ter duas fontes de verdade.
- Esquecer a invalidação após a mutação.
- Pular a validação e quebrar a tela com um JSON inesperado.
- Chave de query sem o filtro.

## Teste-se

1. O que a chave da query identifica?
2. Para que serve `invalidateQueries`?
3. Como um schema Zod gera validação e tipo?

## Para registrar no seu resumo

- Query = leitura com cache por chave; mutation = escrita + invalidação.
- Zod valida a entrada e a saída da rede e gera o tipo.
- Uma fonte de verdade para dados do servidor.

## Gabarito

1. O dado em cache e tudo de que ele depende (por exemplo `['tickets', 'open']`).
2. Marcar consultas como velhas depois de uma escrita, para buscarem de novo e a tela mostrar o dado atualizado.
3. O schema valida em tempo de execução e `z.infer` extrai o tipo TypeScript dele.
