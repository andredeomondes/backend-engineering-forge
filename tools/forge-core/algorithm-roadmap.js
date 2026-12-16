// Trilha de programação competitiva em C++ (sessões 61 em diante).
// Ordem baseada nos programas da disciplina de Programação Competitiva do DCC/UFMG,
// da MC521 da Unicamp, do USACO Guide e das seções do CSES Problem Set.
// Números e nomes do CSES conferidos em cses.fi/problemset/list em 2026-12-15.
// Aulas: canal Maratona UFMG (youtube.com/@maratonaufmg2572), conferidas na mesma data.
// Os resumos são escritos para o Forge. Leia sempre o enunciado original.

import { ufmgLists, ufmgSheetUrl } from "./algorithm-ufmg-lists.js";

export const roadmapVerifiedOn = "2026-12-15";

const yt = (id) => `https://www.youtube.com/watch?v=${id}`;
const sheet = (gid) => `${ufmgSheetUrl}#gid=${gid}`;

/** Aulas do canal Maratona UFMG (playlists "Introdução" e "Tópicos Avançados"). */
export const ufmgLessons = {
  palestra: { title: "Palestra de divulgação da Maratona na UFMG", url: yt("7Gz_WBS9RWY") },
  complexidade: { title: "Aula 0 · Introdução e Complexidade", url: yt("cu3kKbkEZSw"), exercises: sheet("2120771877") },
  stl: { title: "Aula 1 · STL e C++", url: yt("beHruxE8D0M"), exercises: sheet("844613913") },
  guloso: { title: "Aula 2 · Guloso", url: yt("jZ4Pzf3P-NE"), exercises: sheet("1886525972") },
  buscaBinaria: { title: "Aula 3 · Busca Binária", url: yt("s9W9zJrcrzY"), exercises: sheet("1907459156") },
  twoPointers: { title: "Aula 4 · Two Pointers", url: yt("kpr4obcDTq4"), exercises: sheet("909331618") },
  dfs: { title: "Aula 5 · Introdução aos Grafos e DFS", url: yt("2AS8SbpmC7o"), exercises: sheet("559862111") },
  bfs: { title: "Aula 6 · BFS", url: yt("_CQ0kQmZhG4"), exercises: sheet("1129582527") },
  dijkstra: { title: "Aula 7 · Dijkstra", url: yt("Kue4UUxstoU"), exercises: sheet("1109411105") },
  dp1: { title: "Aula 8.1 · Programação Dinâmica", url: yt("IGBXQVZblxg"), exercises: sheet("1648974983") },
  dp2: { title: "Aula 8.2 · Programação Dinâmica (LCS e edição)", url: yt("KmOIGwEqFWQ"), exercises: sheet("1648974983") },
  dp3: { title: "Aula 8.3 · Programação Dinâmica", url: yt("8MkrYk0uNAg"), exercises: yt("8MkrYk0uNAg") },
  segtree: { title: "Aula 9 · SegTree", url: yt("OW_nQN-UQhA"), exercises: sheet("1911551710") },
  dsu: { title: "Aula 10 · DSU e Kruskal", url: yt("vhPwdX5vaio"), exercises: sheet("1537644642") },
  expo: { title: "Aula 11 · Exponenciação Rápida e Recorrência Linear", url: yt("J-ndCm9IJ-E"), exercises: sheet("563096908") },
  numeros: { title: "Aula 12 · Teoria dos Números", url: yt("EiEmhW8_Stw"), exercises: sheet("209547951") },
  topo: { title: "Aula 13 · Ordenação Topológica", url: yt("72tlVyx7V9M"), exercises: "https://usaco.guide/gold/toposort" },
  bitmask: { title: "Aula 14 · Operações Bitwise e DP Bitmask", url: yt("c9rZGG4Lspo"), exercises: sheet("921765276") },
  probabilidade: { title: "Aula 15 · Probabilidade e Valor Esperado", url: yt("pUTKI7-Yez4"), exercises: "https://youkn0wwho.academy/topic-list/probabilities_and_expected_values" },
  hashing: { title: "Aula 16 · String Hashing", url: yt("Yh4AFmKMSz4"), exercises: sheet("725334373") },
  lca: { title: "Aula 17 · Árvores: LCA, Euler Tour e Binary Lifting", url: yt("WnTq74ds4bg"), exercises: sheet("447025990") },
  trie: { title: "Aula 18 · Trie", url: yt("XglZ5BhNHbI"), exercises: sheet("659119354") },
  geometria: { title: "Aula 19 · Introdução à Geometria Computacional", url: yt("lbsNRKxA6ng"), exercises: sheet("698666867") },
  hld: { title: "Introdução a Heavy-Light Decomposition (HLD)", url: yt("L8mxYASOU2E"), exercises: sheet("1872097634") },
  kmp: { title: "Algoritmo de KMP", url: yt("RXISWaGmYW8"), exercises: sheet("1954014580") },
};

