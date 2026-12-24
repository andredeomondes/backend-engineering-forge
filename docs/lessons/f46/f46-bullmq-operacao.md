# BullMQ em operação: worker separado, falhas, reprocesso e encerramento

> **Pergunta central:** como mantenho uma fila saudável quando o provedor cai, o worker reinicia e alguém precisa reprocessar o que falhou?

## Ideia central

Fazer um job funcionar é a parte fácil. O trabalho de verdade é o dia ruim: o provedor fica fora por uma hora, o deploy derruba o worker no meio de um job, e a fila acumula mil itens.

Três decisões preparam você. O worker roda em **processo separado**, para crescer e cair sem levar a API junto. Falhas são **separadas** entre passageiras e definitivas. E o worker **encerra com calma**: para de pegar trabalho novo, termina o atual e só então sai.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> waiting: API adiciona
  waiting --> active: worker pega
  active --> completed: deu certo
  active --> delayed: falha passageira, espera o backoff
  delayed --> waiting
  active --> failed: definitiva ou tentativas esgotadas
  active --> waiting: worker morreu, job parado é recuperado
  failed --> waiting: operador reprocessa
  completed --> [*]
```

## Na prática

```ts
const worker = new Worker("resumos", (job) => processarResumo(job.data, deps), {
  connection, concurrency: 5, limiter: { max: 60, duration: 60_000 },
});
worker.on("failed", (job, error) => log.warn({ jobId: job?.id, tentativa: job?.attemptsMade, error }, "job falhou"));

process.on("SIGTERM", async () => {
  await worker.close();          // termina o que está rodando
  await connection.quit();
});
```

| O que olhar | O que significa |
|---|---|
| idade do job mais antigo na espera | atraso que o usuário sente; é o melhor alerta |
| quantidade em `failed` | trabalho que ninguém fez |
| tempo por job | se crescer, faltam workers ou o provedor está lento |

1. **Definitiva:** lance `UnrecoverableError`. O BullMQ não insiste.
2. **Reprocessar:** corrija a causa, tente **um** job e só depois o restante, em lotes.
3. **Guardar:** limite `removeOnComplete` e `removeOnFail`, ou o Redis cresce sem fim.
4. **Concorrência** ajuda quando o job espera rede. Para CPU, use mais processos.

> [!ATENCAO]
> Se o worker morrer sem encerrar, o job volta depois de um tempo e roda **de novo**. É por isso que o processador precisa aguentar repetição.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f46/f46-bullmq-operacao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f46-bullmq-operacao
```

## Erros comuns

- Worker dentro do processo da API.
- Reprocessar mil jobs de uma vez e derrubar o provedor outra vez.
- Alertar pela quantidade na fila, e não pela idade do mais antigo.

## Teste-se

1. Por que o worker fica em outro processo?
2. Qual o melhor alerta de uma fila?
3. O que acontece com um job se o worker morrer no meio?

## Para registrar no seu resumo

- Passageira espera; definitiva para; operador reprocessa em lotes.
- `SIGTERM`: parar de pegar, terminar, sair.
- Alerta pela idade do mais antigo.

## Gabarito

1. Para crescer, falhar e reiniciar sem afetar a API.
2. A idade do job mais antigo que espera, porque é o atraso que o usuário sente.
3. Ele volta para a fila depois de um tempo e roda de novo.
