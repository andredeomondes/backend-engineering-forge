# Job com hora marcada: soltar o lugar que ninguém confirmou

> **Pergunta central:** como solto um lugar exatamente quando o prazo acaba, sem soltar o de quem já pagou?

## Ideia central

Um **job atrasado** fica guardado e só roda depois de um tempo. O BullMQ faz isso com `delay`. É ideal para "daqui a 10 minutos, confira esta reserva".

O cuidado está na palavra **confira**. Entre marcar e rodar, tudo pode mudar: a pessoa pagou, desistiu ou renovou. O job não carrega a decisão, só o **id**. Quando roda, ele lê o estado atual e decide.

## Modelo mental

```mermaid
sequenceDiagram
  participant A as API
  participant F as BullMQ
  participant W as Worker
  participant B as PostgreSQL
  A->>B: segura o lugar até 20h10
  A->>F: conferir reserva 7, em 10 min
  A->>B: pessoa confirma às 20h06
  F->>W: 20h10, reserva 7
  W->>B: qual o estado agora?
  B-->>W: vendida
  W-->>F: nada a fazer
```

## Na prática

```ts
await fila.add("conferir", { reservaId: 7 }, {
  jobId: "reserva-7-1796155800000",
  delay: 10 * 60_000,
  removeOnComplete: true,
});
```

1. **O `jobId` evita jobs iguais.** Inclua o prazo nele: reserva renovada precisa de um job novo. No BullMQ, o id não pode ter `:`.
2. **O job pode chegar adiantado, atrasado ou duas vezes.** Rodar de novo precisa dar no mesmo.
3. **Tenha uma varredura.** Se o Redis perder o job, uma consulta periódica acha as reservas vencidas.
4. **A verdade é o banco.** O job só acelera a limpeza; a consulta da aula de reserva já trata vencido como livre.

O mesmo padrão serve para lembrar do evento na véspera e para cobrar um pagamento pendente.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f46/f46-reserva-expira/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f46-reserva-expira
```

## Erros comuns

- Soltar o lugar sem reler o estado.
- Guardar os dados da reserva dentro do job.
- Confiar só no job, sem varredura.

## Teste-se

1. Por que o job leva só o id?
2. A pessoa renovou o prazo. O que o job antigo faz?
3. Para que serve a varredura?

## Para registrar no seu resumo

- `delay` com id, sem dados.
- Reler antes de agir.
- Varredura como rede de proteção.

## Gabarito

1. Porque os dados mudam até ele rodar; o banco tem o estado atual.
2. Vê que ainda não venceu e sai sem soltar.
3. Para achar reservas vencidas cujo job se perdeu.