/** Problemas do CSES: [id, nome, seção, resumo autoral]. */
const csesTable = [
  // Introductory Problems
  [1068, "Weird Algorithm", "Introdutórios", "Simule a sequência de Collatz a partir de n e imprima cada valor até chegar a 1."],
  [1083, "Missing Number", "Introdutórios", "Dos números de 1 a n, falta exatamente um. Descubra qual."],
  [1069, "Repetitions", "Introdutórios", "Em uma sequência de DNA, ache o maior trecho com a mesma letra repetida."],
  [1094, "Increasing Array", "Introdutórios", "Some o mínimo de incrementos para deixar o array não decrescente."],
  [1070, "Permutations", "Introdutórios", "Monte uma permutação de 1 a n sem vizinhos que diferem em 1, ou diga que não existe."],
  [1071, "Number Spiral", "Introdutórios", "Descubra o número na linha y, coluna x de uma espiral infinita, sem montar a grade."],
  [1072, "Two Knights", "Introdutórios", "Para cada k até n, conte as formas de pôr dois cavalos num tabuleiro k×k sem ataque."],
  [1092, "Two Sets", "Introdutórios", "Divida 1..n em dois conjuntos de mesma soma e mostre a divisão, se existir."],
  [1617, "Bit Strings", "Introdutórios", "Conte as strings binárias de tamanho n, módulo 10^9+7."],
  [1618, "Trailing Zeros", "Introdutórios", "Conte os zeros no fim de n! sem calcular o fatorial."],
  [1754, "Coin Piles", "Introdutórios", "Decida se duas pilhas podem ser zeradas tirando 1 de uma e 2 da outra a cada passo."],
  [1755, "Palindrome Reorder", "Introdutórios", "Reorganize as letras de uma string para formar um palíndromo, se possível."],
  [2205, "Gray Code", "Introdutórios", "Liste todas as strings de n bits de forma que vizinhas difiram em um bit."],
  [2165, "Tower of Hanoi", "Introdutórios", "Imprima a sequência mínima de movimentos da Torre de Hanói com n discos."],
  [1622, "Creating Strings", "Introdutórios", "Gere, em ordem, todas as strings distintas formadas pelas letras dadas."],
  [1623, "Apple Division", "Introdutórios", "Divida maçãs em dois grupos com a menor diferença possível de peso."],
  [1624, "Chessboard and Queens", "Introdutórios", "Conte as formas de pôr 8 rainhas sem ataque, evitando casas reservadas."],
  [2431, "Digit Queries", "Introdutórios", "Na string 123456789101112…, descubra o dígito em cada posição pedida."],
  [1625, "Grid Path Description", "Introdutórios", "Conte os caminhos numa grade 7×7 que seguem uma descrição com curingas."],
  // Sorting and Searching
  [1621, "Distinct Numbers", "Ordenação e busca", "Conte quantos valores distintos há no array."],
  [1084, "Apartments", "Ordenação e busca", "Associe candidatos a apartamentos dentro de uma tolerância de tamanho, maximizando pares."],
  [1090, "Ferris Wheel", "Ordenação e busca", "Use o mínimo de gôndolas com até duas crianças e peso limitado."],
  [1091, "Concert Tickets", "Ordenação e busca", "Para cada cliente, venda o ingresso mais caro que não passe do valor que ele aceita pagar."],
  [1619, "Restaurant Customers", "Ordenação e busca", "Com chegadas e saídas, ache o máximo de clientes presentes ao mesmo tempo."],
  [1629, "Movie Festival", "Ordenação e busca", "Escolha o máximo de filmes sem sobreposição de horários."],
  [1640, "Sum of Two Values", "Ordenação e busca", "Ache duas posições cujos valores somam x."],
  [1643, "Maximum Subarray Sum", "Ordenação e busca", "Ache a maior soma de um subarray não vazio."],
  [1074, "Stick Lengths", "Ordenação e busca", "Iguale todos os palitos com o menor custo total de ajuste."],
  [2183, "Missing Coin Sum", "Ordenação e busca", "Ache a menor soma que não pode ser formada com as moedas dadas."],
  [2216, "Collecting Numbers", "Ordenação e busca", "Conte quantas passadas pelo array são necessárias para coletar 1, 2, …, n em ordem."],
  [1141, "Playlist", "Ordenação e busca", "Ache a maior sequência contígua de músicas sem repetição."],
  [1073, "Towers", "Ordenação e busca", "Empilhe cubos em ordem de chegada usando o mínimo de torres."],
  [1163, "Traffic Lights", "Ordenação e busca", "Após cada semáforo instalado, informe o maior trecho de rua sem semáforo."],
  [1620, "Factory Machines", "Ordenação e busca", "Ache o menor tempo para as máquinas produzirem t itens."],
  [1085, "Array Division", "Ordenação e busca", "Divida o array em k partes contíguas minimizando a maior soma."],
  [1630, "Tasks and Deadlines", "Ordenação e busca", "Escolha a ordem das tarefas que maximiza a recompensa total pelos prazos."],
  [1631, "Reading Books", "Ordenação e busca", "Duas pessoas leem todos os livros. Ache o menor tempo total."],
  [1164, "Room Allocation", "Ordenação e busca", "Atribua quartos a hóspedes usando o mínimo de quartos e mostre a atribuição."],
  [2162, "Josephus Problem I", "Ordenação e busca", "Simule a roda em que cada segunda criança sai e imprima a ordem de saída."],
  [1641, "Sum of Three Values", "Ordenação e busca", "Ache três posições cujos valores somam x."],
  [1645, "Nearest Smaller Values", "Ordenação e busca", "Para cada posição, ache a posição mais próxima à esquerda com valor menor."],
  [1660, "Subarray Sums I", "Ordenação e busca", "Conte os subarrays de soma x num array de positivos."],
  [1661, "Subarray Sums II", "Ordenação e busca", "Conte os subarrays de soma x quando há valores negativos."],
  [1662, "Subarray Divisibility", "Ordenação e busca", "Conte os subarrays cuja soma é divisível por n."],
  [2428, "Distinct Values Subarrays II", "Ordenação e busca", "Conte os subarrays com no máximo k valores distintos."],
  // Sliding Window
  [3220, "Sliding Window Sum", "Janela deslizante", "Calcule a soma de cada janela de tamanho k e combine os resultados como pede o enunciado."],
  [3221, "Sliding Window Minimum", "Janela deslizante", "Calcule o mínimo de cada janela de tamanho k e combine os resultados como pede o enunciado."],
  [1076, "Sliding Window Median", "Janela deslizante", "Imprima a mediana de cada janela de tamanho k."],
  // Graph Algorithms
  [1192, "Counting Rooms", "Grafos", "Conte as salas de um mapa em grade."],
  [1193, "Labyrinth", "Grafos", "Ache o menor caminho de A até B num labirinto e imprima as direções."],
  [1666, "Building Roads", "Grafos", "Adicione o mínimo de estradas para conectar todas as cidades."],
  [1667, "Message Route", "Grafos", "Ache a rota com menos computadores entre o primeiro e o último."],
  [1668, "Building Teams", "Grafos", "Divida alunos em dois times sem amigos no mesmo time, se possível."],
  [1669, "Round Trip", "Grafos", "Ache um ciclo num grafo não dirigido e imprima-o."],
  [1194, "Monsters", "Grafos", "Fuja do labirinto antes que os monstros alcancem você."],
  [1671, "Shortest Routes I", "Grafos", "Calcule a menor distância da cidade 1 até todas as outras."],
  [1672, "Shortest Routes II", "Grafos", "Responda menores distâncias entre muitos pares de cidades."],
  [1673, "High Score", "Grafos", "Ache a maior pontuação de 1 a n, ou detecte que ela pode crescer sem limite."],
  [1195, "Flight Discount", "Grafos", "Ache o menor custo de 1 a n podendo usar um cupom de metade do preço num voo."],
  [1197, "Cycle Finding", "Grafos", "Detecte um ciclo de peso negativo e imprima-o."],
  [1202, "Investigation", "Grafos", "Para as rotas mínimas, calcule custo, quantidade, menor e maior número de voos."],
  [1679, "Course Schedule", "Grafos", "Ache uma ordem dos cursos que respeite os pré-requisitos."],
  [1680, "Longest Flight Route", "Grafos", "Ache a rota com mais cidades de 1 a n num grafo acíclico."],
  [1681, "Game Routes", "Grafos", "Conte as rotas de 1 a n num grafo acíclico."],
  [1678, "Round Trip II", "Grafos", "Ache um ciclo num grafo dirigido e imprima-o."],
  [1675, "Road Reparation", "Grafos", "Ache o custo mínimo para manter todas as cidades conectadas."],
  [1676, "Road Construction", "Grafos", "Após cada nova estrada, informe o número de componentes e o maior tamanho."],
  [1690, "Hamiltonian Flights", "Grafos", "Conte as rotas de 1 a n que visitam cada cidade exatamente uma vez."],
  [1682, "Flight Routes Check", "Grafos", "Verifique se dá para ir de qualquer cidade a qualquer outra."],
  [1683, "Planets and Kingdoms", "Grafos", "Agrupe os planetas em reinos de alcance mútuo."],
  [1684, "Giant Pizza", "Grafos", "Escolha coberturas que satisfaçam ao menos um desejo de cada pessoa."],
  [1686, "Coin Collector", "Grafos", "Colete o máximo de moedas num grafo dirigido com ciclos."],
  [1691, "Mail Delivery", "Grafos", "Ache uma rota que use cada rua exatamente uma vez e volte ao início."],
  [1692, "De Bruijn Sequence", "Grafos", "Ache a menor string binária que contém todas as strings de n bits."],
  [1693, "Teleporters Path", "Grafos", "Vá de 1 a n usando cada teleporte exatamente uma vez."],
  [1750, "Planets Queries I", "Grafos", "Responda onde você estará após k teleportes a partir de um planeta."],
  [1160, "Planets Queries II", "Grafos", "Responda quantos teleportes levam de um planeta a outro."],
  [1751, "Planets Cycles", "Grafos", "Para cada planeta, conte quantos planetas distintos você visita antes de repetir."],
  [1694, "Download Speed", "Grafos", "Calcule a velocidade máxima de download do servidor ao seu computador."],
  [1695, "Police Chase", "Grafos", "Bloqueie o mínimo de ruas para separar o banco do porto."],
  [1696, "School Dance", "Grafos", "Forme o máximo de pares para a dança entre meninos e meninas."],
  [1711, "Distinct Routes", "Grafos", "Ache o máximo de rotas de 1 a n que não compartilham ruas."],
  // Dynamic Programming
  [1633, "Dice Combinations", "Programação dinâmica", "Conte as formas de obter soma n lançando um dado várias vezes."],
  [1634, "Minimizing Coins", "Programação dinâmica", "Ache o menor número de moedas que forma o valor x."],
  [1635, "Coin Combinations I", "Programação dinâmica", "Conte as sequências ordenadas de moedas que somam x."],
  [1636, "Coin Combinations II", "Programação dinâmica", "Conte os conjuntos de moedas, sem ordem, que somam x."],
  [1637, "Removing Digits", "Programação dinâmica", "Zere um número subtraindo um de seus dígitos a cada passo, no menor número de passos."],
  [1638, "Grid Paths I", "Programação dinâmica", "Conte caminhos na grade, só para baixo e para a direita, evitando armadilhas."],
  [1158, "Book Shop", "Programação dinâmica", "Maximize as páginas compradas sem passar do orçamento."],
  [1746, "Array Description", "Programação dinâmica", "Conte os arrays que completam os valores faltantes com vizinhos diferindo no máximo 1."],
  [2413, "Counting Towers", "Programação dinâmica", "Conte as formas de montar uma torre de largura 2 e altura n com blocos."],
  [1639, "Edit Distance", "Programação dinâmica", "Calcule a distância de edição entre duas strings."],
  [3403, "Longest Common Subsequence", "Programação dinâmica", "Ache a maior subsequência comum de dois arrays e imprima-a."],
  [1744, "Rectangle Cutting", "Programação dinâmica", "Corte um retângulo em quadrados com o mínimo de cortes."],
  [1745, "Money Sums", "Programação dinâmica", "Liste todas as somas que as moedas conseguem formar."],
  [1097, "Removal Game", "Programação dinâmica", "Dois jogadores tiram das pontas do array. Ache a pontuação máxima do primeiro."],
  [1093, "Two Sets II", "Programação dinâmica", "Conte as formas de dividir 1..n em dois conjuntos de mesma soma."],
  [1145, "Increasing Subsequence", "Programação dinâmica", "Ache o tamanho da maior subsequência estritamente crescente."],
  [1140, "Projects", "Programação dinâmica", "Escolha projetos sem sobreposição para maximizar o ganho."],
  [1653, "Elevator Rides", "Programação dinâmica", "Leve todas as pessoas no menor número de viagens de elevador."],
  [2181, "Counting Tilings", "Programação dinâmica", "Conte as formas de preencher uma grade n×m com dominós."],
  [2220, "Counting Numbers", "Programação dinâmica", "Conte os inteiros num intervalo sem dois dígitos vizinhos iguais."],
  // Mathematics
  [1095, "Exponentiation", "Matemática", "Calcule a^b módulo 10^9+7 para muitas consultas."],
  [1712, "Exponentiation II", "Matemática", "Calcule a^(b^c) módulo 10^9+7."],
  [1713, "Counting Divisors", "Matemática", "Conte os divisores de cada número dado."],
  [1081, "Common Divisors", "Matemática", "Ache o maior mdc entre dois elementos do array."],
  [1082, "Sum of Divisors", "Matemática", "Some σ(i) para i de 1 a n, módulo 10^9+7."],
  [2182, "Divisor Analysis", "Matemática", "Dada a fatoração, calcule quantidade, soma e produto dos divisores."],
  [2185, "Prime Multiples", "Matemática", "Conte os números até n divisíveis por ao menos um dos primos dados."],
  [1079, "Binomial Coefficients", "Matemática", "Responda muitos coeficientes binomiais módulo 10^9+7."],
  [1715, "Creating Strings II", "Matemática", "Conte as strings distintas que podem ser formadas com as letras dadas."],
  [1716, "Distributing Apples", "Matemática", "Conte as formas de distribuir m maçãs entre n crianças."],
  [1717, "Christmas Party", "Matemática", "Conte as trocas de presentes em que ninguém recebe o próprio."],
  [1722, "Fibonacci Numbers", "Matemática", "Calcule o n-ésimo Fibonacci, com n enorme, módulo 10^9+7."],
  [1096, "Throwing Dice", "Matemática", "Conte as formas de obter soma n com dados, com n enorme."],
  [1723, "Graph Paths I", "Matemática", "Conte os caminhos de exatamente k arestas de 1 a n."],
  [1725, "Dice Probability", "Matemática", "Calcule a probabilidade de a soma de n dados ficar entre a e b."],
  [1727, "Candy Lottery", "Matemática", "Calcule o valor esperado do maior número sorteado."],
  [1730, "Nim Game I", "Matemática", "Decida quem vence uma partida de Nim."],
  [1098, "Nim Game II", "Matemática", "Decida quem vence Nim quando só se tira 1, 2 ou 3 de cada vez."],
  [1099, "Stair Game", "Matemática", "Decida quem vence o jogo de mover bolas escada abaixo."],
  [2207, "Grundy's Game", "Matemática", "Analise o jogo de dividir pilhas em duas partes desiguais e responda o que o original pede para cada n."],
  // Range Queries
  [1646, "Static Range Sum Queries", "Consultas em intervalos", "Responda somas de intervalos num array fixo."],
  [1647, "Static Range Minimum Queries", "Consultas em intervalos", "Responda mínimos de intervalos num array fixo."],
  [1648, "Dynamic Range Sum Queries", "Consultas em intervalos", "Responda somas de intervalos com atualizações de posição."],
  [1649, "Dynamic Range Minimum Queries", "Consultas em intervalos", "Responda mínimos de intervalos com atualizações de posição."],
  [1650, "Range Xor Queries", "Consultas em intervalos", "Responda o xor de intervalos num array fixo."],
  [1651, "Range Update Queries", "Consultas em intervalos", "Some valores em intervalos e consulte posições."],
  [1652, "Forest Queries", "Consultas em intervalos", "Conte árvores em retângulos de uma grade."],
  [1143, "Hotel Queries", "Consultas em intervalos", "Para cada grupo, ache o primeiro hotel com quartos suficientes."],
  [1749, "List Removals", "Consultas em intervalos", "Remova elementos por posição e informe qual foi removido."],
  [1144, "Salary Queries", "Consultas em intervalos", "Altere salários e conte quantos estão numa faixa."],
  [2166, "Prefix Sum Queries", "Consultas em intervalos", "Com atualizações, ache a maior soma de prefixo de um intervalo."],
  [1190, "Subarray Sum Queries", "Consultas em intervalos", "Com atualizações, ache a maior soma de subarray do array inteiro."],
  [1734, "Distinct Values Queries", "Consultas em intervalos", "Conte valores distintos em intervalos."],
  [1735, "Range Updates and Sums", "Consultas em intervalos", "Some ou atribua valores em intervalos e consulte somas."],
  [1736, "Polynomial Queries", "Consultas em intervalos", "Some uma progressão aritmética num intervalo e consulte somas."],
  [1737, "Range Queries and Copies", "Consultas em intervalos", "Mantenha cópias do array e responda consultas em qualquer versão."],
  // Tree Algorithms
  [1674, "Subordinates", "Árvores", "Conte os subordinados de cada funcionário."],
  [1130, "Tree Matching", "Árvores", "Ache o maior emparelhamento de arestas numa árvore."],
  [1131, "Tree Diameter", "Árvores", "Calcule o diâmetro da árvore."],
  [1132, "Tree Distances I", "Árvores", "Para cada vértice, ache a distância ao vértice mais longe."],
  [1133, "Tree Distances II", "Árvores", "Para cada vértice, some as distâncias a todos os outros."],
  [1687, "Company Queries I", "Árvores", "Ache o k-ésimo chefe de um funcionário."],
  [1688, "Company Queries II", "Árvores", "Ache o menor chefe comum de dois funcionários."],
  [1135, "Distance Queries", "Árvores", "Responda distâncias entre pares de vértices."],
  [1136, "Counting Paths", "Árvores", "Conte por quantos caminhos cada vértice é atravessado."],
  [1137, "Subtree Queries", "Árvores", "Altere valores de vértices e some subárvores."],
  [1138, "Path Queries", "Árvores", "Altere valores de vértices e some o caminho da raiz até um vértice."],
  [2134, "Path Queries II", "Árvores", "Altere valores e ache o máximo no caminho entre dois vértices."],
  [1139, "Distinct Colors", "Árvores", "Conte as cores distintas em cada subárvore."],
  [2079, "Finding a Centroid", "Árvores", "Ache um centroide da árvore."],
  [2080, "Fixed-Length Paths I", "Árvores", "Conte os caminhos com exatamente k arestas."],
  // String Algorithms
  [1753, "String Matching", "Strings", "Conte as ocorrências de um padrão num texto."],
  [1732, "Finding Borders", "Strings", "Liste os tamanhos das bordas da string (prefixos que também são sufixos)."],
  [1733, "Finding Periods", "Strings", "Liste os tamanhos dos períodos da string."],
  [1731, "Word Combinations", "Strings", "Conte as formas de montar a string com palavras de um dicionário."],
  [1110, "Minimal Rotation", "Strings", "Ache a rotação lexicograficamente menor da string."],
  [1111, "Longest Palindrome", "Strings", "Ache o maior substring palíndromo."],
  [2102, "Finding Patterns", "Strings", "Para cada padrão, diga se aparece no texto."],
  [2105, "Distinct Substrings", "Strings", "Conte os substrings distintos."],
  [2106, "Repeating Substring", "Strings", "Ache o maior substring que aparece ao menos duas vezes."],
  // Geometry
  [2189, "Point Location Test", "Geometria", "Diga se um ponto está à esquerda, à direita ou sobre a reta."],
  [2190, "Line Segment Intersection", "Geometria", "Diga se dois segmentos se intersectam."],
  [2191, "Polygon Area", "Geometria", "Calcule a área de um polígono."],
  [2192, "Point in Polygon", "Geometria", "Diga se cada ponto está dentro, fora ou na borda de um polígono."],
  [2193, "Polygon Lattice Points", "Geometria", "Conte os pontos inteiros dentro e na borda do polígono."],
  [2194, "Minimum Euclidean Distance", "Geometria", "Ache a menor distância entre dois pontos do conjunto."],
  [2195, "Convex Hull", "Geometria", "Ache o fecho convexo dos pontos."],
  [1741, "Area of Rectangles", "Geometria", "Calcule a área da união de retângulos."],
  // Advanced and others
  [1628, "Meet in the Middle", "Técnicas avançadas", "Conte os subconjuntos de soma x com n até 40."],
  [2136, "Hamming Distance", "Técnicas avançadas", "Ache a menor distância de Hamming entre duas strings binárias da lista."],
  [1655, "Maximum Xor Subarray", "Técnicas avançadas", "Ache o maior xor de um subarray."],
  [3191, "Maximum Xor Subset", "Técnicas avançadas", "Ache o maior xor de um subconjunto."],
  [2076, "Necessary Roads", "Técnicas avançadas", "Liste as estradas cuja remoção desconecta o grafo."],
  [2077, "Necessary Cities", "Técnicas avançadas", "Liste as cidades cuja remoção desconecta o grafo."],
  [2084, "Monster Game I", "Técnicas avançadas", "Minimize o tempo para vencer os monstros escolhendo bem as habilidades."],
  [2085, "Monster Game II", "Técnicas avançadas", "Variação de Monster Game I sem ordem nas habilidades."],
  [2086, "Subarray Squares", "Técnicas avançadas", "Divida o array em k partes minimizando a soma dos quadrados das somas."],
  [2087, "Houses and Schools", "Técnicas avançadas", "Escolha k escolas para minimizar a distância total percorrida pelas crianças."],
  [2111, "Apples and Bananas", "Técnicas avançadas", "Para cada soma possível, conte os pares maçã-banana com esse peso."],
  [2112, "One Bit Positions", "Técnicas avançadas", "Para cada distância k, conte os pares de posições com bit 1."],
  [2072, "Cut and Paste", "Técnicas avançadas", "Recorte e cole trechos de uma string muitas vezes."],
  [2074, "Reversals and Sums", "Técnicas avançadas", "Inverta trechos de um array e responda somas de intervalos."],
  [1654, "SOS Bit Problem", "Técnicas avançadas", "Para cada valor, conte submáscaras, supermáscaras e interseções no array."],
  [2133, "Dynamic Connectivity", "Técnicas avançadas", "Com arestas sendo adicionadas e removidas, informe os componentes após cada passo."],
];

