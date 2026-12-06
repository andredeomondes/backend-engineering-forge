# DSA no quadro · Adivinhe um número de 1 a 100

**Duração estimada** — 7min40s, com pausas para prever resultados. A demonstração usa JavaScript. Os três desafios vêm das unidades `js-27` e `dsa-01` do Forge. Os exemplos servem também para quem quiser escrever a própria versão em Python.

## 00:00–00:25 · Abertura

> Pensa num número de 1 a 100. Guarda aí. Eu vou chutar 50. Você só pode me dizer se o seu número é maior, menor ou se eu acertei. Se for maior, posso riscar do 1 ao 50 de uma vez. Será que dá pra acertar qualquer número em até sete palpites? E o que isso tem a ver com encontrar um pedido num sistema? Vamos jogar pra descobrir.

**Edição** — Escreva `1–100` como um traço de giz. Marque `50`, deixe um segundo para a resposta e risque `1–50` no primeiro “é maior”.

## 00:25–00:29 · Vinheta da série

> DSA no quadro.

**Edição** — Suba a trilha NCS. A régua do jogo se recolhe e vira os colchetes da vinheta.

## 00:29–01:30 · Capítulo 1 · Corte pela metade

**Vinheta narrada** — “Um palpite pode eliminar metade da lista.”

> Vou usar 73 pra gente conseguir acompanhar junto. Chutei 50 e ouvi “é maior”. Agora só pode estar entre 51 e 100. Chuto no meio de novo, 75. Dessa vez, é menor. Então o jogo ficou entre 51 e 74. Repara na única regra que eu repeti. Olho pro meio do intervalo que sobrou e uso a resposta pra decidir qual lado continua. O próximo é 62. Depois 68, 71 e, enfim, 73. Seis palpites nesse jogo.
>
> E se eu tivesse chutado 1, 2, 3, até chegar lá? Seriam 73. O número escolhido muda o resultado da partida, então vamos olhar também pro pior caso. Entre 1 e 100, chutar em ordem pode custar 100 tentativas. Cortar o intervalo ao meio precisa de, no máximo, sete. Essa é a busca binária.

**Edição** — Revele um palpite por vez e mostre o intervalo restante com contorno amarelo. Faça o contador reagir a cada palpite. Na comparação final, deixe o quadro mostrar `100 × 7` como dois contadores separados, com o selo **pior caso** acima dos dois.

## 01:30–03:08 · Capítulo 2 · Do jogo ao software

**Vinheta narrada** — “Agora troca o número secreto por um pedido.”

> Imagina que um serviço exportou os pedidos do dia já ordenados pelo ID. Você carregou essa lista em memória e precisa conferir muitos IDs nela. Pra achar o pedido 73, dá pra repetir nosso jogo. Abro o pedido do meio. Se o ID dele for menor que 73, o alvo só pode estar à direita. Por quê? Porque todos os IDs à esquerda são menores ainda. Se os pedidos estiverem fora de ordem, eu perco essa garantia.
>
> No JavaScript, eu guardo o primeiro e o último índice em duas variáveis. A cada passagem, calculo o índice do meio e leio o ID naquela posição. Se encontrou, retorna o índice. Se o ID do meio é menor, a busca começa depois dele. Se é maior, a busca termina antes dele. Quando o início passa do fim, o intervalo ficou vazio. A função devolve menos um. O quadro que a gente desenhou virou código.
>
> Agora imagina um milhão de IDs já ordenados. A busca em ordem pode olhar um milhão de posições. A binária olha no máximo vinte. Esses números contam posições consultadas. O tempo em milissegundos depende de onde os dados estão, da máquina e de quanto custa ler cada posição.
>
> E tem uma escolha de engenharia aqui. Se a lista já chega ordenada e você faz muitas buscas, dá pra aproveitar essa ordem. Se chega bagunçada e você só precisa procurar uma vez, percorrer a lista pode sair mais barato do que ordenar tudo antes. Se os pedidos estão no banco, comece pedindo ao próprio banco o ID que você quer.

**Edição** — Faça a régua virar o array de IDs. O terminal escreve `inicio`, `fim` e `meio` conforme a voz fala. Faça o zoom acompanhar o intervalo que encolhe. Mostre `até 1.000.000` e `até 20` com a unidade **posições consultadas**.

## 03:08–05:22 · Capítulo 3 · Como o trabalho cresce

**Vinheta narrada** — “A lista dobrou. Olha o que acontece com o trabalho.”

