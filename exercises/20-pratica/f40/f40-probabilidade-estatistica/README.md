# Exercício · Probabilidade e estatística aplicadas

Escreva as ferramentas de comparação do Bloco 3.

- `percentil(valores, p)`: posição `ceil(p/100 × n)`, contando de 1.
- `faixa(valores, repeticoes, semente)`: bootstrap da **média**. Devolve `(baixo, alto)` com os percentis 2,5 e 97,5. A mesma semente dá o mesmo resultado.
- `comparar(a, b, semente)`: `a` e `b` são listas de 0 e 1 para as mesmas perguntas. Devolve `{"diferenca", "faixa", "veredito"}`, com veredito `"b melhor"`, `"a melhor"` ou `"inconclusivo"`. Listas de tamanhos diferentes lançam `ValueError`.

Rode com 20, 100 e 500 casos inventados e veja a faixa encolher.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-probabilidade-estatistica
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que você sorteia de novo: as notas de cada versão ou as diferenças?
2. `random.Random(semente).choices(valores, k=len(valores))` sorteia com repetição.
3. Em `comparar`, faça a lista de diferenças `b - a` e passe para `faixa`.

## Leve para o projeto

Decide se uma mudança no RAG entra ou não.
