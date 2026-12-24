# Exercício · Técnicas de prompt: instrução, exemplos, formato e medição

Escreva duas ferramentas para trabalhar com prompts.

- `montarPrompt({ regras, exemplos, entrada })`: junta as regras, os exemplos e a entrada, cada texto de usuário entre `<chamado>` e `</chamado>`. Se o texto contiver `<chamado>` ou `</chamado>`, troque o `<` por `&lt;`, para ninguém fechar a marca antes da hora.
- `comparar({ casos, a, b })`: `a` e `b` recebem a entrada e devolvem uma promessa com o rótulo. Devolva `{ acertosA, acertosB, melhoraram, pioraram, aceitar }`. As listas trazem o `id` dos casos. `aceitar` só é `true` se B acerta mais que A e nenhum caso com `critico: true` piorou.

Depois troque as funções falsas por um modelo de verdade, com uns 20 casos seus.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-tecnicas-prompt
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se B acerta mais, em que situação você ainda recusa?
2. Rode A e B sobre o mesmo caso e guarde os dois resultados antes de contar.
3. Uma chamada que lança erro conta como erro daquele caso, não derruba a comparação.

## Leve para o projeto

Os 20 casos viram o começo do conjunto de avaliação do Bloco 3.
