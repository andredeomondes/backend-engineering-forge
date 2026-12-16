// Gera docs/curriculum/algorithm-practice.md a partir do calendário de algoritmos.
// Uso: npm run docs:algorithms
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { algorithmCalendar } from "./algorithm-calendar.js";
import { algorithmPractices } from "./algorithms.js";
import { roadmapVerifiedOn, ufmgLessons, ufmgPractices } from "./algorithm-roadmap.js";
import { ufmgLists, ufmgSheetUrl } from "./algorithm-ufmg-lists.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const target = path.join(root, "docs/curriculum/algorithm-practice.md");
const byId = new Map(algorithmPractices.map((practice) => [practice.id, practice]));
const cell = (text) => String(text).replace(/\|/g, "\\|");
const link = (practice) => practice.url ? `[${cell(practice.title)}](${practice.url})` : `${cell(practice.title)} (local)`;

const stages = [...new Set(algorithmCalendar.map((session) => session.stage))];

function stageTable(stage) {
  const rows = algorithmCalendar.filter((session) => session.stage === stage).map((session) => {
    const practice = byId.get(session.practiceId);
    const lesson = session.lesson ? `[${cell(session.lesson.title)}](${session.lesson.url})` : "";
    return `| ${session.day} | ${cell(session.block)} | ${cell(session.concept)} | ${link(practice)} | ${lesson} | ${cell(session.objective)} |`;
  });
  return [
    `### ${stage}`,
    "",
    "| Dia | Bloco | Conceito | Problema | Aula | Objetivo |",
    "|---|---|---|---|---|---|",
    ...rows,
    "",
  ].join("\n");
}

const lessonRows = Object.values(ufmgLessons).map((lesson) => {
  const days = algorithmCalendar.filter((session) => session.lesson?.url === lesson.url).map((session) => session.day);
  const list = lesson.exercises ? `[lista](${lesson.exercises})` : "";
  return `| [${cell(lesson.title)}](${lesson.url}) | ${list} | ${days.join(", ")} |`;
});

const ufmgRows = ufmgLists.map(({ topic, source, problems }) => {
  const count = (level) => problems.filter(([entry]) => entry === level).length;
  const days = algorithmCalendar
    .filter((session) => session.block === `Lista UFMG · ${topic}`)
    .map((session) => session.day);
  const range = days.length ? `${days[0]}–${days.at(-1)}` : "só desafios";
  return `| [${cell(topic)}](${source}) | ${count(1)} | ${count(2)} | ${count(3)} | ${range} |`;
});

const challengeSections = ufmgLists
  .filter(({ problems }) => problems.some(([level]) => level === 3))
  .map(({ topic, problems }) => `- **${topic}:** ${problems
    .filter(([level]) => level === 3)
    .map(([, name, url, judge]) => `[${cell(name)}](${url}) (${judge})`)
    .join(", ")}`);

const markdown = `# Programação competitiva em C++

<!-- Arquivo gerado por tools/forge-core/render-algorithm-practice.js. Edite os dados e rode npm run docs:algorithms. -->

Abra **Algoritmos** (DSA) no Forge. A trilha vai do básico (entrada e saída, condição,
laço) até o nível de maratona (fluxos, segment tree com lazy, strings com suffix array,
FFT e otimizações de DP), em ${algorithmCalendar.length} sessões e ${stages.length} etapas. A linguagem é
C++, a mesma usada pela maioria dos competidores e a única que os grupos de maratona
ensinam primeiro. Cada sessão tem um problema, um objetivo e, quando há, uma aula da
Maratona UFMG para assistir antes de praticar.

O dia é uma posição no roteiro, não uma data. Um problema difícil pode ocupar duas ou três
sessões. Concluir a sessão registra a prática, mesmo com o problema em andamento.

## De onde veio a trilha

A ordem e o ritmo seguem o que os grupos de maratona brasileiros e os guias de referência
fazem na prática (pesquisa feita em ${roadmapVerifiedOn}):

- **UFMG (DCC, disciplina Programação Competitiva, prof. Vinicius dos Santos).** Começa
  com ambientes de juiz, C++, erros de precisão e STL. Depois passa seis aulas em
  programação dinâmica, e segue para meet in the middle, fluxo em redes, teoria dos
  números, exponenciação e recorrências, geometria, segment tree e heavy-light
  decomposition. Tem simulados com relógio ao longo do semestre, e a nota vem de listas
  práticas. O canal [Maratona UFMG](https://www.youtube.com/@maratonaufmg2572), feito por
  alunos, tem as aulas usadas aqui. As descrições das aulas apontam para uma
  [planilha de exercícios](${ufmgSheetUrl}) com uma aba por tema e os problemas em três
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
  \`pacman -S mingw-w64-ucrt-x86_64-gcc\`. Coloque \`C:\\msys64\\ucrt64\\bin\` no PATH e
  reabra o Forge. O terminal de algoritmos usa \`g++\`.
- **Linux:** \`sudo apt install g++\` (ou o pacote do seu sistema).
- Compile como os juízes: \`g++ -std=gnu++17 -O2 -Wall solution.cpp\`. Para caçar erro de
  índice, compile em casa com \`-fsanitize=address,undefined -D_GLIBCXX_DEBUG\`.

Modelo usado pelo editor:

\`\`\`cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // Escreva sua tentativa aqui.
    return 0;
}
\`\`\`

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
${lessonRows.join("\n")}

## Listas de exercícios da Maratona UFMG

${ufmgPractices.length} problemas das listas da UFMG, por tema. Os de nível 1 e 2 viram sessões
no fim do bloco de cada tema, antes do contest da etapa. Ficaram de fora links quebrados,
problemas de grupos privados do Codeforces, gyms sem problema definido e repetidos; os
links antigos do URI foram trocados pelos do beecrowd.

| Tema | Nível 1 | Nível 2 | Nível 3 | Sessões |
|---|---|---|---|---|
${ufmgRows.join("\n")}

### Desafios de nível 3

Para quando a etapa do tema estiver concluída, ou para treinar antes de um contest.

${challengeSections.join("\n")}

## Etapas e sessões

${stages.map(stageTable).join("\n")}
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
`;

writeFileSync(target, markdown, "utf8");
console.log(`Gerado ${path.relative(root, target)} com ${algorithmCalendar.length} sessões.`);
