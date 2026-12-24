# Exercício · Hooks e efeitos colaterais

Escreva `useTickets(status, buscar)`, um hook que busca de novo quando o status muda.

- Devolve `{ state: "loading" }`, `{ state: "ready", tickets }` ou `{ state: "error" }`.
- `buscar(status, signal)` recebe um `AbortSignal`.
- **Corrida:** se o status mudar antes da resposta, a resposta antiga é ignorada, mesmo que chegue por último, e o sinal dela é abortado.
- Ao trocar o status, volta para `loading`.
- Ao desmontar, aborta. Um cancelamento não é erro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f06-hooks-efeitos
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. O usuário clica em "Abertos" e logo em "Fechados". Qual resposta chega primeiro?
2. A função devolvida pelo `useEffect` roda antes do próximo efeito e ao desmontar.
3. Crie o `AbortController` dentro do efeito e confira `signal.aborted` antes de cada `setState`.

## Leve para o projeto

O TanStack Query resolve isso por você; agora você sabe o que ele evita.
