# Exercício · BullMQ em operação: worker separado, falhas, reprocesso e encerramento

Escreva um worker pequeno, com as decisões da aula. Não é preciso Redis.

`criarWorker({ pegar, processar, falhou, maxTentativas })` devolve `{ iniciar(), encerrar() }`:

- `iniciar()` repete: `await pegar()`, processa um job por vez e devolve uma promessa que termina quando o worker para. `pegar()` devolve `{ id, tentativa, dados }` ou `null` quando a fila esvaziou, e aí o worker para.
- `processar` lançou erro: chama `falhou(job, erro, destino)`. O destino é `"definitivo"` se `erro.definitivo` for `true` ou se `tentativa >= maxTentativas`; senão, `"tentar"`.
- Um job com erro **não** para o worker.
- `encerrar()` impede novos jobs e só resolve quando o atual terminar. Chamar antes de `iniciar` ou duas vezes não quebra.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f46-bullmq-operacao
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O deploy mandou parar. O que acontece com o job que está pela metade?
2. Uma variável `parando`, conferida antes de cada `pegar`, e uma promessa guardada do laço.
3. `encerrar()` marca `parando = true` e espera a promessa guardada por `iniciar`.

## Leve para o projeto

Ligue `SIGTERM` ao `encerrar` no `worker.ts` da Plateia.