export const csesPractices = csesTable.map(([id, name, section, statement]) => ({
  id: `cses-${id}`,
  title: `CSES ${id} · ${name}`,
  topic: section,
  source: "CSES",
  url: `https://cses.fi/problemset/task/${id}`,
  difficulty: `CSES · ${section}`,
  statement,
  contract:
    "Programa completo em C++: leia da entrada padrão e escreva só a resposta na saída padrão. Confira limites de tempo e memória no original.",
  verifiedOn: roadmapVerifiedOn,
  access:
    "Enunciado público no CSES. Para enviar e ver o veredito, entre com sua conta CSES.",
}));

/** Treinos com relógio: contests virtuais, simulados e upsolving. */
export const contestPractices = [
  {
    id: "atcoder-abc",
    title: "AtCoder Beginner Contest · virtual",
    topic: "Contest com relógio",
    source: "AtCoder",
    url: "https://atcoder.jp/contests/archive",
    difficulty: "ABC · problemas A a D",
    statement:
      "Escolha um ABC que você ainda não fez e rode em modo virtual, com 100 minutos no relógio. Mire em A, B e C. Depois do tempo, faça o upsolving de D com o editorial.",
    contract: "Registre quantos resolveu no tempo, as penalidades e o primeiro problema que travou.",
    verifiedOn: roadmapVerifiedOn,
    access: "Arquivo público de contests. Para enviar, entre com sua conta AtCoder.",
  },
  {
    id: "cf-virtual-div4",
    title: "Codeforces Div. 4 · virtual",
    topic: "Contest com relógio",
    source: "Codeforces",
    url: "https://codeforces.com/contests",
    difficulty: "Div. 4",
    statement:
      "Faça um Div. 4 antigo em modo virtual (aba Contests, Virtual participation), com o tempo completo. Depois, faça o upsolving de pelo menos um problema que ficou aberto.",
    contract: "Registre resolvidos no tempo, tentativas erradas e o tema do problema que travou.",
    verifiedOn: roadmapVerifiedOn,
    access: "Contests públicos. A participação virtual exige login no Codeforces.",
  },
  {
    id: "cf-virtual-div3",
    title: "Codeforces Div. 3 · virtual",
    topic: "Contest com relógio",
    source: "Codeforces",
    url: "https://codeforces.com/contests",
    difficulty: "Div. 3",
    statement:
      "Faça um Div. 3 antigo em modo virtual com o tempo completo. Depois, faça o upsolving até o primeiro problema que você não resolveu.",
    contract: "Registre resolvidos no tempo, tentativas erradas e o tema do problema que travou.",
    verifiedOn: roadmapVerifiedOn,
    access: "Contests públicos. A participação virtual exige login no Codeforces.",
  },
  {
    id: "cf-virtual-div2",
    title: "Codeforces Div. 2 · virtual",
    topic: "Contest com relógio",
    source: "Codeforces",
    url: "https://codeforces.com/contests",
    difficulty: "Div. 2",
    statement:
      "Faça um Div. 2 antigo em modo virtual com o tempo completo. Mire em resolver A, B e C rápido e use o resto para D. Faça o upsolving de D e, se der, de E.",
    contract: "Registre o tempo de cada problema resolvido e o tema de D.",
    verifiedOn: roadmapVerifiedOn,
    access: "Contests públicos. A participação virtual exige login no Codeforces.",
  },
  {
    id: "cf-gym-sbc",
    title: "Simulado Maratona SBC · Codeforces Gym",
    topic: "Simulado de maratona",
    source: "Codeforces",
    url: "https://codeforces.com/gyms",
    difficulty: "Prova completa · 5 horas",
    statement:
      "No Gym, procure uma prova da Maratona SBC (primeira fase ou final brasileira) e faça em 5 horas, como na competição. Se tiver time, use um computador só, como na prova.",
    contract:
      "Registre resolvidos, a ordem em que atacou os problemas e quanto tempo ficou parado em cada um.",
    verifiedOn: roadmapVerifiedOn,
    access: "Gyms públicos. A participação exige login no Codeforces.",
  },
];

