# ADR 0005 — Ponte de navegador antes de React

- Status: aceita
- Data: 2026-11-19

O estudante concluiu js-01 a js-09 e usa JavaScript no terminal. O roteiro
pedia React no Dia 17, enquanto HTML/CSS e DOM estavam apenas na referência
histórica das seções 13.1–13.2. A ponte torna essa preparação explícita.

Inserimos 14 sessões antes do antigo dia 17. São 379 dias e 812 horas
técnicas, mais 126 h 20 min de inglês. O primeiro trimestre tem duas semanas
extras. Dias posteriores avançam 14 posições. O domínio de backend e o ciclo
avançado seguem conforme o ADR 0004.

A Fase 28 tem um ID novo e aparece antes da Fase 6. Os IDs anteriores seguem
associados aos mesmos conteúdos. O navegador lê as marcações antigas,
desloca apenas os dias >=17 e grava alterações numa chave própria da nova
sequência. A chave antiga é conservada. O SQLite não é migrado ou alterado.

As primeiras três aulas da ponte foram preparadas como enunciados, critérios,
resumo A4 e dicas progressivas. As demais sessões têm objetivo e aceite.
Projetos guiados de fim de semana são apoio opcional e devem terminar com uma
variação autônoma. A prática cobre HTML, CSS, DOM, eventos, jogo, formulário e
fetch antes de componentes e estado em React.
