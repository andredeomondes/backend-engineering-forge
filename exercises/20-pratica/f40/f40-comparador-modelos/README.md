# Exercício · Projeto: comparador de modelos com métricas

Escreva o comparador. Cada resultado é um `dict` com `modelo`, `caso`, `certo` (`bool`), `valido` (`bool`), `ms` e `usd`.

- `resumir(resultados)`: por modelo, `{"acerto", "invalidos", "p95", "usd_por_acerto", "n"}`. Resposta inválida conta como erro, mesmo com `certo` verdadeiro. `usd_por_acerto` é o custo **total** dividido pelos acertos; sem acerto, `None`.
- `escolher(resumo, minimos)`: `minimos` tem `acerto`, `p95` (máximo) e `invalidos` (máximo). Devolve `(modelo, eliminados)`. O escolhido passa em tudo e tem o menor `usd_por_acerto`, ou `None` se ninguém passa. `eliminados` é `{modelo: [critérios que falharam]}`, na ordem `acerto`, `p95`, `invalidos`.
- Se os modelos não rodaram **os mesmos casos, o mesmo número de vezes**, `resumir` lança `ValueError`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-comparador-modelos
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um modelo que errou metade custa o mesmo por resposta útil?
2. Agrupe com `defaultdict(list)` e compare os casos com `Counter`.
3. Percentil 95: ordene e pegue a posição `ceil(0,95 × n)`, contando de 1.

## Leve para o projeto

O relatório acompanha o ADR de escolha de modelo da Plateia.