// Sessões: [prática, conceito, objetivo, aula?]
const L = ufmgLessons;
const stages = [
  {
    stage: "Etapa 2 · C++ de competição e busca completa",
    blocks: [
      ["C++ de competição: tipos, STL e entrada rápida", [
        ["cses-1068", "long long e overflow", "Rode com int e com long long para n grande. Use ios::sync_with_stdio(false) e cin.tie(nullptr) desde já.", L.stl],
        ["cses-1083", "Soma esperada ou XOR", "Resolva com a fórmula da soma e depois com XOR. Explique por que as duas funcionam.", L.complexidade],
        ["cses-1069", "Varredura com contador", "Resolva em uma passada só. Teste uma string de uma letra e uma sem repetições."],
        ["cses-1094", "Guloso simples e soma em 64 bits", "Mostre por que aumentar só o necessário é ótimo. Confira se a resposta cabe em int."],
        ["cses-1070", "Construção e caso impossível", "Ache à mão os casos impossíveis de n pequeno antes de escrever a construção."],
        ["cses-1071", "Fórmula por camadas", "Desenhe a espiral até 5×5 e descubra o padrão por camada antes de codificar."],
        ["cses-1072", "Contagem pelo complemento", "Conte todos os pares e subtraia os pares que se atacam. Confira com força bruta até k=4."],
        ["cses-1092", "Construção gulosa por soma", "Tire do maior para o menor até completar metade. Prove que sempre fecha quando a soma é par."],
        ["cses-1617", "Potência com módulo", "Multiplique por 2 com módulo a cada passo. Explique por que o módulo pode ser aplicado no meio da conta."],
        ["cses-1618", "Contar fatores 5", "Some n/5 + n/25 + … e explique por que os fatores 2 sempre sobram."],
        ["cses-1754", "Condição matemática", "Escreva as equações dos movimentos e derive a condição. Teste (0,0), (1,2) e (2,2)."],
        ["cses-1755", "Frequências de letras", "Conte as letras e monte o palíndromo pelas metades. Ache a condição de impossível."],
      ]],
      ["Recursão e busca completa", [
        ["cses-2205", "Geração recursiva", "Gere o código de n bits a partir do código de n−1 bits espelhado."],
        ["cses-2165", "Recursão clássica", "Escreva a recorrência do número de movimentos e confira com a saída para n=3."],
        ["cses-1622", "Permutações com repetição", "Ordene e use next_permutation. Compare com a versão recursiva com set."],
        ["cses-1623", "Subconjuntos por bitmask", "Percorra as 2^n máscaras. Calcule quantas operações isso dá para n=20."],
        ["cses-1624", "Backtracking", "Coloque uma rainha por linha e corte cedo quando houver ataque."],
        ["cses-2431", "Contagem por blocos de dígitos", "Pule blocos de números com 1, 2, 3… dígitos até achar o bloco certo. Cuidado com overflow."],
        ["cses-1625", "Backtracking com poda", "Comece sem poda, meça o tempo e acrescente uma poda por vez. Registre o ganho de cada uma."],
      ]],
      ["Contest e revisão", [
        ["atcoder-abc", "Primeiro ABC virtual", "Faça o contest com relógio. Não pesquise durante o tempo. Depois, upsolving de um problema."],
        ["cses-1625", "Revisão: busca completa", "Refaça a poda que mais ajudou sem olhar o código anterior. Explique a complexidade."],
      ]],
    ],
  },
  {
    stage: "Etapa 3 · Ordenação, busca binária, dois ponteiros e guloso",
    blocks: [
      ["Ordenação, set e map", [
        ["cses-1621", "Ordenar e contar distintos", "Resolva com sort+unique e com set. Compare o tempo das duas versões.", L.stl],
        ["cses-1084", "Dois ponteiros após ordenar", "Ordene os dois arrays e avance o ponteiro que não serve mais.", L.twoPointers],
        ["cses-1090", "Pares com dois ponteiros", "Junte a mais leve com a mais pesada quando couber. Prove a troca."],
        ["cses-1091", "multiset e upper_bound", "Use multiset e remova o elemento vendido. Explique por que lower_bound não basta."],
        ["cses-1619", "Varredura de eventos", "Transforme chegadas e saídas em eventos ordenados e acompanhe o contador."],
        ["cses-1629", "Guloso por menor término", "Ordene pelo fim e escolha o filme que acaba primeiro. Prove com o argumento de troca.", L.guloso],
        ["cses-1640", "Soma de dois com map ou ponteiros", "Resolva das duas formas e mantenha os índices originais."],
        ["cses-1643", "Kadane", "Mantenha a melhor soma que termina na posição atual. Teste um array todo negativo."],
        ["cses-1074", "Mediana minimiza a distância", "Mostre por que a mediana é a melhor escolha. Use long long no custo."],
        ["cses-2183", "Guloso por prefixo de somas", "Ordene e mantenha a maior soma alcançável contínua. Explique o invariante."],
        ["cses-2216", "Posições e inversões de ordem", "Guarde a posição de cada valor e conte quando a de i+1 vem antes da de i."],
        ["cses-1141", "Janela com map de últimas posições", "Avance o início da janela quando repetir. Cada ponteiro anda no máximo n vezes."],
        ["cses-1073", "multiset e guloso", "Ponha cada cubo na torre de menor topo que ainda seja maior que ele."],
        ["cses-1163", "set de cortes e multiset de tamanhos", "Mantenha os cortes num set e os tamanhos num multiset. Atualize os dois a cada semáforo."],
      ]],
      ["Busca binária na resposta e guloso", [
        ["cses-1620", "Busca binária na resposta", "Escreva a função 'dá para fazer em T?' e prove que ela é monótona. Cuidado com overflow no limite superior.", L.buscaBinaria],
        ["cses-1085", "Minimizar o máximo", "Busca binária na maior soma permitida, com teste guloso. Confira o caso k=1 e k=n."],
        ["cses-1630", "Ordenar por duração", "Mostre com troca de vizinhos que a menor duração deve vir primeiro."],
        ["cses-1631", "Guloso com prova curta", "Ache a fórmula com max e soma. Teste um livro muito maior que os outros."],
        ["cses-1164", "priority_queue de quartos livres", "Ordene por chegada e reaproveite o quarto que liberou mais cedo."],
        ["cses-2162", "Simulação com fila", "Simule com queue. Depois, pense em como seria com n muito maior."],
      ]],
      ["Prefixos, janelas e pilha monotônica", [
        ["cses-1641", "Fixar um e dois ponteiros", "Fixe o primeiro valor e resolva soma de dois com ponteiros. Calcule a complexidade."],
        ["cses-1645", "Pilha monotônica", "Mantenha uma pilha crescente. Explique por que cada elemento entra e sai uma vez."],
        ["cses-1660", "Dois ponteiros com positivos", "Use a janela que cresce e encolhe. Explique por que exigir positivos importa."],
        ["cses-1661", "Prefixo + map de contagens", "Conte prefixos iguais a soma−x com map. Compare com a versão anterior."],
        ["cses-1662", "Prefixos com resto", "Agrupe prefixos pelo resto módulo n. Corrija restos negativos."],
        ["cses-3220", "Janela de soma", "Atualize a soma ao entrar e sair um elemento. Leia como a entrada é gerada."],
        ["cses-3221", "Deque monotônico", "Mantenha um deque de candidatos a mínimo. Cada índice entra e sai uma vez."],
        ["cses-1076", "Mediana com dois multisets", "Mantenha a metade de baixo e a de cima equilibradas ao entrar e sair da janela."],
        ["cses-2428", "Janela com no máximo k distintos", "Para cada fim, ache o menor início válido. Some os tamanhos de janela."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div4", "Div. 4 virtual", "Faça com relógio e registre o primeiro problema em que travou e por quê."],
        ["cses-1085", "Revisão: busca binária na resposta", "Refaça sem consultar. Escreva o invariante de lo e hi antes do código."],
      ]],
    ],
  },
  {
    stage: "Etapa 4 · Grafos I",
    blocks: [
      ["DFS, BFS e componentes", [
        ["cses-1192", "DFS em grade", "Conte componentes com DFS. Se a recursão estourar, troque por pilha explícita.", L.dfs],
        ["cses-1193", "BFS com reconstrução de caminho", "Guarde o pai de cada célula e reconstrua as direções de trás para frente.", L.bfs],
        ["cses-1666", "Componentes conexos", "Lista de adjacência + DFS. Ligue um representante de cada componente ao próximo."],
        ["cses-1667", "Menor caminho sem pesos", "BFS a partir de 1, guarde pais e imprima o caminho ou IMPOSSIBLE."],
        ["cses-1668", "Bipartição por cores", "Pinte com BFS ou DFS alternando cores. Lembre de começar em cada componente."],
        ["cses-1669", "Ciclo em grafo não dirigido", "Ache uma aresta de volta na DFS e reconstrua o ciclo pelos pais."],
        ["cses-1194", "BFS de várias origens", "Rode a BFS dos monstros primeiro e depois a sua, comparando os tempos."],
      ]],
      ["Caminhos mínimos", [
        ["cses-1671", "Dijkstra", "Implemente com priority_queue e ignore entradas desatualizadas. Distâncias em long long.", L.dijkstra],
        ["cses-1672", "Floyd–Warshall", "Use n³ e cuide do infinito. Explique a ordem dos três laços."],
        ["cses-1673", "Bellman–Ford e ciclo positivo", "Detecte ciclos que alcançam n e que são alcançados de 1."],
        ["cses-1195", "Dijkstra com estado", "Duplique os vértices em 'com cupom' e 'sem cupom'."],
        ["cses-1197", "Ciclo negativo", "Use Bellman–Ford, ache um vértice relaxado na n-ésima rodada e ande n pais para entrar no ciclo."],
        ["cses-1202", "Dijkstra com contagens", "Junto da distância, mantenha quantidade, mínimo e máximo de voos."],
      ]],
      ["DAGs, DSU e árvore geradora mínima", [
        ["cses-1679", "Ordenação topológica", "Implemente Kahn. Mostre como detectar ciclo pelo número de vértices processados.", L.topo],
        ["cses-1680", "Maior caminho em DAG", "DP na ordem topológica, guardando o pai para reconstruir."],
        ["cses-1681", "Contar caminhos em DAG", "DP com soma módulo 10^9+7 na ordem topológica."],
        ["cses-1678", "Ciclo em grafo dirigido", "DFS com três cores. Reconstrua o ciclo a partir da aresta de volta."],
        ["cses-1675", "Kruskal", "Ordene as arestas e use DSU com compressão de caminho.", L.dsu],
        ["cses-1676", "DSU com tamanho", "Mantenha o número de componentes e o maior tamanho a cada união."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div3", "Div. 3 virtual", "Faça com relógio. No upsolving, priorize o problema de grafo, se houver."],
        ["cses-1195", "Revisão: grafo de estados", "Refaça e explique como modelar 'com/sem cupom' como vértices."],
      ]],
    ],
  },
  {
    stage: "Etapa 5 · Programação dinâmica",
    blocks: [
      ["DP em uma dimensão", [
        ["cses-1633", "Estado e transição", "Defina dp[s] em uma frase antes de codificar. Confira os casos base.", L.dp1],
        ["cses-1634", "Mínimo de moedas", "Escreva a versão recursiva com memo e depois a iterativa."],
        ["cses-1635", "Contagem com ordem", "Laço externo no valor, interno nas moedas. Explique por que isso conta ordens."],
        ["cses-1636", "Contagem sem ordem", "Inverta os laços e explique a diferença para a versão anterior."],
        ["cses-1637", "DP ou guloso?", "Resolva com DP e teste se o guloso de tirar o maior dígito dá o mesmo."],
      ]],
      ["Grade, mochila e sequências", [
        ["cses-1638", "DP em grade", "dp[i][j] a partir de cima e da esquerda, zerando armadilhas."],
        ["cses-1158", "Mochila 0/1", "Use um vetor e percorra o orçamento de trás para frente. Explique o porquê.", L.dp3],
        ["cses-1746", "Estado com o último valor", "dp[i][v]: formas com a posição i valendo v."],
        ["cses-1639", "Distância de edição", "Monte a tabela à mão para duas strings curtas antes do código.", L.dp2],
        ["cses-3403", "LCS com reconstrução", "Calcule a tabela e volte pelo caminho ótimo para imprimir a subsequência."],
        ["cses-1745", "Somas alcançáveis", "DP booleana de mochila. Liste as somas em ordem."],
        ["cses-1093", "Contagem de partições", "Conte subconjuntos com metade da soma e trate a dupla contagem."],
        ["cses-1145", "LIS em O(n log n)", "Mantenha o menor fim para cada tamanho com lower_bound."],
      ]],
      ["Intervalos, ordenação, bitmask e dígitos", [
        ["cses-1744", "DP de cortes", "dp[a][b] tentando todos os cortes. Calcule a complexidade."],
        ["cses-1097", "DP de intervalo em jogo", "dp[l][r] = melhor diferença para quem joga. Converta no total do primeiro."],
        ["cses-1140", "DP + busca binária", "Ordene pelo fim e ache, com busca binária, o último projeto compatível."],
        ["cses-2413", "DP com dois estados", "Separe torres que terminam com bloco largo e com dois blocos finos."],
        ["cses-1653", "DP em máscaras", "dp[mask] = (viagens, peso da última). Explique a ordem de comparação.", L.bitmask],
        ["cses-1690", "Caminho hamiltoniano por bitmask", "dp[mask][v] com transições só a partir de máscaras que contêm 1."],
        ["cses-2181", "DP de perfil", "Preencha coluna por coluna guardando o perfil da próxima coluna."],
        ["cses-2220", "DP de dígitos", "Conte até X com estado (posição, último dígito, limitado, começou)."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div3", "Div. 3 virtual focado em DP", "Faça com relógio. No upsolving, escreva estado e transição em uma frase cada."],
        ["cses-1636", "Revisão: ordem dos laços", "Refaça Coin Combinations I e II e explique a diferença para alguém."],
      ]],
    ],
  },
  {
    stage: "Etapa 6 · Matemática",
    blocks: [
      ["Teoria dos números", [
        ["cses-1095", "Exponenciação rápida", "Implemente iterativa e recursiva. Conte as multiplicações para b=10^9.", L.expo],
        ["cses-1712", "Pequeno teorema de Fermat", "Reduza o expoente módulo p−1. Explique quando isso vale.", L.numeros],
        ["cses-1713", "Crivo e divisores", "Pré-calcule o menor fator primo e conte divisores pela fatoração."],
        ["cses-1081", "Contagem de múltiplos", "Para cada d, conte quantos elementos são múltiplos. Ache o maior d com dois ou mais."],
        ["cses-1082", "Blocos de n/i", "Agrupe os i com o mesmo n/i e some em blocos. Cuidado com o módulo nas somas."],
        ["cses-2182", "Fórmulas de divisores", "Derive quantidade, soma e produto pela fatoração. O produto usa Fermat no expoente."],
        ["cses-2185", "Inclusão–exclusão", "Percorra subconjuntos de primos e alterne sinais. Evite overflow no produto."],
      ]],
      ["Combinatória e matrizes", [
        ["cses-1079", "Fatoriais e inversos modulares", "Pré-calcule fatoriais e inversos com exponenciação."],
        ["cses-1715", "Multinomial", "Divida o fatorial pelas repetições de cada letra usando inversos."],
        ["cses-1716", "Estrelas e barras", "Modele como posições de separadores e use o binomial."],
        ["cses-1717", "Desarranjos", "Ache a recorrência e confira para n até 4 à mão."],
        ["cses-1722", "Exponenciação de matriz", "Monte a matriz 2×2 de Fibonacci e eleve a n."],
        ["cses-1096", "Recorrência linear por matriz", "Monte a matriz 6×6 da recorrência dos dados."],
        ["cses-1723", "Potência da matriz de adjacência", "Explique por que A^k conta caminhos de k arestas."],
      ]],
      ["Probabilidade e jogos", [
        ["cses-1725", "DP de probabilidade", "DP da distribuição da soma. Imprima com a precisão pedida.", L.probabilidade],
        ["cses-1727", "Valor esperado pelo máximo", "Use P(max ≤ i) − P(max ≤ i−1). Cuidado com o arredondamento."],
        ["cses-1730", "Nim e XOR", "Prove com o argumento das posições perdedoras por que o XOR decide o jogo."],
        ["cses-1098", "Nim com limite de retirada", "Ache o Grundy de uma pilha por força bruta e descubra o padrão."],
        ["cses-1099", "Redução a Nim", "Descubra quais degraus importam e reduza a Nim."],
        ["cses-2207", "Sprague–Grundy", "Calcule Grundy por força bruta para n pequeno e observe o padrão nos valores grandes."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div2", "Primeiro Div. 2 virtual", "Mire em A e B rápidos e use o resto em C. Registre o tempo de cada um."],
        ["cses-1079", "Revisão: biblioteca de módulo", "Escreva do zero seu trecho de fatoriais, inversos e binomial e guarde no seu caderno de códigos."],
      ]],
    ],
  },
  {
    stage: "Etapa 7 · Estruturas de dados para intervalos",
    blocks: [
      ["Prefixos, sparse table e Fenwick", [
        ["cses-1646", "Somas prefixadas", "Resolva em O(1) por consulta. Use long long."],
        ["cses-1647", "Sparse table", "Monte a tabela de mínimos por potências de 2 e responda em O(1)."],
        ["cses-1648", "Fenwick (BIT)", "Implemente update e query. Explique o papel de i & -i."],
        ["cses-1650", "XOR por prefixo", "Mesma ideia das somas, com XOR. Explique por que XOR é inversível."],
        ["cses-1651", "BIT sobre diferenças", "Atualize intervalos com duas operações pontuais no array de diferenças."],
        ["cses-1652", "Prefixos 2D", "Monte o prefixo 2D e responda com inclusão–exclusão."],
      ]],
      ["Segment tree", [
        ["cses-1649", "Segment tree de mínimo", "Implemente a segment tree iterativa ou recursiva e teste contra força bruta.", L.segtree],
        ["cses-1143", "Descida na segment tree", "Desça pela árvore até o primeiro hotel com quartos suficientes."],
        ["cses-1749", "k-ésimo elemento", "Use a árvore de contagens para achar a k-ésima posição viva."],
        ["cses-1144", "Compressão de coordenadas", "Leia todas as consultas antes, comprima os valores e use um BIT."],
        ["cses-2166", "Nós com informação combinada", "Cada nó guarda soma e melhor prefixo. Escreva a função de combinar."],
        ["cses-1190", "Kadane na segment tree", "Cada nó guarda soma, prefixo, sufixo e melhor. Teste o merge à mão."],
        ["cses-1734", "Consultas offline", "Ordene as consultas pelo fim e mantenha só a última ocorrência de cada valor no BIT."],
      ]],
      ["Lazy propagation e persistência", [
        ["cses-1735", "Lazy com soma e atribuição", "Defina como as duas marcas se compõem antes de codificar."],
        ["cses-1736", "Lazy de progressão aritmética", "Guarde primeiro termo e razão pendentes e some PAs no nó."],
        ["cses-1737", "Segment tree persistente", "Crie nós novos só no caminho alterado. Conte a memória usada."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div2", "Div. 2 virtual", "Faça com relógio. No upsolving, procure o problema de estrutura de dados."],
        ["cses-1735", "Revisão: sua segment tree", "Reescreva a lazy do zero em menos de 15 minutos e guarde no caderno de códigos."],
      ]],
    ],
  },
  {
    stage: "Etapa 8 · Árvores",
    blocks: [
      ["DFS em árvores e rerooting", [
        ["cses-1674", "Tamanho de subárvore", "DFS que retorna o tamanho. Com n=2·10^5, considere DFS iterativa."],
        ["cses-1131", "Diâmetro", "Faça duas BFS e depois a DP com as duas maiores alturas. Compare."],
        ["cses-1130", "DP em árvore", "dp[v][0/1]: v livre ou usado. Escreva as transições."],
        ["cses-1132", "Maior distância de cada vértice", "Use as pontas do diâmetro e duas BFS."],
        ["cses-1133", "Rerooting", "Calcule a resposta da raiz e mova a raiz para cada filho em O(1)."],
      ]],
      ["Binary lifting, LCA e Euler tour", [
        ["cses-1687", "Binary lifting", "Monte up[k][v] e suba k pelos bits.", L.lca],
        ["cses-1688", "LCA", "Iguale profundidades e suba os dois juntos."],
        ["cses-1135", "Distância via LCA", "Use profundidade[a] + profundidade[b] − 2·profundidade[lca]."],
        ["cses-1136", "Diferenças em árvore", "Some +1 nas pontas e −1 no LCA e no pai dele. Acumule de baixo para cima."],
        ["cses-1137", "Euler tour + BIT", "Achate a árvore com tin/tout e responda subárvores como intervalos."],
        ["cses-1138", "Caminho até a raiz com Euler tour", "Atualize intervalo de subárvore e consulte ponto."],
      ]],
      ["HLD, small-to-large e centroide", [
        ["cses-2134", "Heavy-light decomposition", "Quebre o caminho em cadeias pesadas e use segment tree em cada pedaço.", L.hld],
        ["cses-1139", "Small-to-large", "Junte o set menor no maior. Explique a complexidade O(n log² n)."],
        ["cses-2079", "Centroide", "Ache o vértice cujas subárvores têm no máximo n/2."],
        ["cses-2080", "Decomposição por centroide", "Conte caminhos que passam pelo centroide e recurse nas partes."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div2", "Div. 2 virtual", "Faça com relógio e compare seu tempo em A–C com o último Div. 2."],
        ["cses-1688", "Revisão: LCA de cabeça", "Reescreva o binary lifting do zero e guarde no caderno de códigos."],
      ]],
    ],
  },
  {
    stage: "Etapa 9 · Strings",
    blocks: [
      ["Prefix function, Z e hashing", [
        ["cses-1753", "KMP", "Implemente a função prefixo e conte ocorrências em padrão#texto.", L.kmp],
        ["cses-1732", "Bordas pela função prefixo", "Siga a cadeia pi[n−1], pi[pi[n−1]−1], …"],
        ["cses-1733", "Períodos pela função Z", "Teste cada período p com z[p] ≥ n−p."],
        ["cses-2106", "Busca binária + hashing", "Busca binária no tamanho e hash para achar repetição. Use dois módulos ou 64 bits.", L.hashing],
      ]],
      ["Trie, palíndromos e estruturas de sufixo", [
        ["cses-1731", "Trie + DP", "Monte a trie do dicionário e ande nela a partir de cada posição.", L.trie],
        ["cses-1110", "Menor rotação", "Resolva com Booth ou com duplicação da string e comparação esperta."],
        ["cses-1111", "Manacher", "Implemente Manacher e confira com a versão O(n²) em strings pequenas."],
        ["cses-2102", "Vários padrões", "Use Aho–Corasick ou suffix array. Escolha um e explique por quê."],
        ["cses-2105", "Suffix array + LCP", "Some n − sa[i] − lcp[i]. Teste com 'aaa' e 'abc'."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div2", "Div. 2 virtual", "Faça com relógio. Registre problemas de string que apareceram."],
        ["cses-1753", "Revisão: KMP de cabeça", "Reescreva a função prefixo do zero e guarde no caderno de códigos."],
      ]],
    ],
  },
  {
    stage: "Etapa 10 · Grafos avançados e fluxos",
    blocks: [
      ["Componentes fortes, 2-SAT e pontes", [
        ["cses-1682", "Conectividade forte", "Teste alcance a partir de 1 no grafo e no grafo invertido."],
        ["cses-1683", "SCC (Kosaraju ou Tarjan)", "Implemente um dos dois e numere os componentes."],
        ["cses-1684", "2-SAT", "Monte o grafo de implicações e leia a resposta pela ordem dos componentes."],
        ["cses-1686", "Condensação + DP", "Comprima as SCC num DAG e faça DP de moedas."],
        ["cses-2076", "Pontes", "Use tempos de entrada e low-link na DFS."],
        ["cses-2077", "Pontos de articulação", "Adapte o low-link para vértices. Trate a raiz à parte."],
      ]],
      ["Caminhos eulerianos e grafos funcionais", [
        ["cses-1691", "Circuito euleriano", "Verifique graus e use Hierholzer. Confira se usou todas as arestas."],
        ["cses-1693", "Caminho euleriano dirigido", "Verifique graus de entrada e saída e use Hierholzer."],
        ["cses-1692", "De Bruijn", "Modele cada string de n−1 bits como vértice e ache um circuito euleriano."],
        ["cses-1750", "Binary lifting em grafo funcional", "Monte saltos de 2^k e responda k teleportes."],
        ["cses-1160", "Ciclos em grafo funcional", "Combine distância até o ciclo e posição no ciclo."],
        ["cses-1751", "Comprimento de rotas", "Ache o ciclo de cada componente e propague as distâncias."],
      ]],
      ["Fluxo e emparelhamento", [
        ["cses-1694", "Fluxo máximo", "Implemente Dinic e teste em grafos pequenos à mão."],
        ["cses-1695", "Corte mínimo", "Depois do fluxo, ache os vértices alcançáveis no residual e liste as arestas do corte."],
        ["cses-1696", "Emparelhamento bipartido", "Modele com fonte e sumidouro, ou use Kuhn. Imprima os pares."],
        ["cses-1711", "Caminhos disjuntos em arestas", "Use o fluxo e extraia os caminhos do residual."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div2", "Div. 2 virtual", "Faça com relógio. Tente D e registre a ideia, mesmo sem código."],
        ["cses-1694", "Revisão: Dinic de cabeça", "Reescreva Dinic do zero e guarde no caderno de códigos."],
      ]],
    ],
  },
  {
    stage: "Etapa 11 · Geometria computacional",
    blocks: [
      ["Primitivas e polígonos", [
        ["cses-2189", "Produto vetorial", "Use inteiros de 64 bits. Nada de ponto flutuante aqui.", L.geometria],
        ["cses-2190", "Interseção de segmentos", "Combine orientações e trate os casos colineares."],
        ["cses-2191", "Shoelace", "Calcule a área dobrada em inteiros e imprima sem perder precisão."],
        ["cses-2192", "Ponto em polígono", "Teste a borda primeiro e depois conte cruzamentos de um raio."],
        ["cses-2193", "Teorema de Pick", "Use mdc para pontos na borda e Pick para os de dentro."],
      ]],
      ["Fecho convexo e varreduras", [
        ["cses-2195", "Fecho convexo", "Implemente monotone chain e inclua os pontos colineares como o problema pede."],
        ["cses-2194", "Par mais próximo", "Ordene por x e mantenha os candidatos por y numa janela."],
        ["cses-1741", "Varredura + segment tree", "Varra por x e mantenha o comprimento coberto em y."],
      ]],
      ["Contest e revisão", [
        ["cf-gym-sbc", "Primeiro simulado de maratona", "Faça uma prova da Maratona SBC em 5 horas. Anote os problemas de geometria."],
        ["cses-2195", "Revisão: biblioteca de geometria", "Junte ponto, produto vetorial, orientação e fecho no caderno de códigos."],
      ]],
    ],
  },
  {
    stage: "Etapa 12 · Técnicas avançadas",
    blocks: [
      ["Meet in the middle, bitsets e XOR", [
        ["cses-1628", "Meet in the middle", "Divida em duas metades de 20 e combine as somas ordenadas."],
        ["cses-2136", "Bitset e popcount", "Compare as strings como inteiros e use __builtin_popcount."],
        ["cses-1655", "Trie binária", "Insira prefixos de XOR na trie e busque o melhor complemento."],
        ["cses-3191", "Base linear de XOR", "Monte a base por eliminação gaussiana em bits."],
        ["cses-1654", "Soma sobre subconjuntos", "Implemente SOS DP e confira em máscaras pequenas."],
      ]],
      ["Otimizações de DP", [
        ["cses-2084", "Convex hull trick", "Escreva a DP O(n²) e depois troque por retas mantidas em ordem."],
        ["cses-2085", "Li Chao tree", "Sem monotonicidade, mantenha as retas numa Li Chao tree."],
        ["cses-2086", "Divide and conquer optimization", "Escreva a DP em camadas e use a monotonicidade do ótimo."],
        ["cses-2087", "Custo por intervalos + D&C", "Pré-calcule o custo de um intervalo com prefixos e otimize as camadas."],
      ]],
      ["FFT, treap e conectividade offline", [
        ["cses-2111", "FFT/NTT", "Multiplique dois polinômios de contagem. Confira com a versão O(n²)."],
        ["cses-2112", "Correlação com FFT", "Inverta uma das strings e multiplique."],
        ["cses-2072", "Treap implícita", "Implemente split e merge por posição."],
        ["cses-2074", "Treap com reversão", "Acrescente a marca de inversão e a soma nos nós."],
        ["cses-2133", "DSU com rollback", "Resolva offline dividindo o tempo numa segment tree."],
      ]],
      ["Contest e revisão", [
        ["cf-virtual-div2", "Div. 2 virtual", "Mire em A–D. Registre o tempo de cada um e compare com a Etapa 6."],
        ["cses-2084", "Revisão: CHT de cabeça", "Reescreva o convex hull trick e guarde no caderno de códigos."],
      ]],
    ],
  },
  {
    stage: "Etapa 13 · Tópicos avançados da Maratona UFMG",
    blocks: [],
  },
  {
    stage: "Etapa 14 · Ritmo de competidor",
    blocks: [
      ["Simulados e rating", [
        ["cf-gym-sbc", "Simulado SBC completo", "Faça outra prova da SBC em 5 horas. Depois, upsolving de dois problemas."],
        ["cf-virtual-div2", "Div. 2 virtual", "Faça com relógio. Upsolving até o primeiro problema não resolvido."],
        ["atcoder-abc", "ABC virtual até E", "Faça com relógio e tente chegar a E. Upsolving de F se der."],
        ["cf-gym-sbc", "Simulado da final brasileira", "Escolha uma final brasileira no Gym. Anote o que faltou estudar."],
        ["cf-virtual-div2", "Div. 2 virtual", "Compare tempo e problemas resolvidos com os contests anteriores."],
        ["cses-2133", "Fechar o ciclo", "Revise o caderno de códigos e escolha os temas fracos do próximo ciclo pelos seus registros."],
      ]],
    ],
  },
];

/** Em que etapa entra a lista de cada tema da planilha da Maratona UFMG. */
const ufmgStageOf = {
  "Básicos": 2, "STL": 2,
  "Guloso": 3, "Busca Binária": 3, "2 Ponteiros": 3,
  "Grafo e DFS": 4, "BFS": 4, "Dijkstra": 4, "DSU/Kruskal": 4,
  "DP": 5, "Bitwise": 5, "DP com máscaras (Aula 8.3)": 5,
  "Teoria dos Números": 6, "Combinatória": 6, "FEXP/Recorrência": 6, "Teoria dos Jogos": 6,
  "Binary Index Tree (BIT)": 7, "SegTree": 7,
  "LCA/Binary-Lifting": 8, "HLD": 8, "Sack/Small to Large": 8, "Centroid-Decomposition": 8,
  "Hashing": 9, "KMP/Autômato": 9, "Trie": 9, "Suffix-Array": 9, "Aho-Corasick": 9,
  "SCC/2-SAT": 10, "Matching Máximo": 10, "Fluxo": 10,
  "Primitivas Geométricas": 11, "Line Sweep": 11, "Geometria": 11,
  "FFT": 13, "DC-DP": 13, "Aliens Trick": 13, "SQRT/MO": 13, "Busca Ternária": 13,
  "Algoritmos Randomizados": 13, "Link-cut Tree": 13,
};

const slug = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/[^a-z0-9]+/gi, "-").replace(/-+$/, "").toLowerCase();

/** Problemas da Maratona UFMG que viram práticas (níveis 1 a 3). */
export const ufmgPractices = ufmgLists.flatMap(({ topic, source, problems }) =>
  problems.map(([level, name, url, judge]) => ({
    id: `ufmg-${slug(url)}`,
    title: `${name} · ${judge}`,
    topic: `Lista UFMG · ${topic}`,
    source: judge,
    url,
    difficulty: `Lista Maratona UFMG · nível ${level}`,
    level,
    statement: `Problema da lista de ${topic} da Maratona UFMG (nível ${level}). Leia o enunciado no ${judge}.`,
    contract:
      "Programa completo em C++: leia da entrada padrão e escreva só a resposta. Confira limites e formato no enunciado original.",
    verifiedOn: roadmapVerifiedOn,
    access: `Enunciado no ${judge}. Para enviar, use sua conta no juiz. Lista completa: ${source}`,
  })));

const levelObjective = {
  1: (topic) => `Fixação de ${topic} (lista UFMG, nível 1). Resolva sem consultar e registre o tempo.`,
  2: (topic) => `Problema intermediário de ${topic} (lista UFMG, nível 2). Tente por 45 minutos antes de ler o editorial.`,
};

for (const { topic } of ufmgLists) {
  const index = ufmgStageOf[topic];
  if (!index) throw new Error(`Lista UFMG sem etapa: ${topic}`);
  const target = stages.find((entry) => entry.stage.startsWith(`Etapa ${index} `));
  const items = ufmgPractices
    .filter((practice) => practice.topic === `Lista UFMG · ${topic}` && practice.level < 3)
    .map((practice) => [practice.id, practice.title.split(" · ")[0], levelObjective[practice.level](topic)]);
  if (!items.length) continue;
  const block = [`Lista UFMG · ${topic}`, items];
  const last = target.blocks.at(-1);
  // As listas entram antes do contest final da etapa, quando ele existe.
  if (last?.[0] === "Contest e revisão") target.blocks.splice(target.blocks.length - 1, 0, block);
  else target.blocks.push(block);
}
stages
  .find((entry) => entry.stage.startsWith("Etapa 13 "))
  .blocks.push(["Contest e revisão", [
    ["cf-virtual-div2", "Div. 2 virtual", "Faça com relógio. Registre qual técnica avançada apareceu, se alguma."],
    ["cses-2133", "Revisão: técnica avançada", "Escolha a técnica desta etapa que mais custou e reescreva do zero no caderno de códigos."],
  ]]);

export const roadmapStages = stages.map(({ stage, blocks }) => ({
  stage,
  blocks: blocks.map(([block]) => block),
}));

export function buildRoadmapSessions(firstDay) {
  const sessions = [];
  for (const { stage, blocks } of stages) {
    for (const [block, items] of blocks) {
      for (const [practiceId, concept, objective, lesson] of items) {
        sessions.push({
          day: firstDay + sessions.length,
          stage,
          block,
          practiceId,
          concept,
          objective,
          ...(lesson ? { lesson } : {}),
        });
      }
    }
  }
  return sessions;
}
