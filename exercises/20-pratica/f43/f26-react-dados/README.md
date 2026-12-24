# Exercício · Dados da API com TanStack Query e formulário validado com Zod

Refaça a tela com TanStack Query e valide a resposta com Zod.

- `ticketSchema`: `id` inteiro, `title` texto e `status` da lista conhecida.
- `useTickets(api, status)`: `useQuery` com chave `["tickets", status]`. `api.list(status)` devolve `unknown`; valide antes de entregar. Resposta fora do formato vira erro da consulta.
- `useCloseTicket(api)`: `useMutation` que chama `api.close(id)` e, no sucesso, invalida **todas** as listas de chamados.
- Sem nova tentativa automática nas consultas (`retry: false`).

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-react-dados
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. Você fechou um chamado. Quais listas guardadas ficaram velhas?
2. Invalidar `["tickets"]` atinge toda chave que começa assim.
3. `z.array(ticketSchema).parse(await api.list(status))` dentro da `queryFn` já rejeita se vier errado.

## Leve para o projeto

Substitui os `useEffect` de busca do front da Plateia.
