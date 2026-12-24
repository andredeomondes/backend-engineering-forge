# Exercício · React essencial: componentes, props, estado e efeitos (só o que o fluxo usa)

Escreva os dois primeiros componentes da tela de chamados.

- `TicketItem({ ticket })`: um `<li>` com o título num `h2` e o status em português: `Aberto`, `Em atendimento` ou `Fechado`.
- `TicketList({ tickets })`: a lista, com `key` estável, e acima dela o total: `1 chamado` ou `3 chamados`. Sem itens, mostra `Nenhum chamado por aqui`, sem `<ul>`.
- Um botão `Esconder fechados`, que vira `Mostrar fechados`. O total conta só o que aparece.

O total é **calculado** na renderização. Guardar em `useState` algo que dá para calcular é a origem de muita tela desatualizada.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-react-base
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quais informações desta tela mudam sozinhas, e quais só dependem de outras?
2. Só uma coisa precisa de `useState`: se os fechados estão escondidos.
3. A `key` é `ticket.id`. O índice confunde o React quando a ordem muda.

## Leve para o projeto

São os componentes da tela Lista da Plateia.
