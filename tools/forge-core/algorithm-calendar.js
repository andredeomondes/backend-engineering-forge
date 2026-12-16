import { buildRoadmapSessions, contestPractices, csesPractices, ufmgLessons, ufmgPractices } from "./algorithm-roadmap.js";

// Public statements verified on 2026-11-19. Summaries are written for the Forge.
// Ratings belong to Codeforces. Easy is the original LeetCode label.
export const onlineAlgorithmPractices = [
  {
    id: "cf-231a",
    title: "231A · Team",
    topic: "Contagem e condicionais",
    source: "Codeforces",
    url: "https://codeforces.com/problemset/problem/231/A",
    difficulty: "Rating 800",
    statement:
      "Conte quantas decisões de uma equipe satisfazem a regra de concordância descrita no problema.",
    contract: "Leia N e N trios de indicadores. Entregue uma contagem inteira.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "cf-71a",
    title: "71A · Way Too Long Words",
    topic: "Strings",
    source: "Codeforces",
    url: "https://codeforces.com/problemset/problem/71/A",
    difficulty: "Rating 800",
    statement:
      "Produza a representação pedida para palavras de acordo com seu comprimento.",
    contract:
      "Leia a quantidade de palavras e trate cada uma. Escreva uma linha por resultado.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "cf-282a",
    title: "282A · Bit++",
    topic: "Simulação",
    source: "Codeforces",
    url: "https://codeforces.com/problemset/problem/282/A",
    difficulty: "Rating 800",
    statement:
      "Acompanhe as mudanças de uma variável dadas por uma sequência de operações.",
    contract: "Leia a quantidade de operações e as instruções. Entregue o estado final.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "cf-266a",
    title: "266A · Stones on the Table",
    topic: "Strings e vizinhança",
    source: "Codeforces",
    url: "https://codeforces.com/problemset/problem/266/A",
    difficulty: "Rating 800",
    statement:
      "Determine quantas peças precisam sair para que cores vizinhas atendam à condição.",
    contract: "Leia o comprimento e a sequência de cores. Entregue uma quantidade.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "lc-1929",
    title: "1929 · Concatenation of Array",
    topic: "Arrays e índices",
    source: "LeetCode",
    url: "https://leetcode.com/problems/concatenation-of-array/description/",
    difficulty: "Easy",
    statement: "Construa o array solicitado repetindo a sequência de entrada.",
    contract: "Em C++, implemente vector<int> getConcatenation(vector<int>& nums).",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "cf-734a",
    title: "734A · Anton and Danik",
    topic: "Contagem",
    source: "Codeforces",
    url: "https://codeforces.com/problemset/problem/734/A",
    difficulty: "Rating 800",
    statement:
      "Descubra o resultado geral de uma sequência de partidas conforme seus vencedores.",
    contract:
      "Leia o total e a string de resultados. Respeite os nomes de saída do original.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "lc-217",
    title: "217 · Contains Duplicate",
    topic: "Conjuntos e complexidade",
    source: "LeetCode",
    url: "https://leetcode.com/problems/contains-duplicate/description/",
    difficulty: "Easy",
    statement: "Determine se existe algum valor repetido em um array.",
    contract: "Em C++, implemente bool containsDuplicate(vector<int>& nums).",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "cf-977a",
    title: "977A · Wrong Subtraction",
    topic: "Simulação numérica",
    source: "Codeforces",
    url: "https://codeforces.com/problemset/problem/977/A",
    difficulty: "Rating 800",
    statement:
      "Simule a operação numérica definida pelo enunciado por um número limitado de passos.",
    contract: "Leia o valor inicial e a quantidade de passos. Entregue o estado final.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "cf-339a",
    title: "339A · Helpful Maths",
    topic: "Parsing e ordenação",
    source: "Codeforces",
    url: "https://codeforces.com/problemset/problem/339/A",
    difficulty: "Rating 800",
    statement:
      "Reorganize os termos de uma expressão simples conforme a ordem solicitada.",
    contract:
      "Leia uma expressão textual. Entregue a expressão reordenada no formato original.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "lc-242",
    title: "242 · Valid Anagram",
    topic: "Mapas e frequências",
    source: "LeetCode",
    url: "https://leetcode.com/problems/valid-anagram/description/",
    difficulty: "Easy",
    statement: "Verifique a relação entre as letras e suas quantidades em duas palavras.",
    contract: "Em C++, implemente bool isAnagram(string s, string t).",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "lc-1480",
    title: "1480 · Running Sum of 1d Array",
    topic: "Somas acumuladas",
    source: "LeetCode",
    url: "https://leetcode.com/problems/running-sum-of-1d-array/description/",
    difficulty: "Easy",
    statement: "Produza os totais acumulados das posições de um array.",
    contract: "Em C++, implemente vector<int> runningSum(vector<int>& nums).",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "lc-303",
    title: "303 · Range Sum Query - Immutable",
    topic: "Somas prefixadas e consultas",
    source: "LeetCode",
    url: "https://leetcode.com/problems/range-sum-query-immutable/description/",
    difficulty: "Easy",
    statement:
      "Prepare uma estrutura que responda somas de intervalos de dados imutáveis.",
    contract:
      "Em C++, use a classe NumArray fornecida: construtor NumArray(vector<int>& nums) e int sumRange(int left, int right).",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "lc-704",
    title: "704 · Binary Search",
    topic: "Busca binária",
    source: "LeetCode",
    url: "https://leetcode.com/problems/binary-search/description/",
    difficulty: "Easy",
    statement:
      "Busque um alvo em um array ordenado e devolva o índice ou o valor de ausência.",
    contract:
      "Em C++, implemente int search(vector<int>& nums, int target). O original pede tempo logarítmico.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
  {
    id: "lc-35",
    title: "35 · Search Insert Position",
    topic: "Busca e fronteiras",
    source: "LeetCode",
    url: "https://leetcode.com/problems/search-insert-position/description/",
    difficulty: "Easy",
    statement:
      "Encontre a posição de um alvo ou a posição em que ele seria inserido mantendo a ordem.",
    contract:
      "Em C++, implemente int searchInsert(vector<int>& nums, int target). O original pede tempo logarítmico.",
    verifiedOn: "2026-11-19",
    access:
      "Enunciado público consultado sem login. Use sua conta para testar ou enviar na plataforma.",
  },
];

const firstCycle = [
  {
    day: 1,
    block: "Entrada e saída, condição e primeiro laço",
    practiceId: "algo-01",
    concept: "Entrada e saída",
    objective:
      "Leia o enunciado, execute o exemplo local e um caso com zeros. Registre onde travou.",
  },
  {
    day: 2,
    block: "Entrada e saída, condição e primeiro laço",
    practiceId: "algo-01",
    concept: "Continuar a leitura",
    objective:
      "Teste valores em linhas separadas. Compare a saída exatamente, sem mensagens extras.",
  },
  {
    day: 3,
    block: "Entrada e saída, condição e primeiro laço",
    practiceId: "algo-02",
    concept: "Condição e igualdade",
    objective: "Preveja fila menor, igual e maior que a capacidade e tente implementar.",
  },
  {
    day: 4,
    block: "Entrada e saída, condição e primeiro laço",
    practiceId: "algo-02",
    concept: "Retomar e depurar",
    objective:
      "Isole um caso que falhou ou refaça uma variação sem olhar a tentativa anterior.",
  },
  {
    day: 5,
    block: "Entrada e saída, condição e primeiro laço",
    practiceId: "algo-01",
    concept: "Revisão espaçada",
    objective:
      "Refaça a soma e explique entrada, processamento e saída sem consultar código antigo.",
  },
  {
    day: 6,
    block: "Entrada e saída, condição e primeiro laço",
    practiceId: "algo-03",
    concept: "Laço e contagem",
    objective:
      "Simule a contagem no papel e tente ler N valores. Se faltar tempo, registre o ponto de retomada.",
  },
  {
    day: 7,
    block: "Laços e primeira experiência no Codeforces",
    practiceId: "algo-03",
    concept: "Continuar o laço",
    objective: "Teste um valor, zero valores positivos e todos positivos.",
  },
  {
    day: 8,
    block: "Laços e primeira experiência no Codeforces",
    practiceId: "cf-231a",
    concept: "Formato do Codeforces",
    objective:
      "Leia o original, identifique N e os trios. Preveja o exemplo antes de codificar.",
  },
  {
    day: 9,
    block: "Laços e primeira experiência no Codeforces",
    practiceId: "cf-231a",
    concept: "Continuar Team",
    objective:
      "Verifique as linhas lidas e teste decisões aceitas e recusadas pela regra.",
  },
  {
    day: 10,
    block: "Laços e primeira experiência no Codeforces",
    practiceId: "algo-02",
    concept: "Revisar condicionais",
    objective:
      "Refaça os casos da capacidade, incluindo igualdade, em uma tentativa curta.",
  },
  {
    day: 11,
    block: "Laços e primeira experiência no Codeforces",
    practiceId: "cf-231a",
    concept: "Depuração independente",
    objective:
      "Escolha um caso pequeno diferente do original e compare com seu cálculo manual.",
  },
  {
    day: 12,
    block: "Laços e primeira experiência no Codeforces",
    practiceId: "algo-03",
    concept: "Revisão do bloco",
    objective: "Explique as variáveis que mudam no laço e refaça uma entrada sem ajuda.",
  },
  {
    day: 13,
    block: "Strings e simulação",
    practiceId: "cf-71a",
    concept: "Ler strings",
    objective: "Leia a regra de comprimento no original e classifique palavras no papel.",
  },
  {
    day: 14,
    block: "Strings e simulação",
    practiceId: "cf-71a",
    concept: "Continuar as palavras",
    objective:
      "Teste os comprimentos na fronteira da regra e confira uma saída por palavra.",
  },
  {
    day: 15,
    block: "Strings e simulação",
    practiceId: "cf-282a",
    concept: "Estado de uma variável",
    objective:
      "Anote o estado a cada operação de uma sequência pequena e tente codificar.",
  },
  {
    day: 16,
    block: "Strings e simulação",
    practiceId: "cf-282a",
    concept: "Continuar a simulação",
    objective:
      "Teste todas as formas de operação aceitas no original e observe o estado final.",
  },
  {
    day: 17,
    block: "Strings e simulação",
    practiceId: "cf-71a",
    concept: "Revisão espaçada",
    objective: "Refaça um caso de fronteira e explique o erro que mais confundiu você.",
  },
  {
    day: 18,
    block: "Strings e simulação",
    practiceId: "cf-282a",
    concept: "Variação com autonomia",
    objective:
      "Prepare uma sequência própria e faça uma tentativa sem consultar a anterior.",
  },
  {
    day: 19,
    block: "Vizinhos e índices de arrays",
    practiceId: "cf-266a",
    concept: "Elementos vizinhos",
    objective:
      "Desenhe uma sequência de cores e preveja o resultado conforme o original.",
  },
  {
    day: 20,
    block: "Vizinhos e índices de arrays",
    practiceId: "cf-266a",
    concept: "Continuar vizinhança",
    objective:
      "Teste comprimento mínimo e cores todas iguais; investigue acesso fora dos limites.",
  },
  {
    day: 21,
    block: "Vizinhos e índices de arrays",
    practiceId: "lc-1929",
    concept: "Formato do LeetCode",
    objective:
      "Leia a assinatura C++ fornecida. Diferencie retornar vector<int> de imprimir na tela.",
  },
  {
    day: 22,
    block: "Vizinhos e índices de arrays",
    practiceId: "lc-1929",
    concept: "Continuar índices",
    objective:
      "Teste um array com um elemento e outro com repetições; confira o tamanho do retorno.",
  },
  {
    day: 23,
    block: "Vizinhos e índices de arrays",
    practiceId: "cf-266a",
    concept: "Revisão de strings",
    objective: "Refaça uma sequência própria e justifique o resultado no papel.",
  },
  {
    day: 24,
    block: "Vizinhos e índices de arrays",
    practiceId: "lc-1929",
    concept: "Revisão de arrays",
    objective: "Explique cada índice escrito e refaça uma variação sem olhar o código.",
  },
  {
    day: 25,
    block: "Contagem e preparação para conjuntos",
    practiceId: "cf-734a",
    concept: "Contar resultados",
    objective:
      "Leia quais saídas o original exige. Preveja vitória de cada jogador e empate.",
  },
  {
    day: 26,
    block: "Contagem e preparação para conjuntos",
    practiceId: "cf-734a",
    concept: "Continuar contagem",
    objective:
      "Teste a menor sequência e um empate possível. Compare texto de saída exatamente.",
  },
  {
    day: 27,
    block: "Contagem e preparação para conjuntos",
    practiceId: "lc-217",
    concept: "Repetições e tamanho",
    objective:
      "Leia os limites e tente uma abordagem própria. Estime quantas comparações ela faz.",
  },
  {
    day: 28,
    block: "Contagem e preparação para conjuntos",
    practiceId: "lc-217",
    concept: "unordered_set em C++",
    objective:
      "Revise a operação de pertinência de Set na documentação. Compare tempo e memória da sua tentativa.",
  },
  {
    day: 29,
    block: "Contagem e preparação para conjuntos",
    practiceId: "cf-734a",
    concept: "Revisão espaçada",
    objective:
      "Resolva uma sequência sintética e explique a diferença entre contagem e estado final.",
  },
  {
    day: 30,
    block: "Contagem e preparação para conjuntos",
    practiceId: "lc-217",
    concept: "Teste e reflexão",
    objective:
      "Teste repetição, valores distintos e números negativos. Registre a ajuda usada.",
  },
  {
    day: 31,
    block: "Simulação e ordenação",
    practiceId: "cf-977a",
    concept: "Simulação passo a passo",
    objective:
      "Leia as regras originais e anote as mudanças de estado numa entrada própria.",
  },
  {
    day: 32,
    block: "Simulação e ordenação",
    practiceId: "cf-977a",
    concept: "Continuar simulação",
    objective:
      "Teste valores próximos de uma mudança de regra e confira o total de passos.",
  },
  {
    day: 33,
    block: "Simulação e ordenação",
    practiceId: "cf-339a",
    concept: "Separar e ordenar dados",
    objective:
      "Descreva a entrada e a saída. Revise sort em um vector C++ sem buscar a solução do problema.",
  },
  {
    day: 34,
    block: "Simulação e ordenação",
    practiceId: "cf-339a",
    concept: "Continuar parsing",
    objective:
      "Teste um termo, repetição e termos em ordem inversa. Confira os separadores da saída.",
  },
  {
    day: 35,
    block: "Simulação e ordenação",
    practiceId: "cf-977a",
    concept: "Revisão independente",
    objective: "Refaça uma entrada diferente e compare a previsão com a execução.",
  },
  {
    day: 36,
    block: "Simulação e ordenação",
    practiceId: "cf-339a",
    concept: "Custo da ordenação",
    objective:
      "Explique o trabalho de ler, ordenar e escrever. Compare com os limites do original.",
  },
  {
    day: 37,
    block: "Mapas e frequências",
    practiceId: "lc-242",
    concept: "Quantidades de letras",
    objective:
      "Leia o contrato e os caracteres admitidos. Preveja palavras com mesmas letras em quantidades diferentes.",
  },
  {
    day: 38,
    block: "Mapas e frequências",
    practiceId: "lc-242",
    concept: "map e unordered_map em C++",
    objective:
      "Revise Map, leitura de chave e atualização. Tente representar sua contagem sem consultar solução pronta.",
  },
  {
    day: 39,
    block: "Mapas e frequências",
    practiceId: "lc-242",
    concept: "Depurar frequências",
    objective:
      "Teste tamanhos diferentes e letras repetidas; encontre um caso que distingue as palavras.",
  },
  {
    day: 40,
    block: "Mapas e frequências",
    practiceId: "lc-217",
    concept: "Revisão espaçada",
    objective:
      "Compare o problema de repetição com o de frequências e retome uma lacuna.",
  },
  {
    day: 41,
    block: "Mapas e frequências",
    practiceId: "lc-242",
    concept: "Repetição sem código anterior",
    objective: "Faça uma tentativa independente ou continue o caso que falhou.",
  },
  {
    day: 42,
    block: "Mapas e frequências",
    practiceId: "cf-339a",
    concept: "Revisão de parsing",
    objective:
      "Refaça a leitura e saída formatada de uma expressão curta e explique suas etapas.",
  },
  {
    day: 43,
    block: "Somas acumuladas e intervalos",
    practiceId: "lc-1480",
    concept: "Acumular valores",
    objective: "Preveja os totais de um array próprio com positivos e negativos.",
  },
  {
    day: 44,
    block: "Somas acumuladas e intervalos",
    practiceId: "lc-1480",
    concept: "Continuar a acumulação",
    objective:
      "Teste um único elemento e zeros. Explique a relação entre entrada e retorno.",
  },
  {
    day: 45,
    block: "Somas acumuladas e intervalos",
    practiceId: "lc-303",
    concept: "Consultas em objeto",
    objective:
      "Leia a interface NumArray. Diferencie construir o objeto de chamar sumRange várias vezes.",
  },
  {
    day: 46,
    block: "Somas acumuladas e intervalos",
    practiceId: "lc-303",
    concept: "Preparar intervalos",
    objective:
      "Desenhe índices e limites inclusivos e revise o conceito de soma prefixada antes de tentar.",
  },
  {
    day: 47,
    block: "Somas acumuladas e intervalos",
    practiceId: "lc-1480",
    concept: "Revisão espaçada",
    objective: "Refaça uma entrada nova sem olhar a primeira tentativa.",
  },
  {
    day: 48,
    block: "Somas acumuladas e intervalos",
    practiceId: "lc-303",
    concept: "Continuar consultas",
    objective:
      "Teste intervalo de um elemento, array inteiro e intervalo no meio. Registre custo por consulta.",
  },
  {
    day: 49,
    block: "Busca binária após arrays ordenados",
    practiceId: "lc-704",
    concept: "Busca e complexidade",
    objective:
      "Leia a exigência de tempo. Trace manualmente o intervalo que pode conter o alvo.",
  },
  {
    day: 50,
    block: "Busca binária após arrays ordenados",
    practiceId: "lc-704",
    concept: "Continuar os limites",
    objective: "Teste alvo ausente, primeiro e último elemento e array com um elemento.",
  },
  {
    day: 51,
    block: "Busca binária após arrays ordenados",
    practiceId: "lc-704",
    concept: "Variação independente",
    objective: "Refaça um caso e explique por que seu intervalo termina.",
  },
  {
    day: 52,
    block: "Busca binária após arrays ordenados",
    practiceId: "lc-35",
    concept: "Posição de inserção",
    objective: "Preveja posições antes, depois e entre os valores existentes.",
  },
  {
    day: 53,
    block: "Busca binária após arrays ordenados",
    practiceId: "lc-35",
    concept: "Continuar fronteiras",
    objective:
      "Compare os casos de alvo presente e ausente, conferindo a posição esperada.",
  },
  {
    day: 54,
    block: "Busca binária após arrays ordenados",
    practiceId: "lc-303",
    concept: "Revisão espaçada",
    objective:
      "Retome as consultas de intervalo e explique a diferença para busca de um alvo.",
  },
  {
    day: 55,
    block: "Revisão e próximo ciclo",
    practiceId: "cf-231a",
    concept: "Voltar ao Codeforces",
    objective:
      "Resolva novamente o contrato de entrada e saída em C++, sem copiar a primeira tentativa.",
  },
  {
    day: 56,
    block: "Revisão e próximo ciclo",
    practiceId: "lc-217",
    concept: "Rever complexidade",
    objective:
      "Compare sua primeira tentativa com a atual e justifique o custo com os limites.",
  },
  {
    day: 57,
    block: "Revisão e próximo ciclo",
    practiceId: "lc-242",
    concept: "Rever mapas",
    objective:
      "Retome um caso que exigiu ajuda e registre o que conseguiu explicar sozinho.",
  },
  {
    day: 58,
    block: "Revisão e próximo ciclo",
    practiceId: "lc-35",
    concept: "Rever busca",
    objective:
      "Repita uma variação de fronteira ou continue a revisão que ainda não fechou.",
  },
  {
    day: 59,
    block: "Revisão e próximo ciclo",
    practiceId: "lc-303",
    concept: "Rever prefixos",
    objective:
      "Explique uma consulta e compare o custo de preparar os dados com o custo de responder.",
  },
  {
    day: 60,
    block: "Revisão e próximo ciclo",
    practiceId: "cf-734a",
    concept: "Fechar o ciclo",
    objective:
      "Escolha esta revisão ou uma prática anterior ainda difícil. Registre duas competências e uma lacuna para o ciclo seguinte.",
  },
];

/** Aulas da Maratona UFMG no primeiro ciclo, no começo dos blocos relacionados. */
const firstCycleLessons = {
  1: ufmgLessons.stl,
  25: ufmgLessons.complexidade,
  49: ufmgLessons.buscaBinaria,
  55: ufmgLessons.palestra,
};

/** Práticas da trilha: CSES, treinos com relógio e listas da Maratona UFMG. */
export const roadmapPractices = [...csesPractices, ...contestPractices, ...ufmgPractices];

export const algorithmCalendar = [
  ...firstCycle.map((session) => ({
    ...session,
    stage: "Etapa 1 · Fundamentos em C++",
    ...(firstCycleLessons[session.day] ? { lesson: firstCycleLessons[session.day] } : {}),
  })),
  ...buildRoadmapSessions(firstCycle.length + 1),
];
