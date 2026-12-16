# Próximas semanas

Comece pelo exercício atual de JS. Pratique funções e arrays até conseguir
explicar e testar uma mudança pequena. Em `ts-01`, anote os tipos de entrada
e saída de `sum` e `sumNumberArray`. Quando conseguir fazer uma variação
dessas funções, abra o `ts-09` no nível **LV1 · JavaScript, TypeScript e TicketAtlas**. Use as semanas
como ordem de prática e ajuste a duração à agenda. Cada bloco termina com
um teste, uma hipótese registrada ou uma mudança que você consegue explicar.

## Semana 1 · Contrato e primeiro bug

- Escreva o resultado esperado para um título que chega com espaços.
- Rode `parseTicketInput`, faça a tentativa e repita o teste.
- Em `listTickets`, compare o filtro esperado com o resultado observado.
  Use a pista de debugging só depois de anotar a hipótese.
- **Evidência:** entrada, esperado, observado, hipótese e teste final.

## Semana 2 · Regressão e autonomia

- Escreva `assertOpenTickets` e veja se o teste pega as três versões erradas.
- Revise a integração simulada em `summarizeTicket`. Teste saída válida,
  saída inválida e rejeição do provedor.
- Faça `canChangeStatus` com a IA fechada e explique uma transição recusada.
- **Evidência:** um teste de regressão que falha pelo motivo certo e uma
  mudança pequena que você consegue explicar sem consulta.

## Semana 3 · Primeira API

- Implemente o contrato de `handleTicketRequest` no mesmo laboratório.
- Suba o servidor do exercício. Mostre POST aceito, POST recusado e GET.
- Na sessão seguinte, acrescente um caso de fronteira sem IA.
- **Evidência:** uma demonstração reproduzível com o comando e as respostas.

## Semana 4 · Persistência

- Prepare a próxima fatia do TicketAtlas em Express e PostgreSQL.
- Mantenha o contrato HTTP ao trocar o armazenamento. Escolha uma regra de
  integridade e escreva um teste de integração para ela.
- **Evidência:** uma mudança pequena com o comportamento anterior preservado
  e a regra do banco demonstrada por teste.

Use as unidades antigas de JS e TS como referência quando surgir uma
dificuldade. Algoritmos e inglês podem entrar como complementos. O
[contrato de mentoria](../../LEARNING_CONTRACT.md) define a ajuda em cada
modo de prática. A [auditoria do MIT](auditoria-aprendizado-mit.md)
registra os critérios adotados.
