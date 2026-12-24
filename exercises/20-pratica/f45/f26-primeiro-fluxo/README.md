# Exercício · Primeiro fluxo HTTP: especificação, testes e debugging em ts-09

O código abaixo "funciona", mas três pessoas reclamaram. Ache os três defeitos **pelo teste**, não lendo o código primeiro.

Para cada um, siga o ciclo e anote no seu resumo:

1. **esperado** e **obtido**, copiados da falha;
2. uma **hipótese** sobre a causa;
3. uma observação que confirma ou derruba a hipótese (um `console.log` ou um breakpoint com `node --inspect-brk`);
4. a menor correção que deixa o teste verde.

Corrija um defeito por vez e rode os testes entre eles.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-primeiro-fluxo
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Qual foi a menor entrada que mostrou o erro?
2. `sort` muda a lista original. `includes` procura pedaços. O que cada um faz com seus dados?
3. Compare o dado antes e depois da chamada: quem mais guarda uma referência a ele?

## Leve para o projeto

Registre no `ts-09` um bug com entrada, esperado, obtido, hipótese e teste de regressão.
