# Exercício · Pedra/papel/tesoura com rodada, placar e reinício

Separe a **regra** da **tela**. Escreva `criarJogo(sortear)`, sem tocar no DOM; depois ligue a uma página sua.

- `sortear()` devolve `"pedra"`, `"papel"` ou `"tesoura"`. Vem de fora para o teste controlar.
- `jogar(escolha)` devolve `{ maquina, resultado }`, com `"vitória"`, `"derrota"` ou `"empate"`. Escolha inválida lança erro e não muda o placar.
- `estado` devolve `{ voce, maquina, rodadas, fim }`. O jogo termina em 3 pontos; `fim` é `"você"`, `"máquina"` ou `null`.
- Jogar depois do fim lança erro. `reiniciar()` zera tudo.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f28-game
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que o sorteio não pode estar escondido dentro da função?
2. Uma tabela `vence = { pedra: "tesoura", ... }` evita nove `if`.
3. Calcule `fim` a partir do placar em vez de guardar outra variável.

## Leve para o projeto

A mesma separação aparece na Plateia: regra pura de um lado, tela do outro.
