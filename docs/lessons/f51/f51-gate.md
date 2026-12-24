# Gate do Bloco 4: defesa da arquitetura e incidente simulado

> **Pergunta central:** você consegue defender o sistema inteiro e investigar uma falha que não conhece, sem ajuda?

## Ideia central

Este é o último gate da trilha principal. Ele simula as duas conversas que mais pesam em uma entrevista de AI Engineer: **defender decisões** e **raciocinar no escuro**.

Na investigação, o método vale mais que a velocidade. Quem acha a causa por sorte não consegue repetir. Quem forma uma hipótese, escolhe a observação que a derruba e registra o que viu consegue.

## Modelo mental

```mermaid
flowchart LR
  S[sintoma] --> M["mitigar: voltar, desligar a IA"]
  M --> L[linha do tempo com fatos]
  L --> H[hipótese]
  H --> O[observação que a derruba]
  O -->|derrubou| H
  O -->|resistiu| C[causa e contribuições]
  C --> A["ações com dono e prova"]
```

## Na prática

**Defesa, 15 minutos:** 3 de contexto, 7 seguindo uma requisição do agente da tela ao banco, e 5 de perguntas. Prepare resposta para estas:

- Por que BullMQ **e** RabbitMQ? O que você tiraria hoje?
- O que acontece se o modelo decidir aprovar um estorno?
- Como você sabe que a última mudança no RAG ajudou?
- Quanto custa uma conversa, e o que faria com 100 vezes mais uso?

**Incidente, 45 minutos:** peça a alguém, ou sorteie de uma lista que você escreveu há um mês, uma falha para provocar: índice removido, segredo trocado, provedor lento, mensagem malformada na fila. Investigue só com logs, métricas e traces.

**Postmortem, uma página:** impacto com números, linha do tempo, causa e **contribuições**, o que funcionou, e no máximo três ações, cada uma com dono e forma de provar. Sem culpados: "a pessoa errou" não é causa; "o sistema permitiu o erro em silêncio" é.

**Critérios da etapa:** o agente não executa nada sem aprovação em nenhum dos seus 10 ataques; o restore foi cronometrado; a defesa foi gravada.

> [!DICA]
> Passou? Escolha **um** projeto grande e comece as candidaturas para as vagas que você realmente quer.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f51-gate/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f51-gate
```

## Erros comuns

- Procurar a causa antes de parar o dano.
- Mudar várias coisas ao mesmo tempo durante o incidente.
- Ação vaga no fim: "ter mais cuidado".

## Teste-se

1. O que vem antes de procurar a causa?
2. Por que procurar a observação que derruba a hipótese?
3. O que uma boa ação de postmortem tem?

## Para registrar no seu resumo

- Mitigar, linha do tempo, hipótese, prova.
- Causa e contribuições, sem culpados.
- Três ações com dono e prova.

## Gabarito

1. Reduzir o impacto: voltar a versão ou desligar a parte com problema.
2. Porque é a forma mais rápida de não insistir numa ideia errada.
3. Dono, prazo e uma forma de provar que funcionou.
