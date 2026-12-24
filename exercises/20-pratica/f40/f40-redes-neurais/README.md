# Exercício · Redes neurais e deep learning em nível conceitual

Treine um neurônio em Python puro, para reta `y = peso × x + viés`.

- `perda(peso, vies, dados)`: média dos erros ao quadrado, com `dados` em pares `(x, y)`.
- `gradiente(peso, vies, dados)`: devolve `(d_peso, d_vies)`. São as médias de `2 × erro × x` e `2 × erro`, com erro igual a previsão menos real.
- `treinar(dados, taxa, passos)`: começa em `0, 0` e devolve `(peso, vies, historico)`, com a perda **antes** de cada passo.

Depois mude a taxa para `0.5` e veja a perda explodir.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-redes-neurais
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o gradiente é negativo, o peso deve subir ou descer?
2. Calcule os dois gradientes com os pesos antigos e só então atualize os dois.
3. O teste confere seu gradiente por diferença: `(perda(p + h) - perda(p - h)) / 2h`.

## Leve para o projeto

Ajuda a entender fine-tuning e por que ele precisa de dados bons.
