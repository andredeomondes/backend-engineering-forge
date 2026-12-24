# Exercício · Custo e latência: cache de prompt, batch, roteamento e p95

Escreva três peças.

- `chaveDeCache({ pergunta, papel, versaoGuias, prompt, modelo })`: texto igual para perguntas que diferem só em caixa, espaços e pontuação **final**. Qualquer outro campo diferente muda a chave. Um campo ausente lança erro: cache sem permissão é vazamento.
- `rotear({ caso, barato, caro, valido })`: chama `barato(caso)`. Se `valido(saida)`, devolve `{ saida, modelo: "barato", usd }`. Se não for válido ou lançar erro, chama `caro(caso)` e devolve `modelo: "caro"`, com `usd` **somado**. `caso.dificil` vai direto ao caro. Cada modelo devolve `{ saida, usd }`; um erro pode ter `usd`.
- `valeRotear({ usdBarato, usdCaro, fracaoQueSobe })`: `{ medio, economia }`. `medio` é o custo por caso com roteamento; `economia`, a fração economizada em relação a mandar tudo ao caro, que pode ser negativa.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f51-custo-latencia
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Duas pessoas fazem a mesma pergunta. Quando a resposta guardada de uma serve para a outra?
2. Monte a chave com `JSON.stringify` de uma lista: juntar com `-` pode criar chaves iguais para campos diferentes.
3. Todo caso paga o barato; só a fração que sobe paga também o caro.

## Leve para o projeto

Compare antes e depois com os mesmos evals na Plateia.
