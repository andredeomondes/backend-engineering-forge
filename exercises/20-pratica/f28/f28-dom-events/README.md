# Exercício · JS no navegador, DOM e eventos de clique

Escreva `ligarLista(ul, aoAssumir)`, com **um único** ouvinte de clique na `<ul>`.

- Cada `<li data-id="7">` tem um botão com `data-acao="assumir"`, que pode ter um ícone dentro.
- Ao clicar no botão, ou no ícone, chama `aoAssumir(7)`, com o id numérico.
- Depois, o botão fica desabilitado e com o texto `Assumido`. Clique fora do botão não faz nada.
- Itens acrescentados **depois** também funcionam.
- Devolve uma função que desliga o ouvinte.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f28-dom-events
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se cada botão tivesse o próprio ouvinte, quem cuidaria dos itens novos?
2. `event.target` pode ser o ícone. `event.target.closest("[data-acao='assumir']")` acha o botão.
3. O id está em `botao.closest("li").dataset.id`, como texto.

## Leve para o projeto

O React faz algo parecido por dentro: um ouvinte na raiz.
