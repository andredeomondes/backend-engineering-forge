# Exercício · GitHub Actions com evals, smoke, rollback e alarme de gasto na AWS

Escreva o piloto do deploy.

- `fumaca(passos)`: cada passo é `{ nome, rodar(contexto), limpar?(contexto) }`. Roda em ordem, com um `contexto` compartilhado. Para no primeiro erro. No fim, chama `limpar` dos passos que **rodaram com sucesso**, na ordem inversa, mesmo com falha; erro em `limpar` não impede as outras. Devolve `{ ok, falhou, erro }`, com `falhou` igual ao nome do passo ou `null`.
- `decidir(antiga, nova, regras)`: métricas `{ n, erros, p95, usd }`. `regras`: `{ minimo, erroMax, p95Max, usdMax }`. Devolve, nesta ordem:
  - `"voltar"` se a nova já tem `erros` maior ou igual a 5 e taxa de erro acima da antiga mais `erroMax`, **mesmo** com poucos dados;
  - `"esperar"` se `nova.n < minimo`;
  - `"voltar"` se a taxa de erro passa da antiga mais `erroMax`, se o p95 passa de `antiga.p95 * p95Max`, ou se o custo **por requisição** passa do antigo vezes `usdMax`;
  - `"seguir"`.
- `podeGastar({ gasto, teto, estimado })`: `false` se a próxima chamada passaria do teto.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-recovery-validation
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um desastre evidente precisa esperar a amostra mínima?
2. Guarde num array os passos que deram certo e percorra de trás para a frente num `finally`.
3. Compare taxas, e não quantidades: `erros / n`.

## Leve para o projeto

Liga os evals, a fumaça e a volta no pipeline da Plateia.
