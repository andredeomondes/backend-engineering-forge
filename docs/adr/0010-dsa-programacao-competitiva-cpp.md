# ADR 0010 — DSA vira programação competitiva em C++

Status: aceito · Data: 2026-12-16 · Ajusta o [ADR 0009](0009-sete-niveis-c-ts-python.md)
na trilha paralela de algoritmos (fase 12).

## Contexto

A trilha paralela de algoritmos tinha um ciclo de 60 sessões pensado para Java, e o
README falava em DSA diário em Python. O estudante quer ir do básico até um nível
alto de programação competitiva (contests e Maratona SBC), não só preparar
entrevistas. Os grupos de maratona (UFMG, Unicamp, UFPR) ensinam C++ primeiro, e a
maioria dos competidores usa C++.

## Decisão

1. **Linguagem da trilha de algoritmos: C++** (C++17 ou mais novo, `g++ -O2`). C, que
   já está no LV2, facilita a passagem. Python, Java e JavaScript seguem disponíveis
   no editor das práticas locais.
2. **Trilha de 644 sessões em 14 etapas**, do básico ao nível de maratona, guiada pelo
   programa de Programação Competitiva do DCC/UFMG, pela MC521 da Unicamp, pelo USACO
   Guide e pelo CSES Problem Set. As 60 primeiras sessões mantêm números e IDs.
3. **Material da Maratona UFMG:** as 25 aulas do canal `@maratonaufmg2572` ficam
   ligadas às sessões de cada tema, e as listas de exercícios da planilha das aulas
   entram como sessões (níveis 1 e 2) e desafios (nível 3).
4. **Ritmo:** sessões curtas na semana, um contest com relógio por etapa e upsolving.
   Rating do Codeforces é termômetro, não prazo.
5. **Entrevistas:** padrões de DSA continuam valendo em TypeScript ou Python na hora
   da entrevista; a prática pesada fica em C++.

## Consequências

- O editor e o executor de algoritmos usam C++ como padrão e precisam de `g++` no PATH.
- O guia [`algorithm-practice.md`](../curriculum/algorithm-practice.md) é gerado pelos
  dados (`npm run docs:algorithms`); edite os dados, não o Markdown.
- A unidade `dsa-01` (Big O em JavaScript) continua disponível como material de apoio.
