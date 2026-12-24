# Exercício · Métricas e traces com OpenTelemetry (TS → Python)

Escreva duas peças.

**`class Histograma`**, com `new Histograma(limites)` em ordem crescente:

- `observar(valor, rotulos)`: soma 1 na primeira faixa em que `valor <= limite`, ou na última, sem limite. Rótulos permitidos: `rota`, `metodo` e `status`; outro nome lança erro.
- `percentil(p, filtro)`: junta as séries que casam com o `filtro` e devolve o **limite superior** da faixa em que cai a observação `ceil(p/100 * total)`. Última faixa: `Infinity`. Sem dados: `null`.
- `taxaDeErro(filtro)`: fração com `status` de 500 a 599. Sem dados: `null`.

**`continuar(traceparent, novoId)`**: devolve `{ traceId, parentId, header }`. Header válido: mantém o trace, `parentId` é o span recebido e `header` leva um span novo. Ausente, malformado ou com ids só de zeros: começa um trace novo, com `parentId: null`. `novoId(bytes)` devolve hexadecimal.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-metricas-traces
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um header malformado deve derrubar a requisição?
2. Guarde as séries num `Map` com `JSON.stringify` dos rótulos em ordem fixa.
3. `/^00-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$/` valida o formato.

## Leve para o projeto

No projeto, o OpenTelemetry faz as duas; confira se o Python aparece no mesmo trace.
