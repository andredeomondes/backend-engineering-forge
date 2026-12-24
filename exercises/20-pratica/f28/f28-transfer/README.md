# Exercício · Variação autônoma antes dos componentes React

Faça esta variação **sem copiar** as anteriores: um filtro por status com contagem. É a ideia do React feita à mão.

- `criarFiltro(area, tickets)` desenha três botões, `Todos (n)`, `Abertos (n)` e `Fechados (n)`, e a lista. `Abertos` junta `open` e `in_progress`.
- O botão ativo tem `aria-pressed="true"`; os outros, `"false"`.
- Clicar filtra a lista. O foco **continua** no botão clicado.
- `atualizar(novos)` troca os chamados, refaz as contagens e mantém o filtro escolhido. A função devolve `{ atualizar }`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f28-transfer
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se você recriar todos os botões a cada clique, para onde vai o foco?
2. Crie os botões uma vez só. A cada mudança, altere texto, `aria-pressed` e lista.
3. Guarde os filtros numa tabela: `[nome, função que decide se entra]`.

## Leve para o projeto

Compare com o React: lá, você escreve só o `desenhar`.
