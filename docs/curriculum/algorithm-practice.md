# Programação competitiva em C++

<!-- Arquivo gerado por tools/forge-core/render-algorithm-practice.js. Edite os dados e rode npm run docs:algorithms. -->

Abra **Algoritmos** (DSA) no Forge. A trilha vai do básico (entrada e saída, condição,
laço) até o nível de maratona (fluxos, segment tree com lazy, strings com suffix array,
FFT e otimizações de DP), em 644 sessões e 14 etapas. A linguagem é
C++, a mesma usada pela maioria dos competidores e a única que os grupos de maratona
ensinam primeiro. Cada sessão tem um problema, um objetivo e, quando há, uma aula da
Maratona UFMG para assistir antes de praticar.

O dia é uma posição no roteiro, não uma data. Um problema difícil pode ocupar duas ou três
sessões. Concluir a sessão registra a prática, mesmo com o problema em andamento.

## De onde veio a trilha

A ordem e o ritmo seguem o que os grupos de maratona brasileiros e os guias de referência
fazem na prática (pesquisa feita em 2026-12-15):

- **UFMG (DCC, disciplina Programação Competitiva, prof. Vinicius dos Santos).** Começa
  com ambientes de juiz, C++, erros de precisão e STL. Depois passa seis aulas em
  programação dinâmica, e segue para meet in the middle, fluxo em redes, teoria dos
  números, exponenciação e recorrências, geometria, segment tree e heavy-light
  decomposition. Tem simulados com relógio ao longo do semestre, e a nota vem de listas
  práticas. O canal [Maratona UFMG](https://www.youtube.com/@maratonaufmg2572), feito por
  alunos, tem as aulas usadas aqui. As descrições das aulas apontam para uma
  [planilha de exercícios](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit) com uma aba por tema e os problemas em três
  níveis. Os níveis 1 e 2 entram como sessões nesta trilha; o nível 3 fica como desafio.
- **Unicamp (MC521).** Introdução, estruturas de dados e bibliotecas, busca completa,
  divisão e conquista, guloso, programação dinâmica, grafos, matemática, strings e
  geometria. Pede pelo menos 10 exercícios por semana, com placar e pontos extras para
  quem resolve rápido.
- **UFPR (grupo Capimara).** Aprender C++ primeiro, treinar em vários juízes (Codeforces,
  AtCoder, CSES, beecrowd), manter uma planilha de problemas, fazer *upsolving* depois de
  cada contest e treinar com relógio.
- **USACO Guide.** Divisões Bronze, Silver, Gold e Platinum. Cada módulo tem um problema
  foco, a implementação e uma lista de prática em ordem.
- **CSES Problem Set.** A lista de problemas clássicos que acompanha o livro
  *Competitive Programmer's Handbook*, de Antti Laaksonen. É o núcleo dos problemas desta
  trilha, das etapas 2 a 12.

O que isso vira no Forge: aula curta → problema escolhido para aquela técnica → registro
honesto da tentativa → revisão espaçada → contest com relógio no fim de cada etapa.
Prática pesa mais que teoria, como nos grupos (a maioria do tempo é resolvendo).

## Preparar o C++

- **Windows:** instale o [MSYS2](https://www.msys2.org/), abra o terminal UCRT64 e rode
  `pacman -S mingw-w64-ucrt-x86_64-gcc`. Coloque `C:\msys64\ucrt64\bin` no PATH e
  reabra o Forge. O terminal de algoritmos usa `g++`.
- **Linux:** `sudo apt install g++` (ou o pacote do seu sistema).
- Compile como os juízes: `g++ -std=gnu++17 -O2 -Wall solution.cpp`. Para caçar erro de
  índice, compile em casa com `-fsanitize=address,undefined -D_GLIBCXX_DEBUG`.

Modelo usado pelo editor:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // Escreva sua tentativa aqui.
    return 0;
}
```

As práticas locais (algo-01 a algo-03 e as variações) rodam os casos aqui mesmo, em C++,
Python, Java ou JavaScript. Os outros problemas abrem no CSES, Codeforces, AtCoder ou
LeetCode, e você envia lá com sua conta. No LeetCode, escolha C++ e mantenha a classe e o
método fornecidos.

## Como praticar

1. Se a sessão tem aula, assista antes. Pause e tente prever o próximo passo.
2. Leia o enunciado original e os limites. Estime a complexidade que cabe no tempo
   (cerca de 10^8 operações simples por segundo).
3. Faça uma tentativa de 20 a 45 minutos. Se travar, registre a hipótese e o caso que
   falhou. Só depois leia o editorial ou uma solução.
4. Depois de ler a solução, feche tudo e reescreva do zero (*upsolving*).
5. Registre no Forge: minutos, resultado, ajuda usada e quando revisar.
6. Guarde no seu caderno de códigos (*notebook*) as estruturas que reescreveu: DSU,
   segment tree, Dijkstra, LCA, KMP, Dinic, geometria. Maratona permite material impresso.

## Rotina semanal

- 5 sessões curtas da trilha na semana.
- 1 contest com relógio no fim de semana, quando der: AtCoder Beginner Contest ou
  Codeforces (Div. 4, Div. 3 e depois Div. 2), ao vivo ou virtual.
- Upsolving: pelo menos o primeiro problema que você não resolveu no contest.

## Metas aproximadas de rating

Rating no Codeforces é só um termômetro. Use como referência, não como prazo:

| Etapa concluída | O que você deve conseguir |
|---|---|
| 1 e 2 | Resolver A de Div. 2 e A–B de Div. 3/4 sem ajuda |
| 3 e 4 | Problemas de 1000–1300; A–C de Div. 3 |
| 5 e 6 | Problemas de 1300–1600; A–B rápido e às vezes C de Div. 2 (Specialist) |
| 7 e 8 | Problemas de 1600–1900; A–C de Div. 2 com frequência (Expert) |
| 9 a 12 | Problemas de 1900–2100+; D de Div. 2 (Candidate Master e acima) |
| 13 e 14 | Simulados completos da Maratona SBC em time |

## Aulas da Maratona UFMG usadas na trilha

| Aula | Exercícios | Sessões |
|---|---|---|
| [Palestra de divulgação da Maratona na UFMG](https://www.youtube.com/watch?v=7Gz_WBS9RWY) |  | 55 |
| [Aula 0 · Introdução e Complexidade](https://www.youtube.com/watch?v=cu3kKbkEZSw) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=2120771877) | 25, 62 |
| [Aula 1 · STL e C++](https://www.youtube.com/watch?v=beHruxE8D0M) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=844613913) | 1, 61, 109 |
| [Aula 2 · Guloso](https://www.youtube.com/watch?v=jZ4Pzf3P-NE) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1886525972) | 114 |
| [Aula 3 · Busca Binária](https://www.youtube.com/watch?v=s9W9zJrcrzY) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1907459156) | 49, 123 |
| [Aula 4 · Two Pointers](https://www.youtube.com/watch?v=kpr4obcDTq4) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=909331618) | 110 |
| [Aula 5 · Introdução aos Grafos e DFS](https://www.youtube.com/watch?v=2AS8SbpmC7o) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=559862111) | 186 |
| [Aula 6 · BFS](https://www.youtube.com/watch?v=_CQ0kQmZhG4) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1129582527) | 187 |
| [Aula 7 · Dijkstra](https://www.youtube.com/watch?v=Kue4UUxstoU) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1109411105) | 193 |
| [Aula 8.1 · Programação Dinâmica](https://www.youtube.com/watch?v=IGBXQVZblxg) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1648974983) | 251 |
| [Aula 8.2 · Programação Dinâmica (LCS e edição)](https://www.youtube.com/watch?v=KmOIGwEqFWQ) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1648974983) | 259 |
| [Aula 8.3 · Programação Dinâmica](https://www.youtube.com/watch?v=8MkrYk0uNAg) | [lista](https://www.youtube.com/watch?v=8MkrYk0uNAg) | 257 |
| [Aula 9 · SegTree](https://www.youtube.com/watch?v=OW_nQN-UQhA) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1911551710) | 381 |
| [Aula 10 · DSU e Kruskal](https://www.youtube.com/watch?v=vhPwdX5vaio) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1537644642) | 203 |
| [Aula 11 · Exponenciação Rápida e Recorrência Linear](https://www.youtube.com/watch?v=J-ndCm9IJ-E) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=563096908) | 304 |
| [Aula 12 · Teoria dos Números](https://www.youtube.com/watch?v=EiEmhW8_Stw) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=209547951) | 305 |
| [Aula 13 · Ordenação Topológica](https://www.youtube.com/watch?v=72tlVyx7V9M) | [lista](https://usaco.guide/gold/toposort) | 199 |
| [Aula 14 · Operações Bitwise e DP Bitmask](https://www.youtube.com/watch?v=c9rZGG4Lspo) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=921765276) | 268 |
| [Aula 15 · Probabilidade e Valor Esperado](https://www.youtube.com/watch?v=pUTKI7-Yez4) | [lista](https://youkn0wwho.academy/topic-list/probabilities_and_expected_values) | 318 |
| [Aula 16 · String Hashing](https://www.youtube.com/watch?v=Yh4AFmKMSz4) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=725334373) | 456 |
| [Aula 17 · Árvores: LCA, Euler Tour e Binary Lifting](https://www.youtube.com/watch?v=WnTq74ds4bg) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=447025990) | 419 |
| [Aula 18 · Trie](https://www.youtube.com/watch?v=XglZ5BhNHbI) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=659119354) | 457 |
| [Aula 19 · Introdução à Geometria Computacional](https://www.youtube.com/watch?v=lbsNRKxA6ng) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=698666867) | 541 |
| [Introdução a Heavy-Light Decomposition (HLD)](https://www.youtube.com/watch?v=L8mxYASOU2E) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1872097634) | 425 |
| [Algoritmo de KMP](https://www.youtube.com/watch?v=RXISWaGmYW8) | [lista](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1954014580) | 453 |

## Listas de exercícios da Maratona UFMG

456 problemas das listas da UFMG, por tema. Os de nível 1 e 2 viram sessões
no fim do bloco de cada tema, antes do contest da etapa. Ficaram de fora links quebrados,
problemas de grupos privados do Codeforces, gyms sem problema definido e repetidos; os
links antigos do URI foram trocados pelos do beecrowd.

| Tema | Nível 1 | Nível 2 | Nível 3 | Sessões |
|---|---|---|---|---|
| [Básicos](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=2120771877) | 2 | 8 | 3 | 80–89 |
| [STL](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=844613913) | 0 | 17 | 0 | 90–106 |
| [Guloso](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1886525972) | 7 | 6 | 1 | 138–150 |
| [Busca Binária](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1907459156) | 7 | 9 | 4 | 151–166 |
| [2 Ponteiros](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=909331618) | 0 | 17 | 7 | 167–183 |
| [Grafo e DFS](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=559862111) | 2 | 10 | 6 | 205–216 |
| [BFS](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1129582527) | 4 | 6 | 6 | 217–226 |
| [Dijkstra](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1109411105) | 3 | 7 | 4 | 227–236 |
| [DP](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1648974983) | 4 | 11 | 7 | 272–286 |
| [SegTree](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1911551710) | 6 | 9 | 2 | 391–405 |
| [Hashing](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=725334373) | 2 | 7 | 3 | 462–470 |
| [DSU/Kruskal](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1537644642) | 5 | 7 | 2 | 237–248 |
| [Bitwise](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=921765276) | 2 | 13 | 0 | 287–301 |
| [Binary Index Tree (BIT)](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=762553073) | 3 | 3 | 0 | 406–411 |
| [Teoria dos Números](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=209547951) | 5 | 6 | 4 | 324–334 |
| [Combinatória](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=2016156387) | 3 | 10 | 3 | 335–347 |
| [LCA/Binary-Lifting](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=447025990) | 8 | 0 | 3 | 429–436 |
| [Primitivas Geométricas](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=939232535) | 7 | 1 | 0 | 549–556 |
| [KMP/Autômato](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1954014580) | 0 | 5 | 0 | 471–475 |
| [Line Sweep](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=895931584) | 3 | 5 | 2 | 557–564 |
| [Geometria](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=698666867) | 6 | 5 | 6 | 565–575 |
| [Teoria dos Jogos](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=885613375) | 5 | 7 | 3 | 348–359 |
| [FEXP/Recorrência](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=563096908) | 6 | 7 | 6 | 360–372 |
| [Suffix-Array](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1287876008) | 7 | 7 | 2 | 476–489 |
| [SCC/2-SAT](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=2017531529) | 0 | 9 | 0 | 523–531 |
| [Trie](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=659119354) | 4 | 4 | 3 | 490–497 |
| [HLD](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1872097634) | 2 | 2 | 2 | 437–440 |
| [Matching Máximo](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1439969256) | 0 | 5 | 2 | 532–536 |
| [Fluxo](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1297683496) | 0 | 2 | 0 | 537–538 |
| [FFT](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1055088722) | 2 | 3 | 0 | 594–598 |
| [Centroid-Decomposition](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=967986395) | 3 | 3 | 0 | 441–446 |
| [Aliens Trick](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1012818469) | 1 | 4 | 0 | 599–603 |
| [Aho-Corasick](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=985028204) | 2 | 5 | 0 | 498–504 |
| [Algoritmos Randomizados](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1235354740) | 3 | 3 | 2 | 604–609 |
| [Link-cut Tree](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=163596942) | 4 | 2 | 0 | 610–615 |
| [DC-DP](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1573022615) | 3 | 3 | 0 | 616–621 |
| [Busca Ternária](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=881043833) | 5 | 4 | 0 | 622–630 |
| [SQRT/MO](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=1124400643) | 5 | 1 | 3 | 631–636 |
| [Sack/Small to Large](https://docs.google.com/spreadsheets/d/1QQ1QvYNDPKv9Aqh5c2VL_KCtpqASDWeRcLkyyXlPM0M/edit#gid=236573139) | 4 | 0 | 0 | 447–450 |
| [DP com máscaras (Aula 8.3)](https://www.youtube.com/watch?v=8MkrYk0uNAg) | 0 | 0 | 2 | só desafios |

### Desafios de nível 3

Para quando a etapa do tema estiver concluída, ou para treinar antes de um contest.

- **Básicos:** [CME](https://codeforces.com/contest/1241/problem/A) (Codeforces), [Bad Price](https://codeforces.com/contest/1213/problem/B) (Codeforces), [Fatorial](https://br.spoj.com/problems/FATORIAL/) (SPOJ Brasil)
- **Guloso:** [Bolsa de Valores](https://judge.beecrowd.com/pt/problems/view/1932) (beecrowd)
- **Busca Binária:** [Square](https://codeforces.com/problemset/problem/255/D) (Codeforces), [K-Th](https://codeforces.com/edu/course/2/lesson/6/5/practice/contest/285084/problem/A) (Codeforces), [Common Number](https://codeforces.com/contest/1271/problem/E) (Codeforces), [Guess the Maximum](https://codeforces.com/problemset/problem/1363/D) (Codeforces)
- **2 Ponteiros:** [Che](https://codeforces.com/edu/course/2/lesson/9/3/practice/contest/307094/problem/C) (Codeforces), [Clothes](https://codeforces.com/edu/course/2/lesson/9/3/practice/contest/307094/problem/D) (Codeforces), [Knapsack on Segment](https://codeforces.com/edu/course/2/lesson/9/3/practice/contest/307094/problem/E) (Codeforces), [Card](https://codeforces.com/edu/course/2/lesson/9/3/practice/contest/307094/problem/F) (Codeforces), [Game Night (G)](https://codeforces.com/gym/102007/problem/G) (Codeforces), [Subset](https://codeforces.com/edu/course/2/lesson/9/3/practice/contest/307094/problem/I) (Codeforces), [Pea City](https://codeforces.com/problemset/gymProblem/100633/E) (Codeforces)
- **Grafo e DFS:** [Tag](https://codeforces.com/contest/1405/problem/D) (Codeforces), [Tree Constructing](https://codeforces.com/contest/1003/problem/E) (Codeforces), [Lost Tree](https://codeforces.com/contest/1534/problem/D) (Codeforces), [Império](https://olimpiada.ic.unicamp.br/pratique/pu/2017/f3/imperio/) (OBI), [Shorten Diameter](https://atcoder.jp/contests/agc001/tasks/agc001_c) (AtCoder), [Super M](https://codeforces.com/contest/592/problem/D) (Codeforces)
- **BFS:** [Game of Life](https://codeforces.com/contest/1350/problem/E) (Codeforces), [Shortest Cycle](https://codeforces.com/problemset/problem/1205/B) (Codeforces), [Weights](https://codeforces.com/problemset/problem/1343/E) (Codeforces), [Hot Dogs](https://open.kattis.com/problems/hotdogs) (Kattis), [Super Jaber](https://codeforces.com/problemset/problem/1301/F) (Codeforces), [NT problem](https://codeforces.com/problemset/problem/1325/E) (Codeforces)
- **Dijkstra:** [Paired Payment](https://codeforces.com/contest/1486/problem/E) (Codeforces), [Rush Hour 2](https://atcoder.jp/contests/abc204/tasks/abc204_e) (AtCoder), [Tráfego](https://old.neps.academy/problem/361) (Neps Academy), [Quase Menor Caminho](https://judge.beecrowd.com/pt/problems/view/1391) (beecrowd)
- **DP:** [Sushi](https://atcoder.jp/contests/dp/tasks/dp_j) (AtCoder), [Candies](https://atcoder.jp/contests/dp/tasks/dp_m) (AtCoder), [Tower](https://atcoder.jp/contests/dp/tasks/dp_x) (AtCoder), [Slimes](https://atcoder.jp/contests/dp/tasks/dp_n) (AtCoder), [Rectangle Paint](https://codeforces.com/contest/1199/problem/F) (Codeforces), [Permutation](https://atcoder.jp/contests/dp/tasks/dp_t) (AtCoder), [Knapsack Tree](https://atcoder.jp/contests/tokiomarine2020/tasks/tokiomarine2020_d) (AtCoder)
- **SegTree:** [First at least X 2](https://codeforces.com/edu/course/2/lesson/4/2/practice/contest/273278/problem/D) (Codeforces), [Painting the Fence](https://codeforces.com/gym/101911/problem/E) (Codeforces)
- **Hashing:** [Kefa and Watch](https://codeforces.com/contest/580/problem/E) (Codeforces), [Restoring Expression](https://codeforces.com/contest/898/problem/F) (Codeforces), [Three Ocurrences](https://codeforces.com/contest/1418/problem/G) (Codeforces)
- **DSU/Kruskal:** [Bipartite](https://codeforces.com/edu/course/2/lesson/7/2/practice/contest/289391/problem/J) (Codeforces), [Gourmet choice](https://codeforces.com/contest/1131/problem/D) (Codeforces)
- **Teoria dos Números:** [Multipliers](https://codeforces.com/contest/397/problem/C) (Codeforces), [Number Sets](https://open.kattis.com/problems/numbersetshard) (Kattis), [The Best Aim](https://codeforces.com/gym/103076/problem/A) (Codeforces), [GCDEX](https://www.spoj.com/problems/GCDEX/) (SPOJ)
- **Combinatória:** [n-thlon](https://codeforces.com/contest/601/problem/C) (Codeforces), [BBQ](https://atcoder.jp/contests/agc001/tasks/agc001_e) (AtCoder), [Grid 2](https://atcoder.jp/contests/dp/tasks/dp_y) (AtCoder)
- **LCA/Binary-Lifting:** [MEX Tree](https://codeforces.com/contest/1527/problem/D) (Codeforces), [Decoration](https://codeforces.com/gym/103081/problem/G) (Codeforces), [Crise Hídrica](https://judge.beecrowd.com/pt/problems/view/2789) (beecrowd)
- **Line Sweep:** [Pavel's Party](https://codeforces.com/gym/100971/problem/H) (Codeforces), [Many Segments](https://codeforces.com/contest/1249/problem/D2) (Codeforces)
- **Geometria:** [Bearly made it](https://codeforces.com/gym/101666/problem/B) (Codeforces), [Kaboom Show](https://codeforces.com/contest/1359/problem/F) (Codeforces), [Balloon](https://judge.beecrowd.com/pt/problems/view/1468) (beecrowd), [Arrumando Lajotas](https://judge.beecrowd.com/pt/problems/view/2695) (beecrowd), [Enclosure](https://codeforces.com/gym/101201/problem/E) (Codeforces), [Dazzling stars](https://codeforces.com/problemset/gymProblem/102428/D) (Codeforces)
- **Teoria dos Jogos:** [Arpa and a game](https://codeforces.com/problemset/problem/851/E) (Codeforces), [Nim Intergalático](https://judge.beecrowd.com/pt/problems/view/1688) (beecrowd), [Prefix-free game](https://atcoder.jp/contests/arc087/tasks/arc087_c) (AtCoder)
- **FEXP/Recorrência:** [Min Path](https://codeforces.com/gym/102644/problem/F) (Codeforces), [Once Again](https://codeforces.com/contest/583/problem/D) (Codeforces), [XOR](https://codeforces.com/problemset/problem/691/E) (Codeforces), [Mood Updates](https://codeforces.com/gym/102644/problem/H) (Codeforces), [Count Paths Queries](https://codeforces.com/gym/102644/problem/I) (Codeforces), [Strange Calc. and Cats](https://codeforces.com/contest/593/problem/E) (Codeforces)
- **Suffix-Array:** [Expensive Strings](https://codeforces.com/contest/616/problem/F) (Codeforces), [Beautiful Words](https://codeforces.com/gym/103388/problem/B) (Codeforces)
- **Trie:** [Organic](https://codeforces.com/contest/601/problem/D) (Codeforces), [A Lot of Games](https://codeforces.com/problemset/problem/455/B) (Codeforces), [XOR](https://old.neps.academy/problem/490) (Neps Academy)
- **HLD:** [Propagating tree](https://codeforces.com/problemset/problem/383/C) (Codeforces), [NIM Cheater](https://codeforces.com/gym/103119/problem/I) (Codeforces)
- **Matching Máximo:** [Easter Eggs](https://codeforces.com/gym/101666/problem/E) (Codeforces), [Bear](https://codeforces.com/contest/628/problem/F) (Codeforces)
- **Algoritmos Randomizados:** [Ghd](https://codeforces.com/problemset/problem/364/D) (Codeforces), [GCD](https://codeforces.com/gym/101741/problem/F) (Codeforces)
- **SQRT/MO:** [Complicated Computations](https://codeforces.com/contest/1436/problem/E) (Codeforces), [COT2](https://www.spoj.com/problems/COT2/) (SPOJ), [Forced Online Queries](https://codeforces.com/contest/1217/problem/F) (Codeforces)
- **DP com máscaras (Aula 8.3):** [Gym 106073 H](https://codeforces.com/gym/106073/problem/H) (Codeforces), [Gym 106073 D](https://codeforces.com/gym/106073/problem/D) (Codeforces)

## Etapas e sessões

### Etapa 1 · Fundamentos em C++

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 1 | Entrada e saída, condição e primeiro laço | Entrada e saída | Entrada e saída: total de duas parcelas (local) | [Aula 1 · STL e C++](https://www.youtube.com/watch?v=beHruxE8D0M) | Leia o enunciado, execute o exemplo local e um caso com zeros. Registre onde travou. |
| 2 | Entrada e saída, condição e primeiro laço | Continuar a leitura | Entrada e saída: total de duas parcelas (local) |  | Teste valores em linhas separadas. Compare a saída exatamente, sem mensagens extras. |
| 3 | Entrada e saída, condição e primeiro laço | Condição e igualdade | Condicionais: limite de atendimento (local) |  | Preveja fila menor, igual e maior que a capacidade e tente implementar. |
| 4 | Entrada e saída, condição e primeiro laço | Retomar e depurar | Condicionais: limite de atendimento (local) |  | Isole um caso que falhou ou refaça uma variação sem olhar a tentativa anterior. |
| 5 | Entrada e saída, condição e primeiro laço | Revisão espaçada | Entrada e saída: total de duas parcelas (local) |  | Refaça a soma e explique entrada, processamento e saída sem consultar código antigo. |
| 6 | Entrada e saída, condição e primeiro laço | Laço e contagem | Laços: contagem de dias positivos (local) |  | Simule a contagem no papel e tente ler N valores. Se faltar tempo, registre o ponto de retomada. |
| 7 | Laços e primeira experiência no Codeforces | Continuar o laço | Laços: contagem de dias positivos (local) |  | Teste um valor, zero valores positivos e todos positivos. |
| 8 | Laços e primeira experiência no Codeforces | Formato do Codeforces | [231A · Team](https://codeforces.com/problemset/problem/231/A) |  | Leia o original, identifique N e os trios. Preveja o exemplo antes de codificar. |
| 9 | Laços e primeira experiência no Codeforces | Continuar Team | [231A · Team](https://codeforces.com/problemset/problem/231/A) |  | Verifique as linhas lidas e teste decisões aceitas e recusadas pela regra. |
| 10 | Laços e primeira experiência no Codeforces | Revisar condicionais | Condicionais: limite de atendimento (local) |  | Refaça os casos da capacidade, incluindo igualdade, em uma tentativa curta. |
| 11 | Laços e primeira experiência no Codeforces | Depuração independente | [231A · Team](https://codeforces.com/problemset/problem/231/A) |  | Escolha um caso pequeno diferente do original e compare com seu cálculo manual. |
| 12 | Laços e primeira experiência no Codeforces | Revisão do bloco | Laços: contagem de dias positivos (local) |  | Explique as variáveis que mudam no laço e refaça uma entrada sem ajuda. |
| 13 | Strings e simulação | Ler strings | [71A · Way Too Long Words](https://codeforces.com/problemset/problem/71/A) |  | Leia a regra de comprimento no original e classifique palavras no papel. |
| 14 | Strings e simulação | Continuar as palavras | [71A · Way Too Long Words](https://codeforces.com/problemset/problem/71/A) |  | Teste os comprimentos na fronteira da regra e confira uma saída por palavra. |
| 15 | Strings e simulação | Estado de uma variável | [282A · Bit++](https://codeforces.com/problemset/problem/282/A) |  | Anote o estado a cada operação de uma sequência pequena e tente codificar. |
| 16 | Strings e simulação | Continuar a simulação | [282A · Bit++](https://codeforces.com/problemset/problem/282/A) |  | Teste todas as formas de operação aceitas no original e observe o estado final. |
| 17 | Strings e simulação | Revisão espaçada | [71A · Way Too Long Words](https://codeforces.com/problemset/problem/71/A) |  | Refaça um caso de fronteira e explique o erro que mais confundiu você. |
| 18 | Strings e simulação | Variação com autonomia | [282A · Bit++](https://codeforces.com/problemset/problem/282/A) |  | Prepare uma sequência própria e faça uma tentativa sem consultar a anterior. |
| 19 | Vizinhos e índices de arrays | Elementos vizinhos | [266A · Stones on the Table](https://codeforces.com/problemset/problem/266/A) |  | Desenhe uma sequência de cores e preveja o resultado conforme o original. |
| 20 | Vizinhos e índices de arrays | Continuar vizinhança | [266A · Stones on the Table](https://codeforces.com/problemset/problem/266/A) |  | Teste comprimento mínimo e cores todas iguais; investigue acesso fora dos limites. |
| 21 | Vizinhos e índices de arrays | Formato do LeetCode | [1929 · Concatenation of Array](https://leetcode.com/problems/concatenation-of-array/description/) |  | Leia a assinatura C++ fornecida. Diferencie retornar vector<int> de imprimir na tela. |
| 22 | Vizinhos e índices de arrays | Continuar índices | [1929 · Concatenation of Array](https://leetcode.com/problems/concatenation-of-array/description/) |  | Teste um array com um elemento e outro com repetições; confira o tamanho do retorno. |
| 23 | Vizinhos e índices de arrays | Revisão de strings | [266A · Stones on the Table](https://codeforces.com/problemset/problem/266/A) |  | Refaça uma sequência própria e justifique o resultado no papel. |
| 24 | Vizinhos e índices de arrays | Revisão de arrays | [1929 · Concatenation of Array](https://leetcode.com/problems/concatenation-of-array/description/) |  | Explique cada índice escrito e refaça uma variação sem olhar o código. |
| 25 | Contagem e preparação para conjuntos | Contar resultados | [734A · Anton and Danik](https://codeforces.com/problemset/problem/734/A) | [Aula 0 · Introdução e Complexidade](https://www.youtube.com/watch?v=cu3kKbkEZSw) | Leia quais saídas o original exige. Preveja vitória de cada jogador e empate. |
| 26 | Contagem e preparação para conjuntos | Continuar contagem | [734A · Anton and Danik](https://codeforces.com/problemset/problem/734/A) |  | Teste a menor sequência e um empate possível. Compare texto de saída exatamente. |
| 27 | Contagem e preparação para conjuntos | Repetições e tamanho | [217 · Contains Duplicate](https://leetcode.com/problems/contains-duplicate/description/) |  | Leia os limites e tente uma abordagem própria. Estime quantas comparações ela faz. |
| 28 | Contagem e preparação para conjuntos | unordered_set em C++ | [217 · Contains Duplicate](https://leetcode.com/problems/contains-duplicate/description/) |  | Revise a operação de pertinência de Set na documentação. Compare tempo e memória da sua tentativa. |
| 29 | Contagem e preparação para conjuntos | Revisão espaçada | [734A · Anton and Danik](https://codeforces.com/problemset/problem/734/A) |  | Resolva uma sequência sintética e explique a diferença entre contagem e estado final. |
| 30 | Contagem e preparação para conjuntos | Teste e reflexão | [217 · Contains Duplicate](https://leetcode.com/problems/contains-duplicate/description/) |  | Teste repetição, valores distintos e números negativos. Registre a ajuda usada. |
| 31 | Simulação e ordenação | Simulação passo a passo | [977A · Wrong Subtraction](https://codeforces.com/problemset/problem/977/A) |  | Leia as regras originais e anote as mudanças de estado numa entrada própria. |
| 32 | Simulação e ordenação | Continuar simulação | [977A · Wrong Subtraction](https://codeforces.com/problemset/problem/977/A) |  | Teste valores próximos de uma mudança de regra e confira o total de passos. |
| 33 | Simulação e ordenação | Separar e ordenar dados | [339A · Helpful Maths](https://codeforces.com/problemset/problem/339/A) |  | Descreva a entrada e a saída. Revise sort em um vector C++ sem buscar a solução do problema. |
| 34 | Simulação e ordenação | Continuar parsing | [339A · Helpful Maths](https://codeforces.com/problemset/problem/339/A) |  | Teste um termo, repetição e termos em ordem inversa. Confira os separadores da saída. |
| 35 | Simulação e ordenação | Revisão independente | [977A · Wrong Subtraction](https://codeforces.com/problemset/problem/977/A) |  | Refaça uma entrada diferente e compare a previsão com a execução. |
| 36 | Simulação e ordenação | Custo da ordenação | [339A · Helpful Maths](https://codeforces.com/problemset/problem/339/A) |  | Explique o trabalho de ler, ordenar e escrever. Compare com os limites do original. |
| 37 | Mapas e frequências | Quantidades de letras | [242 · Valid Anagram](https://leetcode.com/problems/valid-anagram/description/) |  | Leia o contrato e os caracteres admitidos. Preveja palavras com mesmas letras em quantidades diferentes. |
| 38 | Mapas e frequências | map e unordered_map em C++ | [242 · Valid Anagram](https://leetcode.com/problems/valid-anagram/description/) |  | Revise Map, leitura de chave e atualização. Tente representar sua contagem sem consultar solução pronta. |
| 39 | Mapas e frequências | Depurar frequências | [242 · Valid Anagram](https://leetcode.com/problems/valid-anagram/description/) |  | Teste tamanhos diferentes e letras repetidas; encontre um caso que distingue as palavras. |
| 40 | Mapas e frequências | Revisão espaçada | [217 · Contains Duplicate](https://leetcode.com/problems/contains-duplicate/description/) |  | Compare o problema de repetição com o de frequências e retome uma lacuna. |
| 41 | Mapas e frequências | Repetição sem código anterior | [242 · Valid Anagram](https://leetcode.com/problems/valid-anagram/description/) |  | Faça uma tentativa independente ou continue o caso que falhou. |
| 42 | Mapas e frequências | Revisão de parsing | [339A · Helpful Maths](https://codeforces.com/problemset/problem/339/A) |  | Refaça a leitura e saída formatada de uma expressão curta e explique suas etapas. |
| 43 | Somas acumuladas e intervalos | Acumular valores | [1480 · Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/description/) |  | Preveja os totais de um array próprio com positivos e negativos. |
| 44 | Somas acumuladas e intervalos | Continuar a acumulação | [1480 · Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/description/) |  | Teste um único elemento e zeros. Explique a relação entre entrada e retorno. |
| 45 | Somas acumuladas e intervalos | Consultas em objeto | [303 · Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/description/) |  | Leia a interface NumArray. Diferencie construir o objeto de chamar sumRange várias vezes. |
| 46 | Somas acumuladas e intervalos | Preparar intervalos | [303 · Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/description/) |  | Desenhe índices e limites inclusivos e revise o conceito de soma prefixada antes de tentar. |
| 47 | Somas acumuladas e intervalos | Revisão espaçada | [1480 · Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/description/) |  | Refaça uma entrada nova sem olhar a primeira tentativa. |
| 48 | Somas acumuladas e intervalos | Continuar consultas | [303 · Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/description/) |  | Teste intervalo de um elemento, array inteiro e intervalo no meio. Registre custo por consulta. |
| 49 | Busca binária após arrays ordenados | Busca e complexidade | [704 · Binary Search](https://leetcode.com/problems/binary-search/description/) | [Aula 3 · Busca Binária](https://www.youtube.com/watch?v=s9W9zJrcrzY) | Leia a exigência de tempo. Trace manualmente o intervalo que pode conter o alvo. |
| 50 | Busca binária após arrays ordenados | Continuar os limites | [704 · Binary Search](https://leetcode.com/problems/binary-search/description/) |  | Teste alvo ausente, primeiro e último elemento e array com um elemento. |
| 51 | Busca binária após arrays ordenados | Variação independente | [704 · Binary Search](https://leetcode.com/problems/binary-search/description/) |  | Refaça um caso e explique por que seu intervalo termina. |
| 52 | Busca binária após arrays ordenados | Posição de inserção | [35 · Search Insert Position](https://leetcode.com/problems/search-insert-position/description/) |  | Preveja posições antes, depois e entre os valores existentes. |
| 53 | Busca binária após arrays ordenados | Continuar fronteiras | [35 · Search Insert Position](https://leetcode.com/problems/search-insert-position/description/) |  | Compare os casos de alvo presente e ausente, conferindo a posição esperada. |
| 54 | Busca binária após arrays ordenados | Revisão espaçada | [303 · Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/description/) |  | Retome as consultas de intervalo e explique a diferença para busca de um alvo. |
| 55 | Revisão e próximo ciclo | Voltar ao Codeforces | [231A · Team](https://codeforces.com/problemset/problem/231/A) | [Palestra de divulgação da Maratona na UFMG](https://www.youtube.com/watch?v=7Gz_WBS9RWY) | Resolva novamente o contrato de entrada e saída em C++, sem copiar a primeira tentativa. |
| 56 | Revisão e próximo ciclo | Rever complexidade | [217 · Contains Duplicate](https://leetcode.com/problems/contains-duplicate/description/) |  | Compare sua primeira tentativa com a atual e justifique o custo com os limites. |
| 57 | Revisão e próximo ciclo | Rever mapas | [242 · Valid Anagram](https://leetcode.com/problems/valid-anagram/description/) |  | Retome um caso que exigiu ajuda e registre o que conseguiu explicar sozinho. |
| 58 | Revisão e próximo ciclo | Rever busca | [35 · Search Insert Position](https://leetcode.com/problems/search-insert-position/description/) |  | Repita uma variação de fronteira ou continue a revisão que ainda não fechou. |
| 59 | Revisão e próximo ciclo | Rever prefixos | [303 · Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/description/) |  | Explique uma consulta e compare o custo de preparar os dados com o custo de responder. |
| 60 | Revisão e próximo ciclo | Fechar o ciclo | [734A · Anton and Danik](https://codeforces.com/problemset/problem/734/A) |  | Escolha esta revisão ou uma prática anterior ainda difícil. Registre duas competências e uma lacuna para o ciclo seguinte. |

### Etapa 2 · C++ de competição e busca completa

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 61 | C++ de competição: tipos, STL e entrada rápida | long long e overflow | [CSES 1068 · Weird Algorithm](https://cses.fi/problemset/task/1068) | [Aula 1 · STL e C++](https://www.youtube.com/watch?v=beHruxE8D0M) | Rode com int e com long long para n grande. Use ios::sync_with_stdio(false) e cin.tie(nullptr) desde já. |
| 62 | C++ de competição: tipos, STL e entrada rápida | Soma esperada ou XOR | [CSES 1083 · Missing Number](https://cses.fi/problemset/task/1083) | [Aula 0 · Introdução e Complexidade](https://www.youtube.com/watch?v=cu3kKbkEZSw) | Resolva com a fórmula da soma e depois com XOR. Explique por que as duas funcionam. |
| 63 | C++ de competição: tipos, STL e entrada rápida | Varredura com contador | [CSES 1069 · Repetitions](https://cses.fi/problemset/task/1069) |  | Resolva em uma passada só. Teste uma string de uma letra e uma sem repetições. |
| 64 | C++ de competição: tipos, STL e entrada rápida | Guloso simples e soma em 64 bits | [CSES 1094 · Increasing Array](https://cses.fi/problemset/task/1094) |  | Mostre por que aumentar só o necessário é ótimo. Confira se a resposta cabe em int. |
| 65 | C++ de competição: tipos, STL e entrada rápida | Construção e caso impossível | [CSES 1070 · Permutations](https://cses.fi/problemset/task/1070) |  | Ache à mão os casos impossíveis de n pequeno antes de escrever a construção. |
| 66 | C++ de competição: tipos, STL e entrada rápida | Fórmula por camadas | [CSES 1071 · Number Spiral](https://cses.fi/problemset/task/1071) |  | Desenhe a espiral até 5×5 e descubra o padrão por camada antes de codificar. |
| 67 | C++ de competição: tipos, STL e entrada rápida | Contagem pelo complemento | [CSES 1072 · Two Knights](https://cses.fi/problemset/task/1072) |  | Conte todos os pares e subtraia os pares que se atacam. Confira com força bruta até k=4. |
| 68 | C++ de competição: tipos, STL e entrada rápida | Construção gulosa por soma | [CSES 1092 · Two Sets](https://cses.fi/problemset/task/1092) |  | Tire do maior para o menor até completar metade. Prove que sempre fecha quando a soma é par. |
| 69 | C++ de competição: tipos, STL e entrada rápida | Potência com módulo | [CSES 1617 · Bit Strings](https://cses.fi/problemset/task/1617) |  | Multiplique por 2 com módulo a cada passo. Explique por que o módulo pode ser aplicado no meio da conta. |
| 70 | C++ de competição: tipos, STL e entrada rápida | Contar fatores 5 | [CSES 1618 · Trailing Zeros](https://cses.fi/problemset/task/1618) |  | Some n/5 + n/25 + … e explique por que os fatores 2 sempre sobram. |
| 71 | C++ de competição: tipos, STL e entrada rápida | Condição matemática | [CSES 1754 · Coin Piles](https://cses.fi/problemset/task/1754) |  | Escreva as equações dos movimentos e derive a condição. Teste (0,0), (1,2) e (2,2). |
| 72 | C++ de competição: tipos, STL e entrada rápida | Frequências de letras | [CSES 1755 · Palindrome Reorder](https://cses.fi/problemset/task/1755) |  | Conte as letras e monte o palíndromo pelas metades. Ache a condição de impossível. |
| 73 | Recursão e busca completa | Geração recursiva | [CSES 2205 · Gray Code](https://cses.fi/problemset/task/2205) |  | Gere o código de n bits a partir do código de n−1 bits espelhado. |
| 74 | Recursão e busca completa | Recursão clássica | [CSES 2165 · Tower of Hanoi](https://cses.fi/problemset/task/2165) |  | Escreva a recorrência do número de movimentos e confira com a saída para n=3. |
| 75 | Recursão e busca completa | Permutações com repetição | [CSES 1622 · Creating Strings](https://cses.fi/problemset/task/1622) |  | Ordene e use next_permutation. Compare com a versão recursiva com set. |
| 76 | Recursão e busca completa | Subconjuntos por bitmask | [CSES 1623 · Apple Division](https://cses.fi/problemset/task/1623) |  | Percorra as 2^n máscaras. Calcule quantas operações isso dá para n=20. |
| 77 | Recursão e busca completa | Backtracking | [CSES 1624 · Chessboard and Queens](https://cses.fi/problemset/task/1624) |  | Coloque uma rainha por linha e corte cedo quando houver ataque. |
| 78 | Recursão e busca completa | Contagem por blocos de dígitos | [CSES 2431 · Digit Queries](https://cses.fi/problemset/task/2431) |  | Pule blocos de números com 1, 2, 3… dígitos até achar o bloco certo. Cuidado com overflow. |
| 79 | Recursão e busca completa | Backtracking com poda | [CSES 1625 · Grid Path Description](https://cses.fi/problemset/task/1625) |  | Comece sem poda, meça o tempo e acrescente uma poda por vez. Registre o ganho de cada uma. |
| 80 | Lista UFMG · Básicos | Fatorial | [Fatorial · Neps Academy](https://neps.academy/br/course/introducao-a-programacao/lesson/fatorial) |  | Fixação de Básicos (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 81 | Lista UFMG · Básicos | PRIMO | [PRIMO · SPOJ Brasil](https://br.spoj.com/problems/PRIMO/) |  | Fixação de Básicos (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 82 | Lista UFMG · Básicos | Divisibility | [Divisibility · Codeforces](https://codeforces.com/problemset/problem/1328/A) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 83 | Lista UFMG · Básicos | QUERM | [QUERM · SPOJ Brasil](https://br.spoj.com/problems/QUERM/) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 84 | Lista UFMG · Básicos | MINHOCA | [MINHOCA · SPOJ Brasil](https://br.spoj.com/problems/MINHOCA/) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 85 | Lista UFMG · Básicos | Fast Prime | [Fast Prime · beecrowd](https://judge.beecrowd.com/pt/problems/view/1221) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 86 | Lista UFMG · Básicos | Dead Pixel | [Dead Pixel · Codeforces](https://codeforces.com/contest/1315/problem/A) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 87 | Lista UFMG · Básicos | SwapSort | [SwapSort · Codeforces](https://codeforces.com/contest/489/problem/A) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 88 | Lista UFMG · Básicos | Multiplication Dilemma | [Multiplication Dilemma · Codeforces](https://codeforces.com/gym/101972/problem/A) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 89 | Lista UFMG · Básicos | +Odd or -Even | [+Odd or -Even · Codeforces](https://codeforces.com/contest/1311/problem/A) |  | Problema intermediário de Básicos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 90 | Lista UFMG · STL | Dijkstra | [Dijkstra · beecrowd](https://judge.beecrowd.com/pt/problems/view/2653) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 91 | Lista UFMG · STL | Three Strings | [Three Strings · Codeforces](https://codeforces.com/problemset/problem/1301/A) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 92 | Lista UFMG · STL | Business Trip | [Business Trip · Codeforces](https://codeforces.com/contest/149/problem/A) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 93 | Lista UFMG · STL | Palavrmg | [Palavrmg · SPOJ Brasil](https://br.spoj.com/problems/PALAVRMG/) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 94 | Lista UFMG · STL | Bracelmg | [Bracelmg · SPOJ Brasil](https://br.spoj.com/problems/BRACELMG/) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 95 | Lista UFMG · STL | Two numbers | [Two numbers · Codeforces](https://codeforces.com/problemset/problem/1206/A) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 96 | Lista UFMG · STL | Cards | [Cards · Codeforces](https://codeforces.com/problemset/problem/1220/A) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 97 | Lista UFMG · STL | Skier | [Skier · Codeforces](https://codeforces.com/contest/1351/problem/C) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 98 | Lista UFMG · STL | Botas | [Botas · OBI](https://olimpiada.ic.unicamp.br/pratique/p2/2017/f1/botas/) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 99 | Lista UFMG · STL | Little Artem | [Little Artem · Codeforces](https://codeforces.com/contest/1333/problem/A) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 100 | Lista UFMG · STL | Sorted Diff | [Sorted Diff · Codeforces](https://codeforces.com/contest/1339/problem/B) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 101 | Lista UFMG · STL | Game with str | [Game with str · Codeforces](https://codeforces.com/contest/1104/problem/B) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 102 | Lista UFMG · STL | Phoenix Beauty | [Phoenix Beauty · Codeforces](https://codeforces.com/contest/1348/problem/B) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 103 | Lista UFMG · STL | Paralelograms | [Paralelograms · Codeforces](https://codeforces.com/gym/101755/problem/J) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 104 | Lista UFMG · STL | Hyperset | [Hyperset · Codeforces](https://codeforces.com/contest/1287/problem/B) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 105 | Lista UFMG · STL | Distância Amigos | [Distância Amigos · Neps Academy](https://neps.academy/exercise/466) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 106 | Lista UFMG · STL | Make Cents? | [Make Cents? · Codeforces](https://codeforces.com/gym/101350/problem/M) |  | Problema intermediário de STL (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 107 | Contest e revisão | Primeiro ABC virtual | [AtCoder Beginner Contest · virtual](https://atcoder.jp/contests/archive) |  | Faça o contest com relógio. Não pesquise durante o tempo. Depois, upsolving de um problema. |
| 108 | Contest e revisão | Revisão: busca completa | [CSES 1625 · Grid Path Description](https://cses.fi/problemset/task/1625) |  | Refaça a poda que mais ajudou sem olhar o código anterior. Explique a complexidade. |

### Etapa 3 · Ordenação, busca binária, dois ponteiros e guloso

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 109 | Ordenação, set e map | Ordenar e contar distintos | [CSES 1621 · Distinct Numbers](https://cses.fi/problemset/task/1621) | [Aula 1 · STL e C++](https://www.youtube.com/watch?v=beHruxE8D0M) | Resolva com sort+unique e com set. Compare o tempo das duas versões. |
| 110 | Ordenação, set e map | Dois ponteiros após ordenar | [CSES 1084 · Apartments](https://cses.fi/problemset/task/1084) | [Aula 4 · Two Pointers](https://www.youtube.com/watch?v=kpr4obcDTq4) | Ordene os dois arrays e avance o ponteiro que não serve mais. |
| 111 | Ordenação, set e map | Pares com dois ponteiros | [CSES 1090 · Ferris Wheel](https://cses.fi/problemset/task/1090) |  | Junte a mais leve com a mais pesada quando couber. Prove a troca. |
| 112 | Ordenação, set e map | multiset e upper_bound | [CSES 1091 · Concert Tickets](https://cses.fi/problemset/task/1091) |  | Use multiset e remova o elemento vendido. Explique por que lower_bound não basta. |
| 113 | Ordenação, set e map | Varredura de eventos | [CSES 1619 · Restaurant Customers](https://cses.fi/problemset/task/1619) |  | Transforme chegadas e saídas em eventos ordenados e acompanhe o contador. |
| 114 | Ordenação, set e map | Guloso por menor término | [CSES 1629 · Movie Festival](https://cses.fi/problemset/task/1629) | [Aula 2 · Guloso](https://www.youtube.com/watch?v=jZ4Pzf3P-NE) | Ordene pelo fim e escolha o filme que acaba primeiro. Prove com o argumento de troca. |
| 115 | Ordenação, set e map | Soma de dois com map ou ponteiros | [CSES 1640 · Sum of Two Values](https://cses.fi/problemset/task/1640) |  | Resolva das duas formas e mantenha os índices originais. |
| 116 | Ordenação, set e map | Kadane | [CSES 1643 · Maximum Subarray Sum](https://cses.fi/problemset/task/1643) |  | Mantenha a melhor soma que termina na posição atual. Teste um array todo negativo. |
| 117 | Ordenação, set e map | Mediana minimiza a distância | [CSES 1074 · Stick Lengths](https://cses.fi/problemset/task/1074) |  | Mostre por que a mediana é a melhor escolha. Use long long no custo. |
| 118 | Ordenação, set e map | Guloso por prefixo de somas | [CSES 2183 · Missing Coin Sum](https://cses.fi/problemset/task/2183) |  | Ordene e mantenha a maior soma alcançável contínua. Explique o invariante. |
| 119 | Ordenação, set e map | Posições e inversões de ordem | [CSES 2216 · Collecting Numbers](https://cses.fi/problemset/task/2216) |  | Guarde a posição de cada valor e conte quando a de i+1 vem antes da de i. |
| 120 | Ordenação, set e map | Janela com map de últimas posições | [CSES 1141 · Playlist](https://cses.fi/problemset/task/1141) |  | Avance o início da janela quando repetir. Cada ponteiro anda no máximo n vezes. |
| 121 | Ordenação, set e map | multiset e guloso | [CSES 1073 · Towers](https://cses.fi/problemset/task/1073) |  | Ponha cada cubo na torre de menor topo que ainda seja maior que ele. |
| 122 | Ordenação, set e map | set de cortes e multiset de tamanhos | [CSES 1163 · Traffic Lights](https://cses.fi/problemset/task/1163) |  | Mantenha os cortes num set e os tamanhos num multiset. Atualize os dois a cada semáforo. |
| 123 | Busca binária na resposta e guloso | Busca binária na resposta | [CSES 1620 · Factory Machines](https://cses.fi/problemset/task/1620) | [Aula 3 · Busca Binária](https://www.youtube.com/watch?v=s9W9zJrcrzY) | Escreva a função 'dá para fazer em T?' e prove que ela é monótona. Cuidado com overflow no limite superior. |
| 124 | Busca binária na resposta e guloso | Minimizar o máximo | [CSES 1085 · Array Division](https://cses.fi/problemset/task/1085) |  | Busca binária na maior soma permitida, com teste guloso. Confira o caso k=1 e k=n. |
| 125 | Busca binária na resposta e guloso | Ordenar por duração | [CSES 1630 · Tasks and Deadlines](https://cses.fi/problemset/task/1630) |  | Mostre com troca de vizinhos que a menor duração deve vir primeiro. |
| 126 | Busca binária na resposta e guloso | Guloso com prova curta | [CSES 1631 · Reading Books](https://cses.fi/problemset/task/1631) |  | Ache a fórmula com max e soma. Teste um livro muito maior que os outros. |
| 127 | Busca binária na resposta e guloso | priority_queue de quartos livres | [CSES 1164 · Room Allocation](https://cses.fi/problemset/task/1164) |  | Ordene por chegada e reaproveite o quarto que liberou mais cedo. |
| 128 | Busca binária na resposta e guloso | Simulação com fila | [CSES 2162 · Josephus Problem I](https://cses.fi/problemset/task/2162) |  | Simule com queue. Depois, pense em como seria com n muito maior. |
| 129 | Prefixos, janelas e pilha monotônica | Fixar um e dois ponteiros | [CSES 1641 · Sum of Three Values](https://cses.fi/problemset/task/1641) |  | Fixe o primeiro valor e resolva soma de dois com ponteiros. Calcule a complexidade. |
| 130 | Prefixos, janelas e pilha monotônica | Pilha monotônica | [CSES 1645 · Nearest Smaller Values](https://cses.fi/problemset/task/1645) |  | Mantenha uma pilha crescente. Explique por que cada elemento entra e sai uma vez. |
| 131 | Prefixos, janelas e pilha monotônica | Dois ponteiros com positivos | [CSES 1660 · Subarray Sums I](https://cses.fi/problemset/task/1660) |  | Use a janela que cresce e encolhe. Explique por que exigir positivos importa. |
| 132 | Prefixos, janelas e pilha monotônica | Prefixo + map de contagens | [CSES 1661 · Subarray Sums II](https://cses.fi/problemset/task/1661) |  | Conte prefixos iguais a soma−x com map. Compare com a versão anterior. |
| 133 | Prefixos, janelas e pilha monotônica | Prefixos com resto | [CSES 1662 · Subarray Divisibility](https://cses.fi/problemset/task/1662) |  | Agrupe prefixos pelo resto módulo n. Corrija restos negativos. |
| 134 | Prefixos, janelas e pilha monotônica | Janela de soma | [CSES 3220 · Sliding Window Sum](https://cses.fi/problemset/task/3220) |  | Atualize a soma ao entrar e sair um elemento. Leia como a entrada é gerada. |
| 135 | Prefixos, janelas e pilha monotônica | Deque monotônico | [CSES 3221 · Sliding Window Minimum](https://cses.fi/problemset/task/3221) |  | Mantenha um deque de candidatos a mínimo. Cada índice entra e sai uma vez. |
| 136 | Prefixos, janelas e pilha monotônica | Mediana com dois multisets | [CSES 1076 · Sliding Window Median](https://cses.fi/problemset/task/1076) |  | Mantenha a metade de baixo e a de cima equilibradas ao entrar e sair da janela. |
| 137 | Prefixos, janelas e pilha monotônica | Janela com no máximo k distintos | [CSES 2428 · Distinct Values Subarrays II](https://cses.fi/problemset/task/2428) |  | Para cada fim, ache o menor início válido. Some os tamanhos de janela. |
| 138 | Lista UFMG · Guloso | Fatorial | [Fatorial · beecrowd](https://judge.beecrowd.com/pt/problems/view/1936) |  | Fixação de Guloso (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 139 | Lista UFMG · Guloso | Dragon Quest | [Dragon Quest · Codeforces](https://codeforces.com/contest/1337/problem/B) |  | Fixação de Guloso (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 140 | Lista UFMG · Guloso | Phoenix Balance | [Phoenix Balance · Codeforces](https://codeforces.com/contest/1348/problem/A) |  | Fixação de Guloso (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 141 | Lista UFMG · Guloso | Road to Zero | [Road to Zero · Codeforces](https://codeforces.com/contest/1342/problem/A) |  | Fixação de Guloso (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 142 | Lista UFMG · Guloso | Chat Order | [Chat Order · Codeforces](https://codeforces.com/contest/637/problem/B) |  | Fixação de Guloso (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 143 | Lista UFMG · Guloso | Alternating | [Alternating · Codeforces](https://codeforces.com/problemset/problem/1343/C) |  | Fixação de Guloso (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 144 | Lista UFMG · Guloso | Restaurant | [Restaurant · Codeforces](https://codeforces.com/contest/597/problem/B) |  | Fixação de Guloso (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 145 | Lista UFMG · Guloso | Corredor | [Corredor · beecrowd](https://judge.beecrowd.com/pt/problems/view/2463) |  | Problema intermediário de Guloso (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 146 | Lista UFMG · Guloso | Fechadura | [Fechadura · beecrowd](https://judge.beecrowd.com/pt/problems/view/2449) |  | Problema intermediário de Guloso (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 147 | Lista UFMG · Guloso | Ordinskaya | [Ordinskaya · Neps Academy](https://neps.academy/br/exercise/4) |  | Problema intermediário de Guloso (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 148 | Lista UFMG · Guloso | Platforms Jumping | [Platforms Jumping · Codeforces](https://codeforces.com/problemset/problem/1256/C) |  | Problema intermediário de Guloso (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 149 | Lista UFMG · Guloso | Isósceles | [Isósceles · beecrowd](https://judge.beecrowd.com/pt/problems/view/2243) |  | Problema intermediário de Guloso (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 150 | Lista UFMG · Guloso | Pizza | [Pizza · beecrowd](https://judge.beecrowd.com/pt/problems/view/2333) |  | Problema intermediário de Guloso (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 151 | Lista UFMG · Busca Binária | Binary Search | [Binary Search · Codeforces](https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/A) |  | Fixação de Busca Binária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 152 | Lista UFMG · Busca Binária | Frog Jumps | [Frog Jumps · Codeforces](https://codeforces.com/contest/1324/problem/C) |  | Fixação de Busca Binária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 153 | Lista UFMG · Busca Binária | K'th not divisible | [K'th not divisible · Codeforces](https://codeforces.com/contest/1352/problem/C) |  | Fixação de Busca Binária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 154 | Lista UFMG · Busca Binária | Fast Search | [Fast Search · Codeforces](https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/D) |  | Fixação de Busca Binária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 155 | Lista UFMG · Busca Binária | Ropes | [Ropes · Codeforces](https://codeforces.com/edu/course/2/lesson/6/2/practice/contest/283932/problem/B) |  | Fixação de Busca Binária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 156 | Lista UFMG · Busca Binária | Children Holiday | [Children Holiday · Codeforces](https://codeforces.com/edu/course/2/lesson/6/2/practice/contest/283932/problem/D) |  | Fixação de Busca Binária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 157 | Lista UFMG · Busca Binária | Pipoca | [Pipoca · beecrowd](https://judge.beecrowd.com/pt/problems/view/2973) |  | Fixação de Busca Binária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 158 | Lista UFMG · Busca Binária | Make It Good | [Make It Good · Codeforces](https://codeforces.com/contest/1385/problem/C) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 159 | Lista UFMG · Busca Binária | Guess the Number | [Guess the Number · Codeforces](https://codeforces.com/gym/101021/problem/1) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 160 | Lista UFMG · Busca Binária | Energy Exchange | [Energy Exchange · Codeforces](https://codeforces.com/contest/68/problem/B) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 161 | Lista UFMG · Busca Binária | String Game | [String Game · Codeforces](https://codeforces.com/edu/course/2/lesson/6/2/practice/contest/283932/problem/F) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 162 | Lista UFMG · Busca Binária | Mirrored String II | [Mirrored String II · Codeforces](https://codeforces.com/gym/101350/problem/I) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 163 | Lista UFMG · Busca Binária | Divisão de Terras | [Divisão de Terras · Neps Academy](https://neps.academy/problem/682) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 164 | Lista UFMG · Busca Binária | Get Together | [Get Together · Codeforces](https://codeforces.com/edu/course/2/lesson/6/3/practice/contest/285083/problem/A) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 165 | Lista UFMG · Busca Binária | Dark-Side | [Dark-Side · Codeforces](https://codeforces.com/gym/102215/problem/J) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 166 | Lista UFMG · Busca Binária | Pipeline | [Pipeline · Codeforces](https://codeforces.com/problemset/problem/287/B) |  | Problema intermediário de Busca Binária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 167 | Lista UFMG · 2 Ponteiros | Magical Array | [Magical Array · Codeforces](https://codeforces.com/contest/84/problem/B) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 168 | Lista UFMG · 2 Ponteiros | Merging Arrays | [Merging Arrays · Codeforces](https://codeforces.com/edu/course/2/lesson/9/1/practice/contest/307092/problem/A) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 169 | Lista UFMG · 2 Ponteiros | Number of Smaller | [Number of Smaller · Codeforces](https://codeforces.com/edu/course/2/lesson/9/1/practice/contest/307092/problem/B) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 170 | Lista UFMG · 2 Ponteiros | Number of Equal | [Number of Equal · Codeforces](https://codeforces.com/edu/course/2/lesson/9/1/practice/contest/307092/problem/C) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 171 | Lista UFMG · 2 Ponteiros | HOTELS | [HOTELS · SPOJ](https://www.spoj.com/problems/HOTELS/) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 172 | Lista UFMG · 2 Ponteiros | Ternary string | [Ternary string · Codeforces](https://codeforces.com/contest/1354/problem/B) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 173 | Lista UFMG · 2 Ponteiros | Small Sum | [Small Sum · Codeforces](https://codeforces.com/edu/course/2/lesson/9/2/practice/contest/307093/problem/A) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 174 | Lista UFMG · 2 Ponteiros | Big Sum | [Big Sum · Codeforces](https://codeforces.com/edu/course/2/lesson/9/2/practice/contest/307093/problem/B) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 175 | Lista UFMG · 2 Ponteiros | Small Set | [Small Set · Codeforces](https://codeforces.com/edu/course/2/lesson/9/2/practice/contest/307093/problem/E) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 176 | Lista UFMG · 2 Ponteiros | Seat Arrangements | [Seat Arrangements · Codeforces](https://codeforces.com/contest/919/problem/C) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 177 | Lista UFMG · 2 Ponteiros | Rooms | [Rooms · Codeforces](https://codeforces.com/gym/102215/problem/A) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 178 | Lista UFMG · 2 Ponteiros | Kangaroos | [Kangaroos · Codeforces](https://codeforces.com/contest/373/problem/C) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 179 | Lista UFMG · 2 Ponteiros | Spread | [Spread · Codeforces](https://codeforces.com/edu/course/2/lesson/9/2/practice/contest/307093/problem/F) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 180 | Lista UFMG · 2 Ponteiros | Third-Party | [Third-Party · Codeforces](https://codeforces.com/gym/102215/problem/E) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 181 | Lista UFMG · 2 Ponteiros | Glider | [Glider · Codeforces](https://codeforces.com/problemset/problem/1041/D) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 182 | Lista UFMG · 2 Ponteiros | Looped | [Looped · Codeforces](https://codeforces.com/edu/course/2/lesson/9/3/practice/contest/307094/problem/A) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 183 | Lista UFMG · 2 Ponteiros | Total Lenght | [Total Lenght · Codeforces](https://codeforces.com/edu/course/2/lesson/9/3/practice/contest/307094/problem/B) |  | Problema intermediário de 2 Ponteiros (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 184 | Contest e revisão | Div. 4 virtual | [Codeforces Div. 4 · virtual](https://codeforces.com/contests) |  | Faça com relógio e registre o primeiro problema em que travou e por quê. |
| 185 | Contest e revisão | Revisão: busca binária na resposta | [CSES 1085 · Array Division](https://cses.fi/problemset/task/1085) |  | Refaça sem consultar. Escreva o invariante de lo e hi antes do código. |

### Etapa 4 · Grafos I

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 186 | DFS, BFS e componentes | DFS em grade | [CSES 1192 · Counting Rooms](https://cses.fi/problemset/task/1192) | [Aula 5 · Introdução aos Grafos e DFS](https://www.youtube.com/watch?v=2AS8SbpmC7o) | Conte componentes com DFS. Se a recursão estourar, troque por pilha explícita. |
| 187 | DFS, BFS e componentes | BFS com reconstrução de caminho | [CSES 1193 · Labyrinth](https://cses.fi/problemset/task/1193) | [Aula 6 · BFS](https://www.youtube.com/watch?v=_CQ0kQmZhG4) | Guarde o pai de cada célula e reconstrua as direções de trás para frente. |
| 188 | DFS, BFS e componentes | Componentes conexos | [CSES 1666 · Building Roads](https://cses.fi/problemset/task/1666) |  | Lista de adjacência + DFS. Ligue um representante de cada componente ao próximo. |
| 189 | DFS, BFS e componentes | Menor caminho sem pesos | [CSES 1667 · Message Route](https://cses.fi/problemset/task/1667) |  | BFS a partir de 1, guarde pais e imprima o caminho ou IMPOSSIBLE. |
| 190 | DFS, BFS e componentes | Bipartição por cores | [CSES 1668 · Building Teams](https://cses.fi/problemset/task/1668) |  | Pinte com BFS ou DFS alternando cores. Lembre de começar em cada componente. |
| 191 | DFS, BFS e componentes | Ciclo em grafo não dirigido | [CSES 1669 · Round Trip](https://cses.fi/problemset/task/1669) |  | Ache uma aresta de volta na DFS e reconstrua o ciclo pelos pais. |
| 192 | DFS, BFS e componentes | BFS de várias origens | [CSES 1194 · Monsters](https://cses.fi/problemset/task/1194) |  | Rode a BFS dos monstros primeiro e depois a sua, comparando os tempos. |
| 193 | Caminhos mínimos | Dijkstra | [CSES 1671 · Shortest Routes I](https://cses.fi/problemset/task/1671) | [Aula 7 · Dijkstra](https://www.youtube.com/watch?v=Kue4UUxstoU) | Implemente com priority_queue e ignore entradas desatualizadas. Distâncias em long long. |
| 194 | Caminhos mínimos | Floyd–Warshall | [CSES 1672 · Shortest Routes II](https://cses.fi/problemset/task/1672) |  | Use n³ e cuide do infinito. Explique a ordem dos três laços. |
| 195 | Caminhos mínimos | Bellman–Ford e ciclo positivo | [CSES 1673 · High Score](https://cses.fi/problemset/task/1673) |  | Detecte ciclos que alcançam n e que são alcançados de 1. |
| 196 | Caminhos mínimos | Dijkstra com estado | [CSES 1195 · Flight Discount](https://cses.fi/problemset/task/1195) |  | Duplique os vértices em 'com cupom' e 'sem cupom'. |
| 197 | Caminhos mínimos | Ciclo negativo | [CSES 1197 · Cycle Finding](https://cses.fi/problemset/task/1197) |  | Use Bellman–Ford, ache um vértice relaxado na n-ésima rodada e ande n pais para entrar no ciclo. |
| 198 | Caminhos mínimos | Dijkstra com contagens | [CSES 1202 · Investigation](https://cses.fi/problemset/task/1202) |  | Junto da distância, mantenha quantidade, mínimo e máximo de voos. |
| 199 | DAGs, DSU e árvore geradora mínima | Ordenação topológica | [CSES 1679 · Course Schedule](https://cses.fi/problemset/task/1679) | [Aula 13 · Ordenação Topológica](https://www.youtube.com/watch?v=72tlVyx7V9M) | Implemente Kahn. Mostre como detectar ciclo pelo número de vértices processados. |
| 200 | DAGs, DSU e árvore geradora mínima | Maior caminho em DAG | [CSES 1680 · Longest Flight Route](https://cses.fi/problemset/task/1680) |  | DP na ordem topológica, guardando o pai para reconstruir. |
| 201 | DAGs, DSU e árvore geradora mínima | Contar caminhos em DAG | [CSES 1681 · Game Routes](https://cses.fi/problemset/task/1681) |  | DP com soma módulo 10^9+7 na ordem topológica. |
| 202 | DAGs, DSU e árvore geradora mínima | Ciclo em grafo dirigido | [CSES 1678 · Round Trip II](https://cses.fi/problemset/task/1678) |  | DFS com três cores. Reconstrua o ciclo a partir da aresta de volta. |
| 203 | DAGs, DSU e árvore geradora mínima | Kruskal | [CSES 1675 · Road Reparation](https://cses.fi/problemset/task/1675) | [Aula 10 · DSU e Kruskal](https://www.youtube.com/watch?v=vhPwdX5vaio) | Ordene as arestas e use DSU com compressão de caminho. |
| 204 | DAGs, DSU e árvore geradora mínima | DSU com tamanho | [CSES 1676 · Road Construction](https://cses.fi/problemset/task/1676) |  | Mantenha o número de componentes e o maior tamanho a cada união. |
| 205 | Lista UFMG · Grafo e DFS | Costa | [Costa · Neps Academy](https://neps.academy/exercise/329) |  | Fixação de Grafo e DFS (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 206 | Lista UFMG · Grafo e DFS | Cyclic Comp | [Cyclic Comp · Codeforces](https://codeforces.com/contest/977/problem/E) |  | Fixação de Grafo e DFS (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 207 | Lista UFMG · Grafo e DFS | Its the Police | [Its the Police · Codeforces](https://codeforces.com/gym/101149/problem/I) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 208 | Lista UFMG · Grafo e DFS | Pants On Fire! | [Pants On Fire! · Codeforces](https://codeforces.com/gym/101873/problem/D) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 209 | Lista UFMG · Grafo e DFS | Cthulu | [Cthulu · Codeforces](https://codeforces.com/problemset/problem/104/C) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 210 | Lista UFMG · Grafo e DFS | Longest Path | [Longest Path · SPOJ](https://www.spoj.com/problems/PT07Z/) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 211 | Lista UFMG · Grafo e DFS | Military | [Military · Codeforces](https://codeforces.com/contest/1006/problem/E) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 212 | Lista UFMG · Grafo e DFS | Metrô | [Metrô · OBI](https://olimpiada.ic.unicamp.br/pratique/pu/2015/f1/metro/) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 213 | Lista UFMG · Grafo e DFS | Kefa and Park | [Kefa and Park · Codeforces](https://codeforces.com/contest/580/problem/C) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 214 | Lista UFMG · Grafo e DFS | Cover It! | [Cover It! · Codeforces](https://codeforces.com/contest/1176/problem/E) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 215 | Lista UFMG · Grafo e DFS | Metro N Logônia | [Metro N Logônia · OBI](https://olimpiada.ic.unicamp.br/pratique/pu/2019/f3/metro/) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 216 | Lista UFMG · Grafo e DFS | Artwork | [Artwork · Codeforces](https://codeforces.com/gym/102346/problem/A) |  | Problema intermediário de Grafo e DFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 217 | Lista UFMG · BFS | Mapa | [Mapa · OBI](https://olimpiada.ic.unicamp.br/pratique/p2/2017/f2/mapa/) |  | Fixação de BFS (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 218 | Lista UFMG · BFS | Saci | [Saci · Neps Academy](https://neps.academy/exercise/57) |  | Fixação de BFS (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 219 | Lista UFMG · BFS | NAKANJ | [NAKANJ · SPOJ](https://www.spoj.com/problems/NAKANJ/) |  | Fixação de BFS (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 220 | Lista UFMG · BFS | Ladrilhos | [Ladrilhos · Neps Academy](https://neps.academy/br/exercise/122) |  | Fixação de BFS (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 221 | Lista UFMG · BFS | Chuva | [Chuva · Neps Academy](https://neps.academy/exercise/469) |  | Problema intermediário de BFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 222 | Lista UFMG · BFS | Fire | [Fire · Kattis](https://open.kattis.com/problems/fire2) |  | Problema intermediário de BFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 223 | Lista UFMG · BFS | Akbar | [Akbar · SPOJ](https://www.spoj.com/problems/AKBAR/) |  | Problema intermediário de BFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 224 | Lista UFMG · BFS | Right Build | [Right Build · Codeforces](https://codeforces.com/gym/101149/problem/L) |  | Problema intermediário de BFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 225 | Lista UFMG · BFS | Labyrinths | [Labyrinths · Codeforces](https://codeforces.com/gym/100187/problem/E) |  | Problema intermediário de BFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 226 | Lista UFMG · BFS | Distinctive | [Distinctive · Codeforces](https://codeforces.com/gym/101572/problem/D) |  | Problema intermediário de BFS (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 227 | Lista UFMG · Dijkstra | Ez Dijkstra | [Ez Dijkstra · SPOJ](https://www.spoj.com/problems/EZDIJKST/) |  | Fixação de Dijkstra (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 228 | Lista UFMG · Dijkstra | Desvio de Rota | [Desvio de Rota · Neps Academy](https://neps.academy/exercise/296) |  | Fixação de Dijkstra (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 229 | Lista UFMG · Dijkstra | Cryptography | [Cryptography · Codeforces](https://codeforces.com/gym/101845/problem/C) |  | Fixação de Dijkstra (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 230 | Lista UFMG · Dijkstra | Robô Marciano | [Robô Marciano · OBI](https://olimpiada.ic.unicamp.br/pratique/pu/2019/f2/robo/) |  | Problema intermediário de Dijkstra (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 231 | Lista UFMG · Dijkstra | Ambulâncias | [Ambulâncias · beecrowd](https://judge.beecrowd.com/pt/problems/view/2359) |  | Problema intermediário de Dijkstra (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 232 | Lista UFMG · Dijkstra | Train | [Train · AtCoder](https://atcoder.jp/contests/abc192/tasks/abc192_e) |  | Problema intermediário de Dijkstra (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 233 | Lista UFMG · Dijkstra | Buy a Ticket | [Buy a Ticket · Codeforces](https://codeforces.com/problemset/problem/938/D) |  | Problema intermediário de Dijkstra (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 234 | Lista UFMG · Dijkstra | Home | [Home · Codeforces](https://codeforces.com/contest/1422/problem/D) |  | Problema intermediário de Dijkstra (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 235 | Lista UFMG · Dijkstra | Miss Worm | [Miss Worm · beecrowd](https://judge.beecrowd.com/pt/problems/view/1711) |  | Problema intermediário de Dijkstra (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 236 | Lista UFMG · Dijkstra | Free Flights | [Free Flights · Codeforces](https://codeforces.com/gym/102700/problem/F) |  | Problema intermediário de Dijkstra (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 237 | Lista UFMG · DSU/Kruskal | DSU | [DSU · Codeforces](https://codeforces.com/edu/course/2/lesson/7/1/practice/contest/289390/problem/A) |  | Fixação de DSU/Kruskal (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 238 | Lista UFMG · DSU/Kruskal | DSU 2 | [DSU 2 · Codeforces](https://codeforces.com/edu/course/2/lesson/7/1/practice/contest/289390/problem/B) |  | Fixação de DSU/Kruskal (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 239 | Lista UFMG · DSU/Kruskal | MST | [MST · Codeforces](https://codeforces.com/edu/course/2/lesson/7/2/practice/contest/289391/problem/E) |  | Fixação de DSU/Kruskal (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 240 | Lista UFMG · DSU/Kruskal | Asya And Kittens | [Asya And Kittens · Codeforces](https://codeforces.com/contest/1131/problem/F) |  | Fixação de DSU/Kruskal (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 241 | Lista UFMG · DSU/Kruskal | Experience | [Experience · Codeforces](https://codeforces.com/edu/course/2/lesson/7/1/practice/contest/289390/problem/C) |  | Fixação de DSU/Kruskal (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 242 | Lista UFMG · DSU/Kruskal | No Refuel | [No Refuel · Codeforces](https://codeforces.com/edu/course/2/lesson/7/2/practice/contest/289391/problem/G) |  | Problema intermediário de DSU/Kruskal (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 243 | Lista UFMG · DSU/Kruskal | Cut | [Cut · Codeforces](https://codeforces.com/edu/course/2/lesson/7/1/practice/contest/289390/problem/D) |  | Problema intermediário de DSU/Kruskal (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 244 | Lista UFMG · DSU/Kruskal | Artwork | [Artwork · Kattis](https://open.kattis.com/problems/artwork) |  | Problema intermediário de DSU/Kruskal (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 245 | Lista UFMG · DSU/Kruskal | Dense MST | [Dense MST · Codeforces](https://codeforces.com/edu/course/2/lesson/7/2/practice/contest/289391/problem/F) |  | Problema intermediário de DSU/Kruskal (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 246 | Lista UFMG · DSU/Kruskal | Oil | [Oil · Codeforces](https://codeforces.com/edu/course/2/lesson/7/2/practice/contest/289391/problem/H) |  | Problema intermediário de DSU/Kruskal (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 247 | Lista UFMG · DSU/Kruskal | Almost | [Almost · Kattis](https://open.kattis.com/problems/almostunionfind) |  | Problema intermediário de DSU/Kruskal (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 248 | Lista UFMG · DSU/Kruskal | Monkeys | [Monkeys · Codeforces](https://codeforces.com/edu/course/2/lesson/7/1/practice/contest/289390/problem/E) |  | Problema intermediário de DSU/Kruskal (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 249 | Contest e revisão | Div. 3 virtual | [Codeforces Div. 3 · virtual](https://codeforces.com/contests) |  | Faça com relógio. No upsolving, priorize o problema de grafo, se houver. |
| 250 | Contest e revisão | Revisão: grafo de estados | [CSES 1195 · Flight Discount](https://cses.fi/problemset/task/1195) |  | Refaça e explique como modelar 'com/sem cupom' como vértices. |

### Etapa 5 · Programação dinâmica

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 251 | DP em uma dimensão | Estado e transição | [CSES 1633 · Dice Combinations](https://cses.fi/problemset/task/1633) | [Aula 8.1 · Programação Dinâmica](https://www.youtube.com/watch?v=IGBXQVZblxg) | Defina dp[s] em uma frase antes de codificar. Confira os casos base. |
| 252 | DP em uma dimensão | Mínimo de moedas | [CSES 1634 · Minimizing Coins](https://cses.fi/problemset/task/1634) |  | Escreva a versão recursiva com memo e depois a iterativa. |
| 253 | DP em uma dimensão | Contagem com ordem | [CSES 1635 · Coin Combinations I](https://cses.fi/problemset/task/1635) |  | Laço externo no valor, interno nas moedas. Explique por que isso conta ordens. |
| 254 | DP em uma dimensão | Contagem sem ordem | [CSES 1636 · Coin Combinations II](https://cses.fi/problemset/task/1636) |  | Inverta os laços e explique a diferença para a versão anterior. |
| 255 | DP em uma dimensão | DP ou guloso? | [CSES 1637 · Removing Digits](https://cses.fi/problemset/task/1637) |  | Resolva com DP e teste se o guloso de tirar o maior dígito dá o mesmo. |
| 256 | Grade, mochila e sequências | DP em grade | [CSES 1638 · Grid Paths I](https://cses.fi/problemset/task/1638) |  | dp[i][j] a partir de cima e da esquerda, zerando armadilhas. |
| 257 | Grade, mochila e sequências | Mochila 0/1 | [CSES 1158 · Book Shop](https://cses.fi/problemset/task/1158) | [Aula 8.3 · Programação Dinâmica](https://www.youtube.com/watch?v=8MkrYk0uNAg) | Use um vetor e percorra o orçamento de trás para frente. Explique o porquê. |
| 258 | Grade, mochila e sequências | Estado com o último valor | [CSES 1746 · Array Description](https://cses.fi/problemset/task/1746) |  | dp[i][v]: formas com a posição i valendo v. |
| 259 | Grade, mochila e sequências | Distância de edição | [CSES 1639 · Edit Distance](https://cses.fi/problemset/task/1639) | [Aula 8.2 · Programação Dinâmica (LCS e edição)](https://www.youtube.com/watch?v=KmOIGwEqFWQ) | Monte a tabela à mão para duas strings curtas antes do código. |
| 260 | Grade, mochila e sequências | LCS com reconstrução | [CSES 3403 · Longest Common Subsequence](https://cses.fi/problemset/task/3403) |  | Calcule a tabela e volte pelo caminho ótimo para imprimir a subsequência. |
| 261 | Grade, mochila e sequências | Somas alcançáveis | [CSES 1745 · Money Sums](https://cses.fi/problemset/task/1745) |  | DP booleana de mochila. Liste as somas em ordem. |
| 262 | Grade, mochila e sequências | Contagem de partições | [CSES 1093 · Two Sets II](https://cses.fi/problemset/task/1093) |  | Conte subconjuntos com metade da soma e trate a dupla contagem. |
| 263 | Grade, mochila e sequências | LIS em O(n log n) | [CSES 1145 · Increasing Subsequence](https://cses.fi/problemset/task/1145) |  | Mantenha o menor fim para cada tamanho com lower_bound. |
| 264 | Intervalos, ordenação, bitmask e dígitos | DP de cortes | [CSES 1744 · Rectangle Cutting](https://cses.fi/problemset/task/1744) |  | dp[a][b] tentando todos os cortes. Calcule a complexidade. |
| 265 | Intervalos, ordenação, bitmask e dígitos | DP de intervalo em jogo | [CSES 1097 · Removal Game](https://cses.fi/problemset/task/1097) |  | dp[l][r] = melhor diferença para quem joga. Converta no total do primeiro. |
| 266 | Intervalos, ordenação, bitmask e dígitos | DP + busca binária | [CSES 1140 · Projects](https://cses.fi/problemset/task/1140) |  | Ordene pelo fim e ache, com busca binária, o último projeto compatível. |
| 267 | Intervalos, ordenação, bitmask e dígitos | DP com dois estados | [CSES 2413 · Counting Towers](https://cses.fi/problemset/task/2413) |  | Separe torres que terminam com bloco largo e com dois blocos finos. |
| 268 | Intervalos, ordenação, bitmask e dígitos | DP em máscaras | [CSES 1653 · Elevator Rides](https://cses.fi/problemset/task/1653) | [Aula 14 · Operações Bitwise e DP Bitmask](https://www.youtube.com/watch?v=c9rZGG4Lspo) | dp[mask] = (viagens, peso da última). Explique a ordem de comparação. |
| 269 | Intervalos, ordenação, bitmask e dígitos | Caminho hamiltoniano por bitmask | [CSES 1690 · Hamiltonian Flights](https://cses.fi/problemset/task/1690) |  | dp[mask][v] com transições só a partir de máscaras que contêm 1. |
| 270 | Intervalos, ordenação, bitmask e dígitos | DP de perfil | [CSES 2181 · Counting Tilings](https://cses.fi/problemset/task/2181) |  | Preencha coluna por coluna guardando o perfil da próxima coluna. |
| 271 | Intervalos, ordenação, bitmask e dígitos | DP de dígitos | [CSES 2220 · Counting Numbers](https://cses.fi/problemset/task/2220) |  | Conte até X com estado (posição, último dígito, limitado, começou). |
| 272 | Lista UFMG · DP | Frog 2 | [Frog 2 · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_b) |  | Fixação de DP (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 273 | Lista UFMG · DP | Knapsack | [Knapsack · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_d) |  | Fixação de DP (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 274 | Lista UFMG · DP | Vacation | [Vacation · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_c) |  | Fixação de DP (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 275 | Lista UFMG · DP | Consecutive | [Consecutive · Codeforces](https://codeforces.com/contest/977/problem/F) |  | Fixação de DP (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 276 | Lista UFMG · DP | Buns | [Buns · Codeforces](https://codeforces.com/contest/106/problem/C) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 277 | Lista UFMG · DP | Caesar's Legions | [Caesar's Legions · Codeforces](https://codeforces.com/problemset/problem/118/D) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 278 | Lista UFMG · DP | Vladik and Trip | [Vladik and Trip · Codeforces](https://codeforces.com/contest/811/problem/C) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 279 | Lista UFMG · DP | Porcelain | [Porcelain · Codeforces](https://codeforces.com/contest/148/problem/E) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 280 | Lista UFMG · DP | LCS | [LCS · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_f) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 281 | Lista UFMG · DP | Edit Distance | [Edit Distance · SPOJ](https://www.spoj.com/problems/EDIST/) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 282 | Lista UFMG · DP | Coins | [Coins · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_i) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 283 | Lista UFMG · DP | Grid 1 | [Grid 1 · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_h) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 284 | Lista UFMG · DP | Knapsack 2 | [Knapsack 2 · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_e) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 285 | Lista UFMG · DP | Destroy It! | [Destroy It! · Codeforces](https://codeforces.com/contest/1176/problem/F) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 286 | Lista UFMG · DP | Bag of mice | [Bag of mice · Codeforces](https://codeforces.com/problemset/problem/148/D) |  | Problema intermediário de DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 287 | Lista UFMG · Bitwise | Missing | [Missing · Codeforces](https://codeforces.com/gym/102215/problem/H) |  | Fixação de Bitwise (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 288 | Lista UFMG · Bitwise | Dishes | [Dishes · Codeforces](https://codeforces.com/contest/580/problem/D) |  | Fixação de Bitwise (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 289 | Lista UFMG · Bitwise | Music | [Music · Codeforces](https://codeforces.com/gym/101908/problem/F) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 290 | Lista UFMG · Bitwise | Compatible | [Compatible · Codeforces](https://codeforces.com/contest/165/problem/E) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 291 | Lista UFMG · Bitwise | Genius | [Genius · Codeforces](https://codeforces.com/contest/1492/problem/D) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 292 | Lista UFMG · Bitwise | Path | [Path · SPOJ](https://www.spoj.com/problems/RIOI_2_3/) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 293 | Lista UFMG · Bitwise | xor-MST | [xor-MST · Codeforces](https://codeforces.com/contest/959/problem/E) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 294 | Lista UFMG · Bitwise | Random | [Random · Codeforces](https://codeforces.com/gym/100883/problem/A) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 295 | Lista UFMG · Bitwise | Matching | [Matching · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_o) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 296 | Lista UFMG · Bitwise | Vowels | [Vowels · Codeforces](https://codeforces.com/contest/383/problem/E) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 297 | Lista UFMG · Bitwise | Grouping | [Grouping · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_u) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 298 | Lista UFMG · Bitwise | Sandy and Nuts | [Sandy and Nuts · Codeforces](https://codeforces.com/contest/599/problem/E) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 299 | Lista UFMG · Bitwise | Keyboard Purchase | [Keyboard Purchase · Codeforces](https://codeforces.com/contest/1238/problem/E) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 300 | Lista UFMG · Bitwise | Juzzhu | [Juzzhu · Codeforces](https://codeforces.com/problemset/problem/449/D) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 301 | Lista UFMG · Bitwise | Juntando Capitais | [Juntando Capitais · beecrowd](https://judge.beecrowd.com/pt/problems/view/2885) |  | Problema intermediário de Bitwise (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 302 | Contest e revisão | Div. 3 virtual focado em DP | [Codeforces Div. 3 · virtual](https://codeforces.com/contests) |  | Faça com relógio. No upsolving, escreva estado e transição em uma frase cada. |
| 303 | Contest e revisão | Revisão: ordem dos laços | [CSES 1636 · Coin Combinations II](https://cses.fi/problemset/task/1636) |  | Refaça Coin Combinations I e II e explique a diferença para alguém. |

### Etapa 6 · Matemática

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 304 | Teoria dos números | Exponenciação rápida | [CSES 1095 · Exponentiation](https://cses.fi/problemset/task/1095) | [Aula 11 · Exponenciação Rápida e Recorrência Linear](https://www.youtube.com/watch?v=J-ndCm9IJ-E) | Implemente iterativa e recursiva. Conte as multiplicações para b=10^9. |
| 305 | Teoria dos números | Pequeno teorema de Fermat | [CSES 1712 · Exponentiation II](https://cses.fi/problemset/task/1712) | [Aula 12 · Teoria dos Números](https://www.youtube.com/watch?v=EiEmhW8_Stw) | Reduza o expoente módulo p−1. Explique quando isso vale. |
| 306 | Teoria dos números | Crivo e divisores | [CSES 1713 · Counting Divisors](https://cses.fi/problemset/task/1713) |  | Pré-calcule o menor fator primo e conte divisores pela fatoração. |
| 307 | Teoria dos números | Contagem de múltiplos | [CSES 1081 · Common Divisors](https://cses.fi/problemset/task/1081) |  | Para cada d, conte quantos elementos são múltiplos. Ache o maior d com dois ou mais. |
| 308 | Teoria dos números | Blocos de n/i | [CSES 1082 · Sum of Divisors](https://cses.fi/problemset/task/1082) |  | Agrupe os i com o mesmo n/i e some em blocos. Cuidado com o módulo nas somas. |
| 309 | Teoria dos números | Fórmulas de divisores | [CSES 2182 · Divisor Analysis](https://cses.fi/problemset/task/2182) |  | Derive quantidade, soma e produto pela fatoração. O produto usa Fermat no expoente. |
| 310 | Teoria dos números | Inclusão–exclusão | [CSES 2185 · Prime Multiples](https://cses.fi/problemset/task/2185) |  | Percorra subconjuntos de primos e alterne sinais. Evite overflow no produto. |
| 311 | Combinatória e matrizes | Fatoriais e inversos modulares | [CSES 1079 · Binomial Coefficients](https://cses.fi/problemset/task/1079) |  | Pré-calcule fatoriais e inversos com exponenciação. |
| 312 | Combinatória e matrizes | Multinomial | [CSES 1715 · Creating Strings II](https://cses.fi/problemset/task/1715) |  | Divida o fatorial pelas repetições de cada letra usando inversos. |
| 313 | Combinatória e matrizes | Estrelas e barras | [CSES 1716 · Distributing Apples](https://cses.fi/problemset/task/1716) |  | Modele como posições de separadores e use o binomial. |
| 314 | Combinatória e matrizes | Desarranjos | [CSES 1717 · Christmas Party](https://cses.fi/problemset/task/1717) |  | Ache a recorrência e confira para n até 4 à mão. |
| 315 | Combinatória e matrizes | Exponenciação de matriz | [CSES 1722 · Fibonacci Numbers](https://cses.fi/problemset/task/1722) |  | Monte a matriz 2×2 de Fibonacci e eleve a n. |
| 316 | Combinatória e matrizes | Recorrência linear por matriz | [CSES 1096 · Throwing Dice](https://cses.fi/problemset/task/1096) |  | Monte a matriz 6×6 da recorrência dos dados. |
| 317 | Combinatória e matrizes | Potência da matriz de adjacência | [CSES 1723 · Graph Paths I](https://cses.fi/problemset/task/1723) |  | Explique por que A^k conta caminhos de k arestas. |
| 318 | Probabilidade e jogos | DP de probabilidade | [CSES 1725 · Dice Probability](https://cses.fi/problemset/task/1725) | [Aula 15 · Probabilidade e Valor Esperado](https://www.youtube.com/watch?v=pUTKI7-Yez4) | DP da distribuição da soma. Imprima com a precisão pedida. |
| 319 | Probabilidade e jogos | Valor esperado pelo máximo | [CSES 1727 · Candy Lottery](https://cses.fi/problemset/task/1727) |  | Use P(max ≤ i) − P(max ≤ i−1). Cuidado com o arredondamento. |
| 320 | Probabilidade e jogos | Nim e XOR | [CSES 1730 · Nim Game I](https://cses.fi/problemset/task/1730) |  | Prove com o argumento das posições perdedoras por que o XOR decide o jogo. |
| 321 | Probabilidade e jogos | Nim com limite de retirada | [CSES 1098 · Nim Game II](https://cses.fi/problemset/task/1098) |  | Ache o Grundy de uma pilha por força bruta e descubra o padrão. |
| 322 | Probabilidade e jogos | Redução a Nim | [CSES 1099 · Stair Game](https://cses.fi/problemset/task/1099) |  | Descubra quais degraus importam e reduza a Nim. |
| 323 | Probabilidade e jogos | Sprague–Grundy | [CSES 2207 · Grundy's Game](https://cses.fi/problemset/task/2207) |  | Calcule Grundy por força bruta para n pequeno e observe o padrão nos valores grandes. |
| 324 | Lista UFMG · Teoria dos Números | Candies | [Candies · Codeforces](https://codeforces.com/contest/1343/problem/A) |  | Fixação de Teoria dos Números (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 325 | Lista UFMG · Teoria dos Números | Estrela | [Estrela · beecrowd](https://judge.beecrowd.com/pt/problems/view/1233) |  | Fixação de Teoria dos Números (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 326 | Lista UFMG · Teoria dos Números | Diofanto | [Diofanto · SPOJ Brasil](https://br.spoj.com/problems/DIOFANTO/) |  | Fixação de Teoria dos Números (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 327 | Lista UFMG · Teoria dos Números | Beautiful | [Beautiful · Codeforces](https://codeforces.com/problemset/problem/300/C) |  | Fixação de Teoria dos Números (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 328 | Lista UFMG · Teoria dos Números | Enlarge GCD | [Enlarge GCD · Codeforces](https://codeforces.com/problemset/problem/1034/A) |  | Problema intermediário de Teoria dos Números (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 329 | Lista UFMG · Teoria dos Números | Macacos | [Macacos · beecrowd](https://judge.beecrowd.com/pt/problems/view/2681) |  | Problema intermediário de Teoria dos Números (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 330 | Lista UFMG · Teoria dos Números | Counting Coprime Pairs | [Counting Coprime Pairs · CSES](https://cses.fi/problemset/task/2417) |  | Problema intermediário de Teoria dos Números (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 331 | Lista UFMG · Teoria dos Números | Same GCDs | [Same GCDs · Codeforces](https://codeforces.com/contest/1295/problem/D) |  | Problema intermediário de Teoria dos Números (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 332 | Lista UFMG · Teoria dos Números | Multipliers (outro) | [Multipliers (outro) · Codeforces](https://codeforces.com/contest/615/problem/D) |  | Problema intermediário de Teoria dos Números (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 333 | Lista UFMG · Teoria dos Números | Remainders Game | [Remainders Game · Codeforces](https://codeforces.com/problemset/problem/687/B) |  | Problema intermediário de Teoria dos Números (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 334 | Lista UFMG · Teoria dos Números | Border | [Border · Codeforces](https://codeforces.com/contest/1011/problem/E) |  | Fixação de Teoria dos Números (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 335 | Lista UFMG · Combinatória | Popcorn | [Popcorn · Codeforces](https://codeforces.com/gym/101147/problem/D) |  | Fixação de Combinatória (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 336 | Lista UFMG · Combinatória | Number of Products | [Number of Products · Codeforces](https://codeforces.com/gym/102348/problem/F) |  | Fixação de Combinatória (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 337 | Lista UFMG · Combinatória | It-Milha | [It-Milha · beecrowd](https://judge.beecrowd.com/pt/problems/view/1338) |  | Fixação de Combinatória (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 338 | Lista UFMG · Combinatória | Count the Arrays | [Count the Arrays · Codeforces](https://codeforces.com/contest/1312/problem/D) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 339 | Lista UFMG · Combinatória | Sticks | [Sticks · Codeforces](https://codeforces.com/contest/572/problem/C) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 340 | Lista UFMG · Combinatória | Almost Prime | [Almost Prime · SPOJ](https://www.spoj.com/problems/KPRIMESB/) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 341 | Lista UFMG · Combinatória | Galactic Olympic | [Galactic Olympic · Codeforces](https://codeforces.com/gym/101147/problem/G) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 342 | Lista UFMG · Combinatória | Independent Set | [Independent Set · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_p) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 343 | Lista UFMG · Combinatória | Devu and Flowers | [Devu and Flowers · Codeforces](https://codeforces.com/contest/451/problem/E) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 344 | Lista UFMG · Combinatória | Snake Rana | [Snake Rana · Codeforces](https://codeforces.com/problemset/gymProblem/101350/G) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 345 | Lista UFMG · Combinatória | Take your Seat | [Take your Seat · Codeforces](https://codeforces.com/gym/102222/problem/D) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 346 | Lista UFMG · Combinatória | Distinc Subsequences | [Distinc Subsequences · SPOJ](https://www.spoj.com/problems/DSUBSEQ/) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 347 | Lista UFMG · Combinatória | Distribuindo Adesivos | [Distribuindo Adesivos · Neps Academy](https://old.neps.academy/problem/811) |  | Problema intermediário de Combinatória (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 348 | Lista UFMG · Teoria dos Jogos | Jogo de Boca | [Jogo de Boca · beecrowd](https://judge.beecrowd.com/pt/problems/view/2667) |  | Fixação de Teoria dos Jogos (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 349 | Lista UFMG · Teoria dos Jogos | Coins Game | [Coins Game · SPOJ](https://www.spoj.com/problems/MCOINS/en/) |  | Fixação de Teoria dos Jogos (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 350 | Lista UFMG · Teoria dos Jogos | Seagulls | [Seagulls · Codeforces](https://codeforces.com/gym/101350/problem/E) |  | Fixação de Teoria dos Jogos (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 351 | Lista UFMG · Teoria dos Jogos | Alice&Brown | [Alice&Brown · AtCoder](https://atcoder.jp/contests/abc059/tasks/arc072_b) |  | Fixação de Teoria dos Jogos (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 352 | Lista UFMG · Teoria dos Jogos | Fox and Card | [Fox and Card · Codeforces](https://codeforces.com/problemset/problem/388/C) |  | Fixação de Teoria dos Jogos (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 353 | Lista UFMG · Teoria dos Jogos | Marbles | [Marbles · Codeforces](https://codeforces.com/gym/101908/problem/B) |  | Problema intermediário de Teoria dos Jogos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 354 | Lista UFMG · Teoria dos Jogos | Stones | [Stones · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_k) |  | Problema intermediário de Teoria dos Jogos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 355 | Lista UFMG · Teoria dos Jogos | Black Out | [Black Out · Kattis](https://open.kattis.com/problems/blackout) |  | Problema intermediário de Teoria dos Jogos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 356 | Lista UFMG · Teoria dos Jogos | Deque | [Deque · AtCoder](https://atcoder.jp/contests/dp/tasks/dp_l) |  | Problema intermediário de Teoria dos Jogos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 357 | Lista UFMG · Teoria dos Jogos | Liegues of Legendre | [Liegues of Legendre · Codeforces](https://codeforces.com/problemset/problem/603/C) |  | Problema intermediário de Teoria dos Jogos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 358 | Lista UFMG · Teoria dos Jogos | Tic-tac-toe | [Tic-tac-toe · beecrowd](https://judge.beecrowd.com/pt/problems/view/1130) |  | Problema intermediário de Teoria dos Jogos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 359 | Lista UFMG · Teoria dos Jogos | Berzerk | [Berzerk · Codeforces](https://codeforces.com/problemset/problem/787/C) |  | Problema intermediário de Teoria dos Jogos (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 360 | Lista UFMG · FEXP/Recorrência | Fibonacci | [Fibonacci · Codeforces](https://codeforces.com/gym/102644/problem/C) |  | Fixação de FEXP/Recorrência (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 361 | Lista UFMG · FEXP/Recorrência | Easy Tiling | [Easy Tiling · CodeChef](https://www.codechef.com/CDMT2014/problems/TILE) |  | Fixação de FEXP/Recorrência (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 362 | Lista UFMG · FEXP/Recorrência | Last Digit | [Last Digit · SPOJ](https://www.spoj.com/problems/LASTDIG/) |  | Fixação de FEXP/Recorrência (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 363 | Lista UFMG · FEXP/Recorrência | Locker | [Locker · SPOJ](https://www.spoj.com/problems/LOCKER/) |  | Fixação de FEXP/Recorrência (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 364 | Lista UFMG · FEXP/Recorrência | Random Mood | [Random Mood · Codeforces](https://codeforces.com/gym/102644/problem/A) |  | Fixação de FEXP/Recorrência (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 365 | Lista UFMG · FEXP/Recorrência | Just Add It | [Just Add It · SPOJ](https://www.spoj.com/problems/ZSUM/) |  | Fixação de FEXP/Recorrência (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 366 | Lista UFMG · FEXP/Recorrência | String Mood | [String Mood · Codeforces](https://codeforces.com/gym/102644/problem/B) |  | Problema intermediário de FEXP/Recorrência (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 367 | Lista UFMG · FEXP/Recorrência | Apple Trees | [Apple Trees · Codeforces](https://codeforces.com/gym/101845/problem/A) |  | Problema intermediário de FEXP/Recorrência (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 368 | Lista UFMG · FEXP/Recorrência | Count Paths | [Count Paths · Codeforces](https://codeforces.com/gym/102644/problem/D) |  | Problema intermediário de FEXP/Recorrência (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 369 | Lista UFMG · FEXP/Recorrência | Iterated | [Iterated · Codeforces](https://codeforces.com/problemset/problem/678/D) |  | Problema intermediário de FEXP/Recorrência (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 370 | Lista UFMG · FEXP/Recorrência | Genome | [Genome · Codeforces](https://codeforces.com/problemset/problem/222/E) |  | Problema intermediário de FEXP/Recorrência (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 371 | Lista UFMG · FEXP/Recorrência | Recurrence with Square | [Recurrence with Square · Codeforces](https://codeforces.com/gym/102644/problem/G) |  | Problema intermediário de FEXP/Recorrência (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 372 | Lista UFMG · FEXP/Recorrência | Knight Paths | [Knight Paths · Codeforces](https://codeforces.com/gym/102644/problem/E) |  | Problema intermediário de FEXP/Recorrência (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 373 | Contest e revisão | Primeiro Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Mire em A e B rápidos e use o resto em C. Registre o tempo de cada um. |
| 374 | Contest e revisão | Revisão: biblioteca de módulo | [CSES 1079 · Binomial Coefficients](https://cses.fi/problemset/task/1079) |  | Escreva do zero seu trecho de fatoriais, inversos e binomial e guarde no seu caderno de códigos. |

### Etapa 7 · Estruturas de dados para intervalos

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 375 | Prefixos, sparse table e Fenwick | Somas prefixadas | [CSES 1646 · Static Range Sum Queries](https://cses.fi/problemset/task/1646) |  | Resolva em O(1) por consulta. Use long long. |
| 376 | Prefixos, sparse table e Fenwick | Sparse table | [CSES 1647 · Static Range Minimum Queries](https://cses.fi/problemset/task/1647) |  | Monte a tabela de mínimos por potências de 2 e responda em O(1). |
| 377 | Prefixos, sparse table e Fenwick | Fenwick (BIT) | [CSES 1648 · Dynamic Range Sum Queries](https://cses.fi/problemset/task/1648) |  | Implemente update e query. Explique o papel de i & -i. |
| 378 | Prefixos, sparse table e Fenwick | XOR por prefixo | [CSES 1650 · Range Xor Queries](https://cses.fi/problemset/task/1650) |  | Mesma ideia das somas, com XOR. Explique por que XOR é inversível. |
| 379 | Prefixos, sparse table e Fenwick | BIT sobre diferenças | [CSES 1651 · Range Update Queries](https://cses.fi/problemset/task/1651) |  | Atualize intervalos com duas operações pontuais no array de diferenças. |
| 380 | Prefixos, sparse table e Fenwick | Prefixos 2D | [CSES 1652 · Forest Queries](https://cses.fi/problemset/task/1652) |  | Monte o prefixo 2D e responda com inclusão–exclusão. |
| 381 | Segment tree | Segment tree de mínimo | [CSES 1649 · Dynamic Range Minimum Queries](https://cses.fi/problemset/task/1649) | [Aula 9 · SegTree](https://www.youtube.com/watch?v=OW_nQN-UQhA) | Implemente a segment tree iterativa ou recursiva e teste contra força bruta. |
| 382 | Segment tree | Descida na segment tree | [CSES 1143 · Hotel Queries](https://cses.fi/problemset/task/1143) |  | Desça pela árvore até o primeiro hotel com quartos suficientes. |
| 383 | Segment tree | k-ésimo elemento | [CSES 1749 · List Removals](https://cses.fi/problemset/task/1749) |  | Use a árvore de contagens para achar a k-ésima posição viva. |
| 384 | Segment tree | Compressão de coordenadas | [CSES 1144 · Salary Queries](https://cses.fi/problemset/task/1144) |  | Leia todas as consultas antes, comprima os valores e use um BIT. |
| 385 | Segment tree | Nós com informação combinada | [CSES 2166 · Prefix Sum Queries](https://cses.fi/problemset/task/2166) |  | Cada nó guarda soma e melhor prefixo. Escreva a função de combinar. |
| 386 | Segment tree | Kadane na segment tree | [CSES 1190 · Subarray Sum Queries](https://cses.fi/problemset/task/1190) |  | Cada nó guarda soma, prefixo, sufixo e melhor. Teste o merge à mão. |
| 387 | Segment tree | Consultas offline | [CSES 1734 · Distinct Values Queries](https://cses.fi/problemset/task/1734) |  | Ordene as consultas pelo fim e mantenha só a última ocorrência de cada valor no BIT. |
| 388 | Lazy propagation e persistência | Lazy com soma e atribuição | [CSES 1735 · Range Updates and Sums](https://cses.fi/problemset/task/1735) |  | Defina como as duas marcas se compõem antes de codificar. |
| 389 | Lazy propagation e persistência | Lazy de progressão aritmética | [CSES 1736 · Polynomial Queries](https://cses.fi/problemset/task/1736) |  | Guarde primeiro termo e razão pendentes e some PAs no nó. |
| 390 | Lazy propagation e persistência | Segment tree persistente | [CSES 1737 · Range Queries and Copies](https://cses.fi/problemset/task/1737) |  | Crie nós novos só no caminho alterado. Conte a memória usada. |
| 391 | Lista UFMG · SegTree | SegTree Sum | [SegTree Sum · Codeforces](https://codeforces.com/edu/course/2/lesson/4/1/practice/contest/273169/problem/A) |  | Fixação de SegTree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 392 | Lista UFMG · SegTree | Minimum SegTree | [Minimum SegTree · Codeforces](https://codeforces.com/edu/course/2/lesson/4/1/practice/contest/273169/problem/B) |  | Fixação de SegTree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 393 | Lista UFMG · SegTree | Pennitentiary | [Pennitentiary · Codeforces](https://codeforces.com/gym/101879/problem/G) |  | Fixação de SegTree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 394 | Lista UFMG · SegTree | Number Minimums | [Number Minimums · Codeforces](https://codeforces.com/edu/course/2/lesson/4/1/practice/contest/273169/problem/C) |  | Fixação de SegTree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 395 | Lista UFMG · SegTree | Acordes | [Acordes · beecrowd](https://judge.beecrowd.com/pt/problems/view/2658) |  | Fixação de SegTree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 396 | Lista UFMG · SegTree | Segment Max Sum | [Segment Max Sum · Codeforces](https://codeforces.com/edu/course/2/lesson/4/2/practice/contest/273278/problem/A) |  | Fixação de SegTree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 397 | Lista UFMG · SegTree | Sign Alternation | [Sign Alternation · Codeforces](https://codeforces.com/edu/course/2/lesson/4/4/practice/contest/274684/problem/A) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 398 | Lista UFMG · SegTree | K'Th One | [K'Th One · Codeforces](https://codeforces.com/edu/course/2/lesson/4/2/practice/contest/273278/problem/B) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 399 | Lista UFMG · SegTree | Number of Different | [Number of Different · Codeforces](https://codeforces.com/edu/course/2/lesson/4/4/practice/contest/274684/problem/D) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 400 | Lista UFMG · SegTree | Brackets | [Brackets · Codeforces](https://codeforces.com/contest/380/problem/C) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 401 | Lista UFMG · SegTree | Earthquakes | [Earthquakes · Codeforces](https://codeforces.com/edu/course/2/lesson/4/4/practice/contest/274684/problem/E) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 402 | Lista UFMG · SegTree | Nested Segments | [Nested Segments · Codeforces](https://codeforces.com/edu/course/2/lesson/4/3/practice/contest/274545/problem/C) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 403 | Lista UFMG · SegTree | Ant Colony | [Ant Colony · Codeforces](https://codeforces.com/contest/474/problem/F) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 404 | Lista UFMG · SegTree | Painter | [Painter · Codeforces](https://codeforces.com/edu/course/2/lesson/5/4/practice/contest/280801/problem/C) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 405 | Lista UFMG · SegTree | Weighted | [Weighted · Codeforces](https://codeforces.com/edu/course/2/lesson/5/4/practice/contest/280801/problem/D) |  | Problema intermediário de SegTree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 406 | Lista UFMG · Binary Index Tree (BIT) | Pizza Cutter | [Pizza Cutter · Codeforces](https://codeforces.com/gym/101908/problem/C) |  | Fixação de Binary Index Tree (BIT) (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 407 | Lista UFMG · Binary Index Tree (BIT) | Multiset | [Multiset · Codeforces](https://codeforces.com/contest/1354/problem/D) |  | Fixação de Binary Index Tree (BIT) (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 408 | Lista UFMG · Binary Index Tree (BIT) | Enemy is Weak | [Enemy is Weak · Codeforces](https://codeforces.com/problemset/problem/61/E) |  | Fixação de Binary Index Tree (BIT) (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 409 | Lista UFMG · Binary Index Tree (BIT) | Subsequences | [Subsequences · Codeforces](https://codeforces.com/contest/597/problem/C) |  | Problema intermediário de Binary Index Tree (BIT) (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 410 | Lista UFMG · Binary Index Tree (BIT) | Moving Points | [Moving Points · Codeforces](https://codeforces.com/contest/1311/problem/F) |  | Problema intermediário de Binary Index Tree (BIT) (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 411 | Lista UFMG · Binary Index Tree (BIT) | Schweisen | [Schweisen · beecrowd](https://judge.beecrowd.com/pt/problems/view/1112) |  | Problema intermediário de Binary Index Tree (BIT) (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 412 | Contest e revisão | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Faça com relógio. No upsolving, procure o problema de estrutura de dados. |
| 413 | Contest e revisão | Revisão: sua segment tree | [CSES 1735 · Range Updates and Sums](https://cses.fi/problemset/task/1735) |  | Reescreva a lazy do zero em menos de 15 minutos e guarde no caderno de códigos. |

### Etapa 8 · Árvores

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 414 | DFS em árvores e rerooting | Tamanho de subárvore | [CSES 1674 · Subordinates](https://cses.fi/problemset/task/1674) |  | DFS que retorna o tamanho. Com n=2·10^5, considere DFS iterativa. |
| 415 | DFS em árvores e rerooting | Diâmetro | [CSES 1131 · Tree Diameter](https://cses.fi/problemset/task/1131) |  | Faça duas BFS e depois a DP com as duas maiores alturas. Compare. |
| 416 | DFS em árvores e rerooting | DP em árvore | [CSES 1130 · Tree Matching](https://cses.fi/problemset/task/1130) |  | dp[v][0/1]: v livre ou usado. Escreva as transições. |
| 417 | DFS em árvores e rerooting | Maior distância de cada vértice | [CSES 1132 · Tree Distances I](https://cses.fi/problemset/task/1132) |  | Use as pontas do diâmetro e duas BFS. |
| 418 | DFS em árvores e rerooting | Rerooting | [CSES 1133 · Tree Distances II](https://cses.fi/problemset/task/1133) |  | Calcule a resposta da raiz e mova a raiz para cada filho em O(1). |
| 419 | Binary lifting, LCA e Euler tour | Binary lifting | [CSES 1687 · Company Queries I](https://cses.fi/problemset/task/1687) | [Aula 17 · Árvores: LCA, Euler Tour e Binary Lifting](https://www.youtube.com/watch?v=WnTq74ds4bg) | Monte up[k][v] e suba k pelos bits. |
| 420 | Binary lifting, LCA e Euler tour | LCA | [CSES 1688 · Company Queries II](https://cses.fi/problemset/task/1688) |  | Iguale profundidades e suba os dois juntos. |
| 421 | Binary lifting, LCA e Euler tour | Distância via LCA | [CSES 1135 · Distance Queries](https://cses.fi/problemset/task/1135) |  | Use profundidade[a] + profundidade[b] − 2·profundidade[lca]. |
| 422 | Binary lifting, LCA e Euler tour | Diferenças em árvore | [CSES 1136 · Counting Paths](https://cses.fi/problemset/task/1136) |  | Some +1 nas pontas e −1 no LCA e no pai dele. Acumule de baixo para cima. |
| 423 | Binary lifting, LCA e Euler tour | Euler tour + BIT | [CSES 1137 · Subtree Queries](https://cses.fi/problemset/task/1137) |  | Achate a árvore com tin/tout e responda subárvores como intervalos. |
| 424 | Binary lifting, LCA e Euler tour | Caminho até a raiz com Euler tour | [CSES 1138 · Path Queries](https://cses.fi/problemset/task/1138) |  | Atualize intervalo de subárvore e consulte ponto. |
| 425 | HLD, small-to-large e centroide | Heavy-light decomposition | [CSES 2134 · Path Queries II](https://cses.fi/problemset/task/2134) | [Introdução a Heavy-Light Decomposition (HLD)](https://www.youtube.com/watch?v=L8mxYASOU2E) | Quebre o caminho em cadeias pesadas e use segment tree em cada pedaço. |
| 426 | HLD, small-to-large e centroide | Small-to-large | [CSES 1139 · Distinct Colors](https://cses.fi/problemset/task/1139) |  | Junte o set menor no maior. Explique a complexidade O(n log² n). |
| 427 | HLD, small-to-large e centroide | Centroide | [CSES 2079 · Finding a Centroid](https://cses.fi/problemset/task/2079) |  | Ache o vértice cujas subárvores têm no máximo n/2. |
| 428 | HLD, small-to-large e centroide | Decomposição por centroide | [CSES 2080 · Fixed-Length Paths I](https://cses.fi/problemset/task/2080) |  | Conte caminhos que passam pelo centroide e recurse nas partes. |
| 429 | Lista UFMG · LCA/Binary-Lifting | LCA | [LCA · SPOJ](https://www.spoj.com/problems/LCA/) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 430 | Lista UFMG · LCA/Binary-Lifting | DISQUERY | [DISQUERY · SPOJ](https://www.spoj.com/problems/DISQUERY/) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 431 | Lista UFMG · LCA/Binary-Lifting | NTICKETS | [NTICKETS · SPOJ](https://www.spoj.com/problems/NTICKETS/) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 432 | Lista UFMG · LCA/Binary-Lifting | QTREE2 | [QTREE2 · SPOJ](https://www.spoj.com/problems/QTREE2/) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 433 | Lista UFMG · LCA/Binary-Lifting | Jogo da Memória | [Jogo da Memória · beecrowd](https://judge.beecrowd.com/pt/problems/view/1928) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 434 | Lista UFMG · LCA/Binary-Lifting | Knights | [Knights · Codeforces](https://codeforces.com/problemset/problem/33/D) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 435 | Lista UFMG · LCA/Binary-Lifting | Gold Transfer | [Gold Transfer · Codeforces](https://codeforces.com/contest/1535/problem/E) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 436 | Lista UFMG · LCA/Binary-Lifting | New Year Tree | [New Year Tree · Codeforces](https://codeforces.com/contest/379/problem/F) |  | Fixação de LCA/Binary-Lifting (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 437 | Lista UFMG · HLD | QTREE | [QTREE · SPOJ](https://www.spoj.com/problems/QTREE/) |  | Fixação de HLD (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 438 | Lista UFMG · HLD | Carpet | [Carpet · Codeforces](https://codeforces.com/gym/101611/problem/C) |  | Fixação de HLD (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 439 | Lista UFMG · HLD | Country Division | [Country Division · Codeforces](https://codeforces.com/gym/102215/problem/D) |  | Problema intermediário de HLD (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 440 | Lista UFMG · HLD | GOT | [GOT · SPOJ](https://www.spoj.com/problems/GOT/) |  | Problema intermediário de HLD (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 441 | Lista UFMG · Centroid-Decomposition | Distance in a Tree | [Distance in a Tree · Codeforces](https://codeforces.com/contest/161/problem/D) |  | Fixação de Centroid-Decomposition (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 442 | Lista UFMG · Centroid-Decomposition | Ciel the Commander | [Ciel the Commander · Codeforces](https://codeforces.com/contest/321/problem/C) |  | Fixação de Centroid-Decomposition (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 443 | Lista UFMG · Centroid-Decomposition | XOR Trip | [XOR Trip · Codeforces](https://codeforces.com/contest/766/problem/E) |  | Fixação de Centroid-Decomposition (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 444 | Lista UFMG · Centroid-Decomposition | Xenia and Tree | [Xenia and Tree · Codeforces](https://codeforces.com/contest/342/problem/E) |  | Problema intermediário de Centroid-Decomposition (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 445 | Lista UFMG · Centroid-Decomposition | Digit | [Digit · Codeforces](https://codeforces.com/contest/716/problem/E) |  | Problema intermediário de Centroid-Decomposition (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 446 | Lista UFMG · Centroid-Decomposition | Close Vertices | [Close Vertices · Codeforces](https://codeforces.com/contest/293/problem/E) |  | Problema intermediário de Centroid-Decomposition (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 447 | Lista UFMG · Sack/Small to Large | Lomsat Gelral | [Lomsat Gelral · Codeforces](https://codeforces.com/contest/600/problem/E) |  | Fixação de Sack/Small to Large (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 448 | Lista UFMG · Sack/Small to Large | Tree Requests | [Tree Requests · Codeforces](https://codeforces.com/contest/570/problem/D) |  | Fixação de Sack/Small to Large (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 449 | Lista UFMG · Sack/Small to Large | Blood Cousins Return | [Blood Cousins Return · Codeforces](https://codeforces.com/contest/246/problem/E) |  | Fixação de Sack/Small to Large (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 450 | Lista UFMG · Sack/Small to Large | Merging Towers | [Merging Towers · Codeforces](https://codeforces.com/contest/1380/problem/E) |  | Fixação de Sack/Small to Large (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 451 | Contest e revisão | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Faça com relógio e compare seu tempo em A–C com o último Div. 2. |
| 452 | Contest e revisão | Revisão: LCA de cabeça | [CSES 1688 · Company Queries II](https://cses.fi/problemset/task/1688) |  | Reescreva o binary lifting do zero e guarde no caderno de códigos. |

### Etapa 9 · Strings

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 453 | Prefix function, Z e hashing | KMP | [CSES 1753 · String Matching](https://cses.fi/problemset/task/1753) | [Algoritmo de KMP](https://www.youtube.com/watch?v=RXISWaGmYW8) | Implemente a função prefixo e conte ocorrências em padrão#texto. |
| 454 | Prefix function, Z e hashing | Bordas pela função prefixo | [CSES 1732 · Finding Borders](https://cses.fi/problemset/task/1732) |  | Siga a cadeia pi[n−1], pi[pi[n−1]−1], … |
| 455 | Prefix function, Z e hashing | Períodos pela função Z | [CSES 1733 · Finding Periods](https://cses.fi/problemset/task/1733) |  | Teste cada período p com z[p] ≥ n−p. |
| 456 | Prefix function, Z e hashing | Busca binária + hashing | [CSES 2106 · Repeating Substring](https://cses.fi/problemset/task/2106) | [Aula 16 · String Hashing](https://www.youtube.com/watch?v=Yh4AFmKMSz4) | Busca binária no tamanho e hash para achar repetição. Use dois módulos ou 64 bits. |
| 457 | Trie, palíndromos e estruturas de sufixo | Trie + DP | [CSES 1731 · Word Combinations](https://cses.fi/problemset/task/1731) | [Aula 18 · Trie](https://www.youtube.com/watch?v=XglZ5BhNHbI) | Monte a trie do dicionário e ande nela a partir de cada posição. |
| 458 | Trie, palíndromos e estruturas de sufixo | Menor rotação | [CSES 1110 · Minimal Rotation](https://cses.fi/problemset/task/1110) |  | Resolva com Booth ou com duplicação da string e comparação esperta. |
| 459 | Trie, palíndromos e estruturas de sufixo | Manacher | [CSES 1111 · Longest Palindrome](https://cses.fi/problemset/task/1111) |  | Implemente Manacher e confira com a versão O(n²) em strings pequenas. |
| 460 | Trie, palíndromos e estruturas de sufixo | Vários padrões | [CSES 2102 · Finding Patterns](https://cses.fi/problemset/task/2102) |  | Use Aho–Corasick ou suffix array. Escolha um e explique por quê. |
| 461 | Trie, palíndromos e estruturas de sufixo | Suffix array + LCP | [CSES 2105 · Distinct Substrings](https://cses.fi/problemset/task/2105) |  | Some n − sa[i] − lcp[i]. Teste com 'aaa' e 'abc'. |
| 462 | Lista UFMG · Hashing | Password | [Password · Codeforces](https://codeforces.com/problemset/problem/126/B) |  | Fixação de Hashing (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 463 | Lista UFMG · Hashing | Degrees | [Degrees · Codeforces](https://codeforces.com/contest/7/problem/D) |  | Fixação de Hashing (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 464 | Lista UFMG · Hashing | Prefix-Suffix | [Prefix-Suffix · Codeforces](https://codeforces.com/contest/1326/problem/D2) |  | Problema intermediário de Hashing (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 465 | Lista UFMG · Hashing | Profiles | [Profiles · Codeforces](https://codeforces.com/contest/154/problem/C) |  | Problema intermediário de Hashing (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 466 | Lista UFMG · Hashing | Santa Claus | [Santa Claus · Codeforces](https://codeforces.com/contest/752/problem/D) |  | Problema intermediário de Hashing (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 467 | Lista UFMG · Hashing | Palindromic | [Palindromic · Codeforces](https://codeforces.com/contest/835/problem/D) |  | Problema intermediário de Hashing (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 468 | Lista UFMG · Hashing | CD | [CD · Codeforces](https://codeforces.com/contest/727/problem/E) |  | Problema intermediário de Hashing (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 469 | Lista UFMG · Hashing | Deletions | [Deletions · Codeforces](https://codeforces.com/contest/19/problem/C) |  | Problema intermediário de Hashing (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 470 | Lista UFMG · Hashing | String Compression | [String Compression · Codeforces](https://codeforces.com/contest/825/problem/F) |  | Problema intermediário de Hashing (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 471 | Lista UFMG · KMP/Autômato | Prefixes and Suffixes | [Prefixes and Suffixes · Codeforces](https://codeforces.com/contest/432/problem/D) |  | Problema intermediário de KMP/Autômato (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 472 | Lista UFMG · KMP/Autômato | MUH and Cube Walls | [MUH and Cube Walls · Codeforces](https://codeforces.com/problemset/problem/471/D) |  | Problema intermediário de KMP/Autômato (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 473 | Lista UFMG · KMP/Autômato | Awesome Brother | [Awesome Brother · Codeforces](https://codeforces.com/gym/102020/problem/A) |  | Problema intermediário de KMP/Autômato (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 474 | Lista UFMG · KMP/Autômato | Dishonest Driver | [Dishonest Driver · Codeforces](https://codeforces.com/gym/102465/problem/K) |  | Problema intermediário de KMP/Autômato (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 475 | Lista UFMG · KMP/Autômato | Mysterious Code | [Mysterious Code · Codeforces](https://codeforces.com/contest/1163/problem/D) |  | Problema intermediário de KMP/Autômato (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 476 | Lista UFMG · Suffix-Array | SA - 1 | [SA - 1 · Codeforces](https://codeforces.com/edu/course/2/lesson/2/1/practice/contest/269100/problem/A) |  | Fixação de Suffix-Array (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 477 | Lista UFMG · Suffix-Array | Counting Substrings | [Counting Substrings · Codeforces](https://codeforces.com/edu/course/2/lesson/2/3/practice/contest/269118/problem/B) |  | Fixação de Suffix-Array (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 478 | Lista UFMG · Suffix-Array | Common Prefixes | [Common Prefixes · AtCoder](https://atcoder.jp/contests/abc213/tasks/abc213_f) |  | Fixação de Suffix-Array (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 479 | Lista UFMG · Suffix-Array | Substring Order I | [Substring Order I · CSES](https://cses.fi/problemset/task/2108) |  | Fixação de Suffix-Array (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 480 | Lista UFMG · Suffix-Array | Erase and Extend | [Erase and Extend · Codeforces](https://codeforces.com/contest/1537/problem/E2) |  | Fixação de Suffix-Array (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 481 | Lista UFMG · Suffix-Array | Standing Out from the Herd | [Standing Out from the Herd · USACO](https://usaco.org/index.php?page=viewproblem2&cpid=768) |  | Fixação de Suffix-Array (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 482 | Lista UFMG · Suffix-Array | Martian Strings | [Martian Strings · Codeforces](https://codeforces.com/problemset/problem/149/E) |  | Fixação de Suffix-Array (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 483 | Lista UFMG · Suffix-Array | Couple of BipBop | [Couple of BipBop · Codeforces](https://codeforces.com/gym/105327/problem/C) |  | Problema intermediário de Suffix-Array (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 484 | Lista UFMG · Suffix-Array | Who Says a Pun? | [Who Says a Pun? · AtCoder](https://atcoder.jp/contests/abc141/tasks/abc141_e) |  | Problema intermediário de Suffix-Array (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 485 | Lista UFMG · Suffix-Array | Fake News | [Fake News · Codeforces](https://codeforces.com/contest/802/problem/I) |  | Problema intermediário de Suffix-Array (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 486 | Lista UFMG · Suffix-Array | Forbidden Indices | [Forbidden Indices · Codeforces](https://codeforces.com/contest/873/problem/F) |  | Problema intermediário de Suffix-Array (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 487 | Lista UFMG · Suffix-Array | Substring Order II | [Substring Order II · CSES](https://cses.fi/problemset/task/2109) |  | Problema intermediário de Suffix-Array (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 488 | Lista UFMG · Suffix-Array | Little Elephant and Strings | [Little Elephant and Strings · Codeforces](https://codeforces.com/problemset/problem/204/E) |  | Problema intermediário de Suffix-Array (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 489 | Lista UFMG · Suffix-Array | Tricky and Clever Password | [Tricky and Clever Password · Codeforces](https://codeforces.com/contest/30/problem/E) |  | Problema intermediário de Suffix-Array (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 490 | Lista UFMG · Trie | DICT | [DICT · SPOJ](https://www.spoj.com/problems/DICT/) |  | Fixação de Trie (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 491 | Lista UFMG · Trie | PHONELIST | [PHONELIST · SPOJ](https://www.spoj.com/problems/PHONELST/) |  | Fixação de Trie (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 492 | Lista UFMG · Trie | Vasiliy's Multiset | [Vasiliy's Multiset · Codeforces](https://codeforces.com/problemset/problem/706/D) |  | Fixação de Trie (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 493 | Lista UFMG · Trie | Good Substrings | [Good Substrings · Codeforces](https://codeforces.com/problemset/problem/271/D) |  | Fixação de Trie (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 494 | Lista UFMG · Trie | Perfect Security | [Perfect Security · Codeforces](https://codeforces.com/contest/923/problem/C) |  | Problema intermediário de Trie (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 495 | Lista UFMG · Trie | Sausage | [Sausage · Codeforces](https://codeforces.com/contest/282/problem/E) |  | Problema intermediário de Trie (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 496 | Lista UFMG · Trie | Strange Lesson | [Strange Lesson · Codeforces](https://codeforces.com/contest/842/problem/D) |  | Problema intermediário de Trie (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 497 | Lista UFMG · Trie | Half Palindrome | [Half Palindrome · Codeforces](https://codeforces.com/contest/557/problem/E) |  | Problema intermediário de Trie (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 498 | Lista UFMG · Aho-Corasick | Counting patterns | [Counting patterns · CSES](https://cses.fi/problemset/task/2103) |  | Fixação de Aho-Corasick (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 499 | Lista UFMG · Aho-Corasick | e-Government | [e-Government · Codeforces](https://codeforces.com/contest/163/problem/E) |  | Fixação de Aho-Corasick (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 500 | Lista UFMG · Aho-Corasick | X-Prime | [X-Prime · Codeforces](https://codeforces.com/contest/1400/problem/F) |  | Problema intermediário de Aho-Corasick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 501 | Lista UFMG · Aho-Corasick | Cultivando | [Cultivando · beecrowd](https://judge.beecrowd.com/pt/problems/view/1141) |  | Problema intermediário de Aho-Corasick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 502 | Lista UFMG · Aho-Corasick | Death | [Death · Codeforces](https://codeforces.com/contest/1437/problem/G) |  | Problema intermediário de Aho-Corasick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 503 | Lista UFMG · Aho-Corasick | Consistent | [Consistent · Codeforces](https://codeforces.com/gym/101741/problem/K) |  | Problema intermediário de Aho-Corasick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 504 | Lista UFMG · Aho-Corasick | Birthday | [Birthday · Codeforces](https://codeforces.com/contest/590/problem/E) |  | Problema intermediário de Aho-Corasick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 505 | Contest e revisão | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Faça com relógio. Registre problemas de string que apareceram. |
| 506 | Contest e revisão | Revisão: KMP de cabeça | [CSES 1753 · String Matching](https://cses.fi/problemset/task/1753) |  | Reescreva a função prefixo do zero e guarde no caderno de códigos. |

### Etapa 10 · Grafos avançados e fluxos

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 507 | Componentes fortes, 2-SAT e pontes | Conectividade forte | [CSES 1682 · Flight Routes Check](https://cses.fi/problemset/task/1682) |  | Teste alcance a partir de 1 no grafo e no grafo invertido. |
| 508 | Componentes fortes, 2-SAT e pontes | SCC (Kosaraju ou Tarjan) | [CSES 1683 · Planets and Kingdoms](https://cses.fi/problemset/task/1683) |  | Implemente um dos dois e numere os componentes. |
| 509 | Componentes fortes, 2-SAT e pontes | 2-SAT | [CSES 1684 · Giant Pizza](https://cses.fi/problemset/task/1684) |  | Monte o grafo de implicações e leia a resposta pela ordem dos componentes. |
| 510 | Componentes fortes, 2-SAT e pontes | Condensação + DP | [CSES 1686 · Coin Collector](https://cses.fi/problemset/task/1686) |  | Comprima as SCC num DAG e faça DP de moedas. |
| 511 | Componentes fortes, 2-SAT e pontes | Pontes | [CSES 2076 · Necessary Roads](https://cses.fi/problemset/task/2076) |  | Use tempos de entrada e low-link na DFS. |
| 512 | Componentes fortes, 2-SAT e pontes | Pontos de articulação | [CSES 2077 · Necessary Cities](https://cses.fi/problemset/task/2077) |  | Adapte o low-link para vértices. Trate a raiz à parte. |
| 513 | Caminhos eulerianos e grafos funcionais | Circuito euleriano | [CSES 1691 · Mail Delivery](https://cses.fi/problemset/task/1691) |  | Verifique graus e use Hierholzer. Confira se usou todas as arestas. |
| 514 | Caminhos eulerianos e grafos funcionais | Caminho euleriano dirigido | [CSES 1693 · Teleporters Path](https://cses.fi/problemset/task/1693) |  | Verifique graus de entrada e saída e use Hierholzer. |
| 515 | Caminhos eulerianos e grafos funcionais | De Bruijn | [CSES 1692 · De Bruijn Sequence](https://cses.fi/problemset/task/1692) |  | Modele cada string de n−1 bits como vértice e ache um circuito euleriano. |
| 516 | Caminhos eulerianos e grafos funcionais | Binary lifting em grafo funcional | [CSES 1750 · Planets Queries I](https://cses.fi/problemset/task/1750) |  | Monte saltos de 2^k e responda k teleportes. |
| 517 | Caminhos eulerianos e grafos funcionais | Ciclos em grafo funcional | [CSES 1160 · Planets Queries II](https://cses.fi/problemset/task/1160) |  | Combine distância até o ciclo e posição no ciclo. |
| 518 | Caminhos eulerianos e grafos funcionais | Comprimento de rotas | [CSES 1751 · Planets Cycles](https://cses.fi/problemset/task/1751) |  | Ache o ciclo de cada componente e propague as distâncias. |
| 519 | Fluxo e emparelhamento | Fluxo máximo | [CSES 1694 · Download Speed](https://cses.fi/problemset/task/1694) |  | Implemente Dinic e teste em grafos pequenos à mão. |
| 520 | Fluxo e emparelhamento | Corte mínimo | [CSES 1695 · Police Chase](https://cses.fi/problemset/task/1695) |  | Depois do fluxo, ache os vértices alcançáveis no residual e liste as arestas do corte. |
| 521 | Fluxo e emparelhamento | Emparelhamento bipartido | [CSES 1696 · School Dance](https://cses.fi/problemset/task/1696) |  | Modele com fonte e sumidouro, ou use Kuhn. Imprima os pares. |
| 522 | Fluxo e emparelhamento | Caminhos disjuntos em arestas | [CSES 1711 · Distinct Routes](https://cses.fi/problemset/task/1711) |  | Use o fluxo e extraia os caminhos do residual. |
| 523 | Lista UFMG · SCC/2-SAT | Checkposts | [Checkposts · Codeforces](https://codeforces.com/contest/427/problem/C) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 524 | Lista UFMG · SCC/2-SAT | Ligthing Away | [Ligthing Away · UVa Online Judge](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=2870) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 525 | Lista UFMG · SCC/2-SAT | Reachability | [Reachability · Codeforces](https://codeforces.com/contest/999/problem/E) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 526 | Lista UFMG · SCC/2-SAT | Door | [Door · Codeforces](https://codeforces.com/contest/776/problem/D) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 527 | Lista UFMG · SCC/2-SAT | The Largest Clique | [The Largest Clique · UVa Online Judge](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=2299) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 528 | Lista UFMG · SCC/2-SAT | Bertown Roads | [Bertown Roads · Codeforces](https://codeforces.com/contest/118/problem/E) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 529 | Lista UFMG · SCC/2-SAT | How many paths? | [How many paths? · Codeforces](https://codeforces.com/contest/1547/problem/G) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 530 | Lista UFMG · SCC/2-SAT | Birdwatching | [Birdwatching · Codeforces](https://codeforces.com/gym/102501/problem/K) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 531 | Lista UFMG · SCC/2-SAT | Falling Sand | [Falling Sand · Codeforces](https://codeforces.com/contest/1534/problem/F2) |  | Problema intermediário de SCC/2-SAT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 532 | Lista UFMG · Matching Máximo | Array and Operation | [Array and Operation · Codeforces](https://codeforces.com/problemset/problem/498/C) |  | Problema intermediário de Matching Máximo (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 533 | Lista UFMG · Matching Máximo | The Wall | [The Wall · Codeforces](https://codeforces.com/gym/101147/problem/C) |  | Problema intermediário de Matching Máximo (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 534 | Lista UFMG · Matching Máximo | Plug It In | [Plug It In · Codeforces](https://codeforces.com/gym/101873/problem/F) |  | Problema intermediário de Matching Máximo (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 535 | Lista UFMG · Matching Máximo | Slippers | [Slippers · Codeforces](https://codeforces.com/gym/102156/problem/I) |  | Problema intermediário de Matching Máximo (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 536 | Lista UFMG · Matching Máximo | Button Lock | [Button Lock · Codeforces](https://codeforces.com/contest/1510/problem/B) |  | Problema intermediário de Matching Máximo (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 537 | Lista UFMG · Fluxo | Behind the Wall | [Behind the Wall · Codeforces](https://codeforces.com/gym/101149/problem/D) |  | Problema intermediário de Fluxo (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 538 | Lista UFMG · Fluxo | How Many? | [How Many? · Codeforces](https://codeforces.com/gym/101667/problem/E) |  | Problema intermediário de Fluxo (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 539 | Contest e revisão | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Faça com relógio. Tente D e registre a ideia, mesmo sem código. |
| 540 | Contest e revisão | Revisão: Dinic de cabeça | [CSES 1694 · Download Speed](https://cses.fi/problemset/task/1694) |  | Reescreva Dinic do zero e guarde no caderno de códigos. |

### Etapa 11 · Geometria computacional

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 541 | Primitivas e polígonos | Produto vetorial | [CSES 2189 · Point Location Test](https://cses.fi/problemset/task/2189) | [Aula 19 · Introdução à Geometria Computacional](https://www.youtube.com/watch?v=lbsNRKxA6ng) | Use inteiros de 64 bits. Nada de ponto flutuante aqui. |
| 542 | Primitivas e polígonos | Interseção de segmentos | [CSES 2190 · Line Segment Intersection](https://cses.fi/problemset/task/2190) |  | Combine orientações e trate os casos colineares. |
| 543 | Primitivas e polígonos | Shoelace | [CSES 2191 · Polygon Area](https://cses.fi/problemset/task/2191) |  | Calcule a área dobrada em inteiros e imprima sem perder precisão. |
| 544 | Primitivas e polígonos | Ponto em polígono | [CSES 2192 · Point in Polygon](https://cses.fi/problemset/task/2192) |  | Teste a borda primeiro e depois conte cruzamentos de um raio. |
| 545 | Primitivas e polígonos | Teorema de Pick | [CSES 2193 · Polygon Lattice Points](https://cses.fi/problemset/task/2193) |  | Use mdc para pontos na borda e Pick para os de dentro. |
| 546 | Fecho convexo e varreduras | Fecho convexo | [CSES 2195 · Convex Hull](https://cses.fi/problemset/task/2195) |  | Implemente monotone chain e inclua os pontos colineares como o problema pede. |
| 547 | Fecho convexo e varreduras | Par mais próximo | [CSES 2194 · Minimum Euclidean Distance](https://cses.fi/problemset/task/2194) |  | Ordene por x e mantenha os candidatos por y numa janela. |
| 548 | Fecho convexo e varreduras | Varredura + segment tree | [CSES 1741 · Area of Rectangles](https://cses.fi/problemset/task/1741) |  | Varra por x e mantenha o comprimento coberto em y. |
| 549 | Lista UFMG · Primitivas Geométricas | Triangle | [Triangle · Codeforces](https://codeforces.com/contest/1337/problem/A) |  | Fixação de Primitivas Geométricas (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 550 | Lista UFMG · Primitivas Geométricas | Aerodynamic | [Aerodynamic · Codeforces](https://codeforces.com/contest/1300/problem/D) |  | Fixação de Primitivas Geométricas (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 551 | Lista UFMG · Primitivas Geométricas | Amazing Cake | [Amazing Cake · beecrowd](https://judge.beecrowd.com/pt/problems/view/1631) |  | Fixação de Primitivas Geométricas (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 552 | Lista UFMG · Primitivas Geométricas | Elevator | [Elevator · beecrowd](https://judge.beecrowd.com/pt/problems/view/1124) |  | Fixação de Primitivas Geométricas (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 553 | Lista UFMG · Primitivas Geométricas | Lazy Physics Cat | [Lazy Physics Cat · Codeforces](https://codeforces.com/gym/101350/problem/J) |  | Fixação de Primitivas Geométricas (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 554 | Lista UFMG · Primitivas Geométricas | Black Hole | [Black Hole · beecrowd](https://judge.beecrowd.com/pt/problems/view/1783) |  | Fixação de Primitivas Geométricas (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 555 | Lista UFMG · Primitivas Geométricas | Spliting Coke | [Spliting Coke · beecrowd](https://judge.beecrowd.com/pt/problems/view/1549) |  | Fixação de Primitivas Geométricas (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 556 | Lista UFMG · Primitivas Geométricas | Toboggan | [Toboggan · beecrowd](https://judge.beecrowd.com/pt/problems/view/1223) |  | Problema intermediário de Primitivas Geométricas (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 557 | Lista UFMG · Line Sweep | Nate and Game | [Nate and Game · Codeforces](https://codeforces.com/gym/102051/problem/G) |  | Fixação de Line Sweep (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 558 | Lista UFMG · Line Sweep | Covered Points | [Covered Points · Codeforces](https://codeforces.com/contest/1000/problem/C) |  | Fixação de Line Sweep (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 559 | Lista UFMG · Line Sweep | Rectangles | [Rectangles · Codeforces](https://codeforces.com/problemset/problem/1028/C) |  | Fixação de Line Sweep (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 560 | Lista UFMG · Line Sweep | Monkeying Around | [Monkeying Around · Codeforces](https://codeforces.com/gym/101350/problem/F) |  | Problema intermediário de Line Sweep (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 561 | Lista UFMG · Line Sweep | Nested Ranges Count | [Nested Ranges Count · CSES](https://cses.fi/problemset/task/2169) |  | Problema intermediário de Line Sweep (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 562 | Lista UFMG · Line Sweep | Palindrome Sum | [Palindrome Sum · Codeforces](https://codeforces.com/contest/1343/problem/D) |  | Problema intermediário de Line Sweep (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 563 | Lista UFMG · Line Sweep | Mars Map | [Mars Map · SPOJ](https://www.spoj.com/problems/NKMARS/) |  | Problema intermediário de Line Sweep (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 564 | Lista UFMG · Line Sweep | Forests in Danger | [Forests in Danger · Codeforces](https://codeforces.com/gym/102346/problem/F) |  | Problema intermediário de Line Sweep (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 565 | Lista UFMG · Geometria | Rectangle Park | [Rectangle Park · beecrowd](https://judge.beecrowd.com/pt/problems/view/1938) |  | Fixação de Geometria (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 566 | Lista UFMG · Geometria | Curling | [Curling · Codeforces](https://codeforces.com/contest/908/problem/C) |  | Fixação de Geometria (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 567 | Lista UFMG · Geometria | Hipercampo | [Hipercampo · beecrowd](https://judge.beecrowd.com/pt/problems/view/2665) |  | Fixação de Geometria (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 568 | Lista UFMG · Geometria | Convex Hull | [Convex Hull · Kattis](https://open.kattis.com/problems/convexhull) |  | Fixação de Geometria (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 569 | Lista UFMG · Geometria | Closest Pair | [Closest Pair · beecrowd](https://judge.beecrowd.com/pt/problems/view/1295) |  | Fixação de Geometria (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 570 | Lista UFMG · Geometria | Cocircular | [Cocircular · beecrowd](https://judge.beecrowd.com/pt/problems/view/1137) |  | Fixação de Geometria (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 571 | Lista UFMG · Geometria | ICPC Finals | [ICPC Finals · beecrowd](https://judge.beecrowd.com/pt/problems/view/1455) |  | Problema intermediário de Geometria (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 572 | Lista UFMG · Geometria | Goemon | [Goemon · beecrowd](https://judge.beecrowd.com/pt/problems/view/1613) |  | Problema intermediário de Geometria (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 573 | Lista UFMG · Geometria | Onion | [Onion · beecrowd](https://judge.beecrowd.com/pt/problems/view/1464) |  | Problema intermediário de Geometria (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 574 | Lista UFMG · Geometria | Perfume | [Perfume · SPOJ](https://www.spoj.com/problems/PERFUME/en/) |  | Problema intermediário de Geometria (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 575 | Lista UFMG · Geometria | Paris by Night | [Paris by Night · Codeforces](https://codeforces.com/gym/102465/problem/F) |  | Problema intermediário de Geometria (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 576 | Contest e revisão | Primeiro simulado de maratona | [Simulado Maratona SBC · Codeforces Gym](https://codeforces.com/gyms) |  | Faça uma prova da Maratona SBC em 5 horas. Anote os problemas de geometria. |
| 577 | Contest e revisão | Revisão: biblioteca de geometria | [CSES 2195 · Convex Hull](https://cses.fi/problemset/task/2195) |  | Junte ponto, produto vetorial, orientação e fecho no caderno de códigos. |

### Etapa 12 · Técnicas avançadas

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 578 | Meet in the middle, bitsets e XOR | Meet in the middle | [CSES 1628 · Meet in the Middle](https://cses.fi/problemset/task/1628) |  | Divida em duas metades de 20 e combine as somas ordenadas. |
| 579 | Meet in the middle, bitsets e XOR | Bitset e popcount | [CSES 2136 · Hamming Distance](https://cses.fi/problemset/task/2136) |  | Compare as strings como inteiros e use __builtin_popcount. |
| 580 | Meet in the middle, bitsets e XOR | Trie binária | [CSES 1655 · Maximum Xor Subarray](https://cses.fi/problemset/task/1655) |  | Insira prefixos de XOR na trie e busque o melhor complemento. |
| 581 | Meet in the middle, bitsets e XOR | Base linear de XOR | [CSES 3191 · Maximum Xor Subset](https://cses.fi/problemset/task/3191) |  | Monte a base por eliminação gaussiana em bits. |
| 582 | Meet in the middle, bitsets e XOR | Soma sobre subconjuntos | [CSES 1654 · SOS Bit Problem](https://cses.fi/problemset/task/1654) |  | Implemente SOS DP e confira em máscaras pequenas. |
| 583 | Otimizações de DP | Convex hull trick | [CSES 2084 · Monster Game I](https://cses.fi/problemset/task/2084) |  | Escreva a DP O(n²) e depois troque por retas mantidas em ordem. |
| 584 | Otimizações de DP | Li Chao tree | [CSES 2085 · Monster Game II](https://cses.fi/problemset/task/2085) |  | Sem monotonicidade, mantenha as retas numa Li Chao tree. |
| 585 | Otimizações de DP | Divide and conquer optimization | [CSES 2086 · Subarray Squares](https://cses.fi/problemset/task/2086) |  | Escreva a DP em camadas e use a monotonicidade do ótimo. |
| 586 | Otimizações de DP | Custo por intervalos + D&C | [CSES 2087 · Houses and Schools](https://cses.fi/problemset/task/2087) |  | Pré-calcule o custo de um intervalo com prefixos e otimize as camadas. |
| 587 | FFT, treap e conectividade offline | FFT/NTT | [CSES 2111 · Apples and Bananas](https://cses.fi/problemset/task/2111) |  | Multiplique dois polinômios de contagem. Confira com a versão O(n²). |
| 588 | FFT, treap e conectividade offline | Correlação com FFT | [CSES 2112 · One Bit Positions](https://cses.fi/problemset/task/2112) |  | Inverta uma das strings e multiplique. |
| 589 | FFT, treap e conectividade offline | Treap implícita | [CSES 2072 · Cut and Paste](https://cses.fi/problemset/task/2072) |  | Implemente split e merge por posição. |
| 590 | FFT, treap e conectividade offline | Treap com reversão | [CSES 2074 · Reversals and Sums](https://cses.fi/problemset/task/2074) |  | Acrescente a marca de inversão e a soma nos nós. |
| 591 | FFT, treap e conectividade offline | DSU com rollback | [CSES 2133 · Dynamic Connectivity](https://cses.fi/problemset/task/2133) |  | Resolva offline dividindo o tempo numa segment tree. |
| 592 | Contest e revisão | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Mire em A–D. Registre o tempo de cada um e compare com a Etapa 6. |
| 593 | Contest e revisão | Revisão: CHT de cabeça | [CSES 2084 · Monster Game I](https://cses.fi/problemset/task/2084) |  | Reescreva o convex hull trick e guarde no caderno de códigos. |

### Etapa 13 · Tópicos avançados da Maratona UFMG

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 594 | Lista UFMG · FFT | POLYMUL | [POLYMUL · SPOJ](https://www.spoj.com/problems/POLYMUL/) |  | Fixação de FFT (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 595 | Lista UFMG · FFT | Needle | [Needle · Codeforces](https://codeforces.com/gym/102920/problem/H) |  | Fixação de FFT (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 596 | Lista UFMG · FFT | Accelerator | [Accelerator · Codeforces](https://codeforces.com/gym/103119/problem/A) |  | Problema intermediário de FFT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 597 | Lista UFMG · FFT | Laboratório de Biotecnologia | [Laboratório de Biotecnologia · beecrowd](https://judge.beecrowd.com/pt/problems/view/2669) |  | Problema intermediário de FFT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 598 | Lista UFMG · FFT | Thief in a Shop | [Thief in a Shop · Codeforces](https://codeforces.com/contest/632/problem/E) |  | Problema intermediário de FFT (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 599 | Lista UFMG · Aliens Trick | Partition | [Partition · Codeforces](https://codeforces.com/contest/1527/problem/E) |  | Fixação de Aliens Trick (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 600 | Lista UFMG · Aliens Trick | New Year | [New Year · Codeforces](https://codeforces.com/contest/1279/problem/F) |  | Problema intermediário de Aliens Trick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 601 | Lista UFMG · Aliens Trick | Soma | [Soma · Neps Academy](https://neps.academy/br/exercise/484) |  | Problema intermediário de Aliens Trick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 602 | Lista UFMG · Aliens Trick | Blazing new Trails | [Blazing new Trails · Kattis](https://open.kattis.com/problems/blazingnewtrails) |  | Problema intermediário de Aliens Trick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 603 | Lista UFMG · Aliens Trick | Utilitarianism | [Utilitarianism · Codeforces](https://codeforces.com/gym/102059/problem/M) |  | Problema intermediário de Aliens Trick (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 604 | Lista UFMG · Algoritmos Randomizados | Subway Pursuit | [Subway Pursuit · Codeforces](https://codeforces.com/contest/1040/problem/D) |  | Fixação de Algoritmos Randomizados (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 605 | Lista UFMG · Algoritmos Randomizados | Leaving the Bar | [Leaving the Bar · Codeforces](https://codeforces.com/contest/995/problem/C) |  | Fixação de Algoritmos Randomizados (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 606 | Lista UFMG · Algoritmos Randomizados | Endgame | [Endgame · Codeforces](https://codeforces.com/gym/103049/problem/E) |  | Fixação de Algoritmos Randomizados (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 607 | Lista UFMG · Algoritmos Randomizados | Is it Rated? | [Is it Rated? · Codeforces](https://codeforces.com/contest/1510/problem/I) |  | Problema intermediário de Algoritmos Randomizados (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 608 | Lista UFMG · Algoritmos Randomizados | Love Hate | [Love Hate · Codeforces](https://codeforces.com/contest/1523/problem/D) |  | Problema intermediário de Algoritmos Randomizados (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 609 | Lista UFMG · Algoritmos Randomizados | Sign Posts | [Sign Posts · Codeforces](https://codeforces.com/contest/568/problem/D) |  | Problema intermediário de Algoritmos Randomizados (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 610 | Lista UFMG · Link-cut Tree | Dynamic LCA | [Dynamic LCA · SPOJ](https://www.spoj.com/problems/DYNALCA/) |  | Fixação de Link-cut Tree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 611 | Lista UFMG · Link-cut Tree | Dynamic Tree Connectivity | [Dynamic Tree Connectivity · SPOJ](https://www.spoj.com/problems/DYNACON1/) |  | Fixação de Link-cut Tree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 612 | Lista UFMG · Link-cut Tree | Connect and Disconnect | [Connect and Disconnect · Codeforces](https://codeforces.com/gym/100551/problem/A) |  | Fixação de Link-cut Tree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 613 | Lista UFMG · Link-cut Tree | Conveyor Belts | [Conveyor Belts · Codeforces](https://codeforces.com/contest/487/problem/D) |  | Fixação de Link-cut Tree (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 614 | Lista UFMG · Link-cut Tree | Dynamic Trees | [Dynamic Trees · HackerRank](https://www.hackerrank.com/contests/world-codesprint-13/challenges/dynamic-trees/problem) |  | Problema intermediário de Link-cut Tree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 615 | Lista UFMG · Link-cut Tree | Coloring Roads | [Coloring Roads · Codeforces](https://codeforces.com/gym/102059/problem/A) |  | Problema intermediário de Link-cut Tree (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 616 | Lista UFMG · DC-DP | Ciel and Gondolas | [Ciel and Gondolas · Codeforces](https://codeforces.com/contest/321/problem/E) |  | Fixação de DC-DP (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 617 | Lista UFMG · DC-DP | The Bakery | [The Bakery · Codeforces](https://codeforces.com/contest/834/problem/D) |  | Fixação de DC-DP (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 618 | Lista UFMG · DC-DP | CHEFAOR | [CHEFAOR · CodeChef](https://www.codechef.com/problems/CHEFAOR) |  | Fixação de DC-DP (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 619 | Lista UFMG · DC-DP | Guardians of Lunatics | [Guardians of Lunatics · HackerRank](https://www.hackerrank.com/contests/ioi-2014-practice-contest-2/challenges/guardians-lunatics-ioi14) |  | Problema intermediário de DC-DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 620 | Lista UFMG · DC-DP | Minimization Problem | [Minimization Problem · Codeforces](https://codeforces.com/contest/868/problem/F) |  | Problema intermediário de DC-DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 621 | Lista UFMG · DC-DP | Two Buildings | [Two Buildings · Codeforces](https://codeforces.com/gym/102920/problem/L) |  | Problema intermediário de DC-DP (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 622 | Lista UFMG · Busca Ternária | Desafio PoGro | [Desafio PoGro · beecrowd](https://judge.beecrowd.com/pt/problems/view/2517) |  | Fixação de Busca Ternária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 623 | Lista UFMG · Busca Ternária | KOPC12A | [KOPC12A · SPOJ](https://www.spoj.com/problems/KOPC12A/) |  | Fixação de Busca Ternária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 624 | Lista UFMG · Busca Ternária | Monument Tour | [Monument Tour · Codeforces](https://codeforces.com/gym/102465/problem/D) |  | Fixação de Busca Ternária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 625 | Lista UFMG · Busca Ternária | Calculadora Quebrada | [Calculadora Quebrada · Neps Academy](https://neps.academy/competition/845/exercise/1354) |  | Fixação de Busca Ternária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 626 | Lista UFMG · Busca Ternária | Fireworks | [Fireworks · Codeforces](https://codeforces.com/gym/102992/problem/F) |  | Fixação de Busca Ternária (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 627 | Lista UFMG · Busca Ternária | Gift Set | [Gift Set · Codeforces](https://codeforces.com/contest/1538/problem/G) |  | Problema intermediário de Busca Ternária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 628 | Lista UFMG · Busca Ternária | Ideal Pyramid | [Ideal Pyramid · Codeforces](https://codeforces.com/gym/102411/problem/I) |  | Problema intermediário de Busca Ternária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 629 | Lista UFMG · Busca Ternária | Space Rescuers | [Space Rescuers · Codeforces](https://codeforces.com/contest/106/problem/E) |  | Problema intermediário de Busca Ternária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 630 | Lista UFMG · Busca Ternária | Four Points | [Four Points · Codeforces](https://codeforces.com/contest/1455/problem/E) |  | Problema intermediário de Busca Ternária (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 631 | Lista UFMG · SQRT/MO | CPAIR2 | [CPAIR2 · SPOJ](https://www.spoj.com/problems/CPAIR2/) |  | Fixação de SQRT/MO (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 632 | Lista UFMG · SQRT/MO | Pedras | [Pedras · Neps Academy](https://old.neps.academy/problem/351) |  | Fixação de SQRT/MO (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 633 | Lista UFMG · SQRT/MO | DQUERY | [DQUERY · SPOJ](https://www.spoj.com/problems/DQUERY/) |  | Fixação de SQRT/MO (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 634 | Lista UFMG · SQRT/MO | XOR and Favorite Number | [XOR and Favorite Number · Codeforces](https://codeforces.com/contest/617/problem/E) |  | Fixação de SQRT/MO (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 635 | Lista UFMG · SQRT/MO | Sereja and Squares | [Sereja and Squares · Codeforces](https://codeforces.com/contest/425/problem/D) |  | Fixação de SQRT/MO (lista UFMG, nível 1). Resolva sem consultar e registre o tempo. |
| 636 | Lista UFMG · SQRT/MO | Powerful Array | [Powerful Array · Codeforces](https://codeforces.com/contest/86/problem/D) |  | Problema intermediário de SQRT/MO (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial. |
| 637 | Contest e revisão | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Faça com relógio. Registre qual técnica avançada apareceu, se alguma. |
| 638 | Contest e revisão | Revisão: técnica avançada | [CSES 2133 · Dynamic Connectivity](https://cses.fi/problemset/task/2133) |  | Escolha a técnica desta etapa que mais custou e reescreva do zero no caderno de códigos. |

### Etapa 14 · Ritmo de competidor

| Dia | Bloco | Conceito | Problema | Aula | Objetivo |
|---|---|---|---|---|---|
| 639 | Simulados e rating | Simulado SBC completo | [Simulado Maratona SBC · Codeforces Gym](https://codeforces.com/gyms) |  | Faça outra prova da SBC em 5 horas. Depois, upsolving de dois problemas. |
| 640 | Simulados e rating | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Faça com relógio. Upsolving até o primeiro problema não resolvido. |
| 641 | Simulados e rating | ABC virtual até E | [AtCoder Beginner Contest · virtual](https://atcoder.jp/contests/archive) |  | Faça com relógio e tente chegar a E. Upsolving de F se der. |
| 642 | Simulados e rating | Simulado da final brasileira | [Simulado Maratona SBC · Codeforces Gym](https://codeforces.com/gyms) |  | Escolha uma final brasileira no Gym. Anote o que faltou estudar. |
| 643 | Simulados e rating | Div. 2 virtual | [Codeforces Div. 2 · virtual](https://codeforces.com/contests) |  | Compare tempo e problemas resolvidos com os contests anteriores. |
| 644 | Simulados e rating | Fechar o ciclo | [CSES 2133 · Dynamic Connectivity](https://cses.fi/problemset/task/2133) |  | Revise o caderno de códigos e escolha os temas fracos do próximo ciclo pelos seus registros. |

## Depois da Etapa 14

A trilha acaba, o treino não. Mantenha:

- contests semanais (Codeforces e AtCoder) com upsolving;
- um simulado da Maratona SBC por mês no Codeforces Gym, em time se puder;
- revisão do caderno de códigos antes de cada competição;
- temas fracos escolhidos pelos seus registros no Forge, não pela vontade do dia.

Para ir além do que está aqui: [CP-Algorithms](https://cp-algorithms.com/) (referência de
algoritmos), [USACO Guide](https://usaco.guide/) (Platinum e Advanced), *Competitive
Programming 4* (Halim) e as seções restantes do [CSES](https://cses.fi/problemset/).

## Dados

As tentativas e as sessões ficam no SQLite e no backup JSON. As 60 primeiras sessões
mantêm os mesmos números e IDs de antes, então o progresso antigo continua valendo.
Reabrir uma sessão mantém o resultado registrado do problema.
