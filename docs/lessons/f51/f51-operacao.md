# Operação: SLO, backup, restore e rollback

> **Pergunta central:** se o banco sumir agora, quanto você perde e em quanto tempo volta?

## Ideia central

Backup não é o objetivo; **restauração** é. Um backup que nunca foi restaurado é uma esperança. Dois números resumem a resposta: o **RPO** é quanto de dado você aceita perder, e o **RTO**, quanto tempo aceita ficar fora. Eles são escolhidos com o negócio e depois **medidos** num ensaio.

O **runbook** é o que permite cumprir o RTO às 3 da manhã: passos curtos, com comandos prontos e a forma de saber se cada um deu certo.

## Modelo mental

```mermaid
sequenceDiagram
  participant V as Você
  participant B as banco novo
  participant A as API
  Note over V: 14:00 incidente · começa o relógio
  V->>B: restaura no minuto 13:58
  B-->>V: pronto às 14:21
  V->>B: confere contagens e o último chamado
  V->>A: troca o endereço do banco
  A-->>V: fumaça ok às 14:29
  Note over V: RTO medido: 29 min · RPO medido: 2 min
```

## Na prática

**O ensaio, do começo ao fim:**

1. Escreva RPO e RTO desejados.
2. Restaure em um banco **novo**. Nunca em cima do que existe.
3. **Confira os dados:** quantidade por tabela, data do registro mais recente e uma regra de negócio, como "nenhum estorno acima do pedido".
4. Aponte a aplicação e rode a fumaça.
5. Anote os tempos de cada passo. O maior é o que você melhora.

**O que o backup do banco não cobre:** arquivos no S3, segredos, infraestrutura, e a **outbox**. Eventos publicados depois do ponto restaurado já saíram para o mundo; os consumidores vão ver ids que o banco não conhece.

**Runbook que funciona** cabe em uma página: como reconheço, primeiro comando, como sei que melhorou, quando chamar ajuda.

> [!DICA]
> Peça a outra pessoa, ou a você mesmo daqui a um mês, para seguir o runbook sem ajuda. Cada dúvida é uma linha que falta.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f51-operacao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f51-operacao
```

## Erros comuns

- Dizer "temos backup" sem nunca ter restaurado.
- Restaurar por cima do banco atual e perder a evidência.
- Runbook com "verifique se está tudo certo".

## Teste-se

1. Qual a diferença entre RPO e RTO?
2. Por que restaurar em um banco novo?
3. O que o backup do banco não cobre?

## Para registrar no seu resumo

- RPO e RTO escolhidos e medidos.
- Restaurar em banco novo e conferir.
- Runbook de uma página, testado por outra pessoa.

## Gabarito

1. RPO é quanto de dado se aceita perder; RTO, quanto tempo fora do ar.
2. Para não destruir o que existe nem a evidência do problema.
3. Arquivos, segredos, infraestrutura e eventos que já saíram.
