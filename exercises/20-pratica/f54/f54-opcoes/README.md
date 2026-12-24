# Exercício · Apresentar opções: custo, prazo, risco e uma recomendação

Escreva `comparar(opcoes, limites)`, que prepara a conversa.

- Cada opção tem `{ nome, resolve: string[], semanas, custoMes, piora }`. `limites` tem `{ dor, semanas, custoMes }`.
- Uma opção é descartada pelo **primeiro** motivo que valer, nesta ordem: `"não resolve: DOR"`, `"passa do prazo"`, `"passa do custo"` e `"não diz o que piora"` (`piora` em branco). Igual ao limite é aceito.
- Devolve `{ mostrar, descartadas, recomendada, aviso }`:
  - `mostrar`: nomes das que sobraram, até 3, na ordem: resolve mais dores, menos semanas, menor custo, nome.
  - `descartadas`: `[{ nome, motivo }]`, na ordem recebida.
  - `recomendada`: o primeiro de `mostrar`, ou `null`.
  - `aviso`: `"nenhuma opção cabe nos limites"`, `"só uma opção: explique por quê"` ou `null`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f54-opcoes
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se nada cabe no prazo, é melhor esconder isso ou contar logo?
2. Uma função `motivo(opcao)` que devolve texto ou `null` separa as duas listas.
3. Para ordenar por vários critérios, some comparações com `||`: `b.resolve.length - a.resolve.length || a.semanas - b.semanas || ...`.

## Leve para o projeto

Use na conversa em que o organizador escolhe o tamanho da v1.
