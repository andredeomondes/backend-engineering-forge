# Exercício · Lista de chamados e API com loading e erro

Escreva `mostrarChamados(area, buscar)`, com os quatro estados da tela da aula. `buscar` tem a forma do `fetch`.

- **Carregando:** texto `Carregando chamados…` e `aria-busy="true"` na área.
- **Lista:** `<ul>` com um `<li>` por chamado, com o título. O título vem de usuário: use `textContent`, nunca `innerHTML`.
- **Vazio:** `Nenhum chamado por aqui`.
- **Erro:** elemento com `role="alert"` e um botão `Tentar de novo`, que busca outra vez. Status fora de 200 a 299 **é** erro, mesmo sem exceção.
- Chame `buscar("/api/tickets")`. No fim, `aria-busy` vira `"false"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f28-fetch
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. O `fetch` lança erro quando a resposta é 500?
2. Escreva uma função `desenhar(...elementos)` que limpa a área com `replaceChildren` e põe o estado novo.
3. O botão de tentar de novo só chama a mesma função de carregar.

## Leve para o projeto

No React, estes quatro estados aparecem em toda tela que busca dados.