> Big O dá um nome pro limite de como o custo cresce à medida que a entrada aumenta. Aqui, o n é a quantidade de pedidos. No jogo, a gente olhou pro pior caso e contou palpites. Em outro exemplo, pode contar acessos à memória ou visitas aos itens.
>
> Primeiro, custo constante, O de um. Se os pedidos já estão num array em memória e eu quero o item da posição zero, faço um acesso. Com quatro ou quatro mil pedidos, continua um acesso.
>
> Agora, custo logarítmico, O de log n. É o nosso jogo. A cada palpite, risca mais ou menos metade. De 100 pra 200 candidatos, o pior caso vai de sete pra oito palpites.
>
> O de n é linear. Pra somar o valor de todos os pedidos, eu tenho que visitar cada um. Quatro pedidos, quatro visitas. Oito pedidos, oito. Se a tarefa exige ler todos os itens, isso é normal.
>
> O de n log n aparece, por exemplo, no merge sort. Imagine que você precisa ordenar os pedidos. Você separa a pilha em metades até ficar fácil, depois vai juntando as pilhas em ordem. A divisão cria níveis. Em cada nível da junção, somando todas as pilhas, o trabalho é proporcional ao total de pedidos.
>
> Por fim, O de n ao quadrado. Imagine quatro pessoas, e cada dupla dá um aperto de mão. A primeira cumprimenta três pessoas. A segunda, duas que ainda faltam. A terceira, uma. São seis apertos. Com oito pessoas, já são vinte e oito. No software, a mesma conta aparece quando você precisa conferir cada par de pedidos. A diagonal do quadro fica vazia porque ninguém aperta a própria mão. A outra metade repetiria os pares. Mesmo contando cada dupla uma única vez, o total cresce como n ao quadrado.
>
> Na prática, a pergunta é se você realmente precisa visitar todos esses pares. E tempo é só uma parte. A busca binária que a gente escreveu guarda poucos índices, então o espaço extra é constante. Se você montar um índice auxiliar pra acelerar outras consultas, registre quanto de memória ele usa também.

**Edição** — Use o mesmo conjunto de cartões em cinco planos. Acenda o primeiro no acesso direto, corte o intervalo na busca binária, percorra na soma, empilhe as metades no merge sort e ligue os pares com traços de giz. Termine sobrepondo as curvas. Mostre o título **crescimento do trabalho** no eixo vertical. Use as contagens de cada cena como exemplos de operações, sem sugerir que todas demoram o mesmo.

## 05:22–06:02 · Capítulo 4 · Desafio 1 — Conte os cortes

**Vinheta narrada** — “Agora é sua vez. O placar está nos testes do Forge.”

> No exercício da unidade 27, a função recebe um inteiro positivo. Ela conta quantas vezes dá pra dividir por dois, arredondando pra baixo, até sobrar um. Com oito, faz três cortes. Pausa, desenha os cortes e escreve a função. Depois confere os casos da descrição. Repara numa coisa quando voltar. Cortar até restar um candidato e fazer o último palpite são contagens diferentes.

**Na tela** — `countHalvingSteps(n)` · `1 → 0` · `8 → 3` · `16 → 4` · `100 → 6`.

## 06:02–06:37 · Desafio 2 — Some os valores

> Esse vem da primeira unidade de DSA do Forge. Você recebe um array com valores de pedidos e devolve o total. Se a lista estiver vazia, o resultado é zero. Pausa e resolve. Depois explica em uma frase por que, se o último valor mudar, ele pode mudar a soma. É isso que faz cada item importar.

**Na tela** — `sumArray(arr)` · `[1, 2, 3, 4] → 10` · `[] → 0`.

## 06:37–07:15 · Desafio 3 — Conte as duplas

> Voltou pro quadro dos apertos de mão? Seu desafio agora é contar as duplas sem contar ninguém com si mesmo e sem repetir a ordem. Com quatro itens, o resultado é seis. Neste exercício da unidade 27, use dois laços de verdade. Pausa, lista as duplas no papel e só depois tenta codar. No final, dobra a entrada e compara a contagem com a do exercício anterior.

**Na tela** — `countAllPairsNested(arr)` · `[1, 2, 3, 4] → 6` · `[1] → 0` · `[] → 0`. Caso extra do vídeo: oito itens dão `28`.

**Edição dos desafios** — Em cada um, mostre o nome da função, o enunciado e a saída. Segure o quadro por quatro segundos depois do convite para pausar. Use os arquivos e testes em JavaScript do Forge na captura de tela. Quem escolher Python pode usar os mesmos pares de entrada e saída para conferir o comportamento.

## 07:15–07:40 · Conclusão

> A ideia que eu quero que você leve é essa. Se a entrada dobra, qual parte do trabalho muda? Você viu um acesso que fica igual, uma busca que ganha só mais um passo e dois exemplos em que o trabalho cresce junto com a entrada ou bem mais rápido. Os três desafios e as saídas esperadas estão na descrição. Faz uma tentativa e usa os testes pra conferir.

**Edição** — Volte ao primeiro desenho de `1–100` e revele `73` na mesma posição do jogo. Feche com o caminho para a prática e a marca-d’água.

## Material para a descrição

- [Capítulo 1 de Entendendo Algoritmos — Aditya Bhargava, Manning](https://livebook.manning.com/learn/grokking-algorithms-second-edition/chapter-1)
- [Forge · Unidade 27 — Big O básico](https://github.com/andredeomondes/backend-engineering-forge/blob/master/exercises/01-javascript-core/unit-27-big-o-basics/README.md)
- [Forge · DSA 01 — Big O e arrays](https://github.com/andredeomondes/backend-engineering-forge/blob/master/exercises/12-dsa-algorithms/session-01-big-o-arrays/README.md)
- [Descrição do YouTube com os desafios e as saídas esperadas](./descricao-busca-binaria-youtube.md)
- [Repositório Backend Engineering Forge](https://github.com/andredeomondes/backend-engineering-forge)

O jogo de 1 a 100 vem do livro. O número 73 e o exemplo do serviço de pedidos são adaptações para o episódio. Os três exercícios e os casos principais vêm do Forge. As vinhetas usam o aumento de volume da série.
