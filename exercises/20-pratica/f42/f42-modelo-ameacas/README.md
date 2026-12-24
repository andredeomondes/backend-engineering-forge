# Exercício · Modelo de ameaças

Transforme o desenho do sistema em uma lista de ataques para testar.

`ameacasDe(fluxo)` devolve os tipos de ameaça, sempre nesta ordem. Se `de` e `para` forem a mesma zona, devolve `[]`.

| Tipo | Quando aparece |
|---|---|
| `falsificacao` | ninguém é identificado, e o fluxo muda algo ou leva dado `"pessoal"` |
| `vazamento` | leva dado `"pessoal"` e não confere o dono |
| `repudio` | muda algo e não registra quem fez |
| `abuso` | vem de `"fora"` e não tem limite de uso |
| `injecao` | texto livre chega à IA, e o fluxo muda algo ou leva dado `"pessoal"` |

`pendentes(ameacas)`: risco é `chance * dano`, cada um de 1 a 3. Devolve `{ fluxo, tipo, risco }` das que têm risco 4 ou mais e estão **sem teste**. Texto vazio ou só com espaços também é sem teste. Maior risco primeiro; no empate, ordem alfabética de `fluxo`. A lista recebida não muda.

`semRegra(rotas, papeis, matriz)`: devolve `"rota papel"` para cada combinação que a matriz não diz, na ordem de `rotas` e depois de `papeis`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-modelo-ameacas
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Em `ameacasDe`, dê nome às duas perguntas que se repetem: "muda algo?" e "leva dado pessoal?".
2. Ordenar uma cópia: `[...lista].sort(...)` ou `toSorted`. Para texto, `localeCompare`.
3. Um papel chamado `constructor` existe em todo objeto. `Object.hasOwn` pergunta só pelo que você escreveu.

## Leve para o projeto

A lista vira `docs/ameacas.md`, e a matriz vira a tabela do topo de `aceite/seguranca.test.ts`.
