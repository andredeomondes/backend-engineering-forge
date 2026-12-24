# Exercício · Escopo de uma página: o que entra, o que fica fora e a meta

Escreva `revisarEscopo(escopo)`, que devolve a lista de problemas, na ordem abaixo. Lista vazia significa que dá para mostrar ao organizador.

O escopo tem `{ dores: string[], entra: [{ item, dor }], fora: string[], meta: { nome, hoje, desejado, comoMedir } | null }`.

1. `"sem itens"` se `entra` estiver vazio; `"itens demais: N"` se passar de 5.
2. Para cada item, na ordem: `"sem dor: ITEM"` se a `dor` não estiver em `dores`.
3. Para cada item que também estiver em `fora`: `"dentro e fora: ITEM"`. Ignore maiúsculas e espaços nas pontas.
4. `"nada ficou fora"` se `fora` estiver vazio.
5. `"sem meta"` se `meta` for `null`. Se existir: `"meta sem número"` quando `hoje` ou `desejado` não for número finito; `"meta igual a hoje"` quando forem iguais; `"meta sem medição"` quando `comoMedir` estiver em branco.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f54-escopo
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Zero é um número válido para "desejado"?
2. `Number.isFinite(valor)` recusa texto, `null`, `NaN` e infinito de uma vez só.
3. Normalize com uma função curta `limpo = (t) => t.trim().toLowerCase()` e compare com um `Set`.

## Leve para o projeto

Escreva `docs/escopo.md` no repositório da Plateia e passe os dados por esta função antes de mostrar a alguém.
