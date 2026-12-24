# Exercício · Operação: SLO, alerta, backup, restore e rollback

Escreva o conferente do ensaio e use-o com o seu restore de verdade.

- `medir(eventos)`: `[{ em, tipo }]`, com `em` em milissegundos e tipos `incidente`, `ultimo_dado`, `banco_pronto`, `conferido` e `no_ar`. Devolve `{ rpoMin, rtoMin, etapas }`, em minutos. `rpoMin` vai do último dado ao incidente; `rtoMin`, do incidente até `no_ar`. `etapas` tem `restaurar`, `conferir` e `religar`. Falta um evento, ou estão fora de ordem: lança erro que cita o tipo.
- `conferir(original, restaurado, { toleranciaMin })`: cada lado é `{ tabelas: { nome: quantidade }, maisRecente }`. Devolve a lista de problemas:
  - `tabela ausente: X`;
  - `X: perdeu N linhas`, se perdeu mais de 1% e o restaurado é menor. Tabela que tinha linhas e ficou vazia **sempre** é problema;
  - `dado mais recente: N min atrás`, se passou da tolerância.
- `aprovado({ rpoMin, rtoMin }, meta, problemas)`: `true` só se cumpriu as duas metas e não há problemas.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f51-operacao
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma tabela com 50 linhas que voltou com zero perdeu "só 50 linhas"?
2. Procure cada tipo com `find` e valide a sequência antes das contas.
3. Arredonde os minutos para uma casa: `Math.round(ms / 6000) / 10`.

## Leve para o projeto

O resultado entra no `docs/runbook.md` da Plateia, com a data do ensaio.
