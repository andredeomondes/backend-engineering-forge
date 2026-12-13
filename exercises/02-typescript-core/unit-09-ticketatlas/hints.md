## Nível 1 — Faça uma previsão

- `parseTicketInput`: que valores chegam de um JSON além de objetos comuns?
- `listTickets`: com um aberto e um fechado, liste os IDs que espera antes de rodar.
- `assertOpenTickets`: que exemplo eliminaria a falsa solução que sempre devolve uma lista vazia?
- `summarizeTicket`: o que você sabe sobre o valor retornado depois de apagar a anotação de tipo?
- `canChangeStatus`: desenhe três estados e as setas que o enunciado permite.
- `handleTicketRequest`: escreva para cada método um exemplo de resposta bem-sucedida e outro de falha.

## Nível 2 — Observe uma fronteira

- `parseTicketInput`: valide a entrada em etapas. Só acesse o título após distinguir objeto, array e `null`.
- `listTickets`: compare o resultado do predicado para o primeiro chamado com o resultado desejado.
- `assertOpenTickets`: chame a função recebida com uma coleção mista e compare com o resultado esperado do contrato.
- `summarizeTicket`: separe rejeição da promessa, formato inesperado e resumo em branco.
- `canChangeStatus`: inclua um caso em que início e destino são iguais.
- `handleTicketRequest`: trate rota, método e leitura de JSON em etapas. Em que ponto já é seguro criar o chamado?

## Nível 3 — Isole a causa

- `parseTicketInput`: verifique o tamanho depois de normalizar e escreva a forma exata que deve sair da fronteira.
- `listTickets`: revise as duas saídas: quais itens voltam com filtro e quem é dono da lista sem filtro?
- `assertOpenTickets`: use um esperado literal a partir da sua especificação. Um resultado inesperado deve lançar.
- `summarizeTicket`: trate a resposta como dado externo até observar o campo textual. Garanta um fallback também na rejeição.
- `canChangeStatus`: compare as transições que retornam verdadeiro com as duas setas do contrato.
- `handleTicketRequest`: faça um GET após um POST válido e após um inválido. Compare o estado que cada um deixa.
