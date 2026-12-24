# Exercício · Consumo de API e estados de carregamento/erro

Escreva o módulo de acesso à API e a tela com os quatro estados.

- `criarApi(fetchFn)` devolve `{ list(signal) }`, que chama `/api/tickets`. Status ruim lança `Error` com o campo `error` do corpo ou `Erro 500` se o corpo não for JSON.
- `TicketsPage({ api })`: carregando com `role="status"`; lista; `Nenhum chamado por aqui`; erro com `role="alert"`, a mensagem e o botão `Tentar de novo`.
- Se a página sair da tela, a chamada é cancelada.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f06-consumo-api
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quantas variáveis booleanas você precisa para quatro estados que não acontecem juntos?
2. Um estado só, com união: `{ state: "loading" } | { state: "error", message } | ...`.
3. Guarde uma `versao` no estado e ponha na lista do `useEffect`: tentar de novo é somar 1.

## Leve para o projeto

`criarApi` vira o `api.ts` do front da Plateia.
