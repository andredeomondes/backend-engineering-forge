# Exercício · Resultado: antes e depois, com o tamanho da amostra

Escreva `resumir(medidas)`, que escreve o resultado sem exagero.

- Cada medida tem `{ nome, unidade, antes: number[], depois: number[], melhor: "menor" | "maior" }`.
- Devolve uma linha por medida: `{ nome, antes, depois, veredito, frase }`, com `antes` e `depois` como **medianas** (com quantidade par, a média das duas do meio), arredondadas para uma casa.
- `veredito`: `"sem dados"` se faltar um dos lados; `"poucos dados"` se um dos lados tiver menos de 3 valores; `"sem mudança"` se a diferença for menor que 5% do `antes`; senão, `"melhorou"` ou `"piorou"`.
- `frase`: `"NOME: de 42 para 11 min (3 antes, 3 depois)"`. Com `"poucos dados"`, termina com `; poucos dados para concluir`. Com `"sem dados"`, é só `"NOME: sem dados"`, com `antes` e `depois` em `null` no lado que faltar.
- Não altere as listas recebidas. As linhas saem com o que **piorou** primeiro; o resto fica na ordem recebida.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f54-resultado
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que o que piorou aparece primeiro?
2. `toSorted((a, b) => a - b)` devolve uma lista nova e ordena números de verdade.
3. Se `antes` for zero, qualquer diferença conta como mudança: compare com `Math.abs(depois - antes) < Math.abs(antes) * 0.05 || depois === antes`.

## Leve para o projeto

Vira a seção "Resultado" do README da Plateia e a primeira história da sua entrevista.
