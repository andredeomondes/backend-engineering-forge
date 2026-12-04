# DSA no quadro

Série do Backend Engineering Forge para começar com um problema que dá pra desenhar, passar para o código e medir como o trabalho cresce.

## Episódio 01 · Adivinhe um número de 1 a 100

[Leia a postagem do episódio no site](https://andredeomondes.dev/posts/dsa-no-quadro-busca-binaria).

Imagine que o número é 73. Comece pelo meio e use a resposta de cada palpite para manter apenas o lado onde o alvo ainda pode estar. Arredondando o meio para baixo, os palpites são **50 → 75 → 62 → 68 → 71 → 73**. Foram seis nessa partida. No pior caso, são até sete para 100 candidatos.

O mesmo raciocínio serve para encontrar um ID em uma lista de pedidos que já está ordenada. Para um milhão de IDs em memória, uma busca linear pode consultar um milhão de posições. A binária pode consultar até 20. Essas contagens medem o trabalho da busca. Para prever a latência real, também importa saber quanto custa acessar os dados e se foi necessário ordenar ou carregar a lista primeiro.

| Crescimento | Pergunta no quadro |
| --- | --- |
| `O(1)` | Quanto custa ler a primeira posição de um array em memória? |
| `O(log n)` | Quantas vezes posso reduzir a busca à metade? |
| `O(n)` | Quantas visitas preciso fazer para somar todos os pedidos? |
| `O(n log n)` | Quanto custa dividir e reunir as partes em uma ordenação como merge sort? |
| `O(n²)` | Quantas duplas existem se cada pessoa cumprimentar todas as outras uma vez? |

## Desafios e correções comentadas

Faça uma tentativa e rode os testes antes de abrir cada correção. O repositório fornece a suíte em JavaScript. Em Python, use os mesmos casos para conferir o retorno.

### 1. Conte os cortes

Implemente `countHalvingSteps(n)`. Receba um inteiro positivo e conte quantas divisões inteiras por dois são necessárias até chegar a um.

**Saídas esperadas** — `1 → 0`, `8 → 3`, `16 → 4`, `100 → 6`.

[Enunciado e testes da unidade 27](../../../exercises/01-javascript-core/unit-27-big-o-basics/)

<details>
<summary>Correção comentada após a tentativa</summary>

Para `8`, compare os valores `8 → 4 → 2 → 1`. Existem três mudanças. Começar em `1` exige zero mudanças. Para `100`, os cortes chegam a um em seis etapas. O jogo ainda pode precisar consultar o candidato final, por isso o pior caso da busca para 100 candidatos é de sete palpites. Um contador que inclui o valor inicial costuma errar por um.

</details>

### 2. Some os valores

Implemente `sumArray(arr)`. Receba um array de números e devolva a soma. Para o array vazio, devolva zero.

**Saídas esperadas** — `[1, 2, 3, 4] → 10` e `[] → 0`.

[Enunciado e testes da sessão DSA 01](../../../exercises/12-dsa-algorithms/session-01-big-o-arrays/)

<details>
<summary>Correção comentada após a tentativa</summary>

Para `[1, 2, 3, 4]`, os totais esperados após cada visita são `1, 3, 6, 10`. Se mudar só o último valor, o total pode mudar. Isso mostra por que a função precisa considerar todas as posições. Um total guardado durante a varredura ocupa espaço extra constante.

</details>

### 3. Conte as duplas

Implemente `countAllPairsNested(arr)` com dois laços. Conte cada par de posições `i < j` uma vez.

**Saídas esperadas** — `[1, 2, 3, 4] → 6`, `[1] → 0` e `[] → 0`. Com oito itens, confira `28`.

[Enunciado e testes da unidade 27](../../../exercises/01-javascript-core/unit-27-big-o-basics/)

<details>
<summary>Correção comentada após a tentativa</summary>

Para quatro posições, a primeira posição forma três duplas. A segunda forma duas que ainda faltavam, e a terceira forma uma. O total é seis. Se apareceu 12, procure pares contados nas duas ordens. Se apareceu 16, confira também a diagonal. Como o total é `n × (n − 1) / 2`, o crescimento é quadrático mesmo quando cada dupla só conta uma vez.

</details>

### Rode só os três conjuntos de testes

```sh
node --test --test-name-pattern="countHalvingSteps|countAllPairsNested" exercises/01-javascript-core/unit-27-big-o-basics/exercises.test.js
node --test --test-name-pattern="sumArray" exercises/12-dsa-algorithms/session-01-big-o-arrays/exercises.test.js
```

O jogo vem do [capítulo 1 de Entendendo Algoritmos, de Aditya Bhargava](https://livebook.manning.com/learn/grokking-algorithms-second-edition/chapter-1). O exemplo dos pedidos aplica o mesmo raciocínio ao backend.
