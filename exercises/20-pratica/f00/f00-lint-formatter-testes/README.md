# Exercício · Lint, formatter e test runner configurados

Aqui você escreve o **teste**, e nós trazemos o código. `verificarTitulo(titulo)` deve devolver `true` para textos de 1 a 80 caracteres, sem contar espaços nas pontas.

Escreva `verificar(verificarTitulo)` com `assert`. Ela roda sobre uma versão correta e quatro com defeito:

- a versão correta não pode lançar erro;
- cada versão com defeito precisa lançar.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-lint-formatter-testes
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que entrada separa a versão certa de cada versão errada?
2. Teste 80 e 81 caracteres, só espaços, espaços nas pontas e um valor que não é texto.
3. Um título de 80 letras com um espaço de cada lado é válido: qual defeito ele revela?

## Leve para o projeto

Use o mesmo raciocínio no `ts-09`: um teste por fronteira.
