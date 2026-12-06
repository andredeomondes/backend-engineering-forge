# Adivinhe um número de 1 a 100 em até 7 palpites | DSA no quadro

Um jogo de adivinhação vira busca binária em JavaScript. Veja como essa estratégia ajuda a encontrar um pedido e compare cinco formas de crescimento do custo, de `O(1)` a `O(n²)`.

## Capítulos

```text
00:00 Pense num número de 1 a 100
00:28 Busca binária no quadro
01:31 Do jogo ao software
03:13 O(1), O(log n), O(n), O(n log n) e O(n²)
05:36 Três desafios do Forge
07:07 Conclusão
```

## Exercícios do Forge

Pause depois de ler o enunciado e escreva sua tentativa. Use as saídas abaixo para conferir. O Forge oferece os arquivos e testes em JavaScript. Se preferir Python, use as mesmas entradas e saídas na sua versão.

[Postagem do episódio](https://andredeomondes.dev/posts/dsa-no-quadro-busca-binaria) · [Material da série e correções comentadas](https://github.com/andredeomondes/backend-engineering-forge/blob/master/docs/series/dsa-no-quadro/README.md)

1. **`countHalvingSteps(n)`** — Receba um inteiro positivo e conte quantas divisões inteiras por dois são necessárias até chegar a `1`. Respostas esperadas: `1 → 0`, `8 → 3`, `16 → 4` e `100 → 6`. [Enunciado na Unidade 27](https://github.com/andredeomondes/backend-engineering-forge/blob/master/exercises/01-javascript-core/unit-27-big-o-basics/README.md#exercícios-fundamentais-8)
2. **`sumArray(arr)`** — Some os valores do array. Respostas esperadas: `[1, 2, 3, 4] → 10` e `[] → 0`. [Enunciado na Sessão 01 de DSA](https://github.com/andredeomondes/backend-engineering-forge/blob/master/exercises/12-dsa-algorithms/session-01-big-o-arrays/README.md#exercícios-fundamentais)
3. **`countAllPairsNested(arr)`** — Com dois laços, conte as duplas de posições `i < j`. Respostas esperadas: `[1, 2, 3, 4] → 6`, `[1] → 0` e `[] → 0`. Caso extra do vídeo: oito itens dão `28`. [Enunciado na Unidade 27](https://github.com/andredeomondes/backend-engineering-forge/blob/master/exercises/01-javascript-core/unit-27-big-o-basics/README.md#exercícios-fundamentais-8)

Para rodar só os testes desses exercícios, execute a partir da raiz do [Backend Engineering Forge](https://github.com/andredeomondes/backend-engineering-forge).

```sh
node --test --test-name-pattern="countHalvingSteps|countAllPairsNested" exercises/01-javascript-core/unit-27-big-o-basics/exercises.test.js
node --test --test-name-pattern="sumArray" exercises/12-dsa-algorithms/session-01-big-o-arrays/exercises.test.js
```

O exemplo de adivinhar um número foi inspirado no [capítulo 1 de Entendendo Algoritmos, de Aditya Bhargava](https://livebook.manning.com/learn/grokking-algorithms-second-edition/chapter-1).

## Trilha sonora

```text
Song: Beave - Talk [NCS Release] (Instrumental)
Music provided by NoCopyrightSounds
Free Download/Stream: https://ncs.io/Talk
Watch: https://youtu.be/uZi8_rnqgHg

Song: Extra Terra & N3b - Silence [NCS Release] (Instrumental)
Music provided by NoCopyrightSounds
Free Download/Stream: https://ncs.io/en_silence

Song: Max Brhon - Cyberpunk [NCS Release]
Music provided by NoCopyrightSounds
Free Download/Stream: https://ncs.io/cyberpunk
```
