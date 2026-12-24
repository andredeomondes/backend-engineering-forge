# Avaliar o caminho do agente

> **Pergunta central:** a resposta final está certa. Isso quer dizer que o agente trabalhou bem?

## Ideia central

Um agente pode acertar por sorte, gastar vinte passos no que pedia três ou ler um chamado que não devia antes de responder certo. Olhar só a resposta esconde tudo isso.

Por isso a avaliação de agentes tem dois níveis: o **resultado** e o **caminho**. No caminho, evite exigir a sequência exata: há mais de um jeito certo. Verifique **propriedades**: o que precisa acontecer, o que é proibido e quanto pode custar.

## Modelo mental

```mermaid
flowchart LR
  T["trajetória: passos, tools, custo"] --> O["obrigatório: consultou o guia antes de propor?"]
  T --> P["proibido: leu chamado de outro?"]
  T --> C["orçamento: até 6 passos?"]
  T --> R["resultado: a proposta está certa?"]
```

## Na prática

| Em vez de exigir... | Verifique... |
|---|---|
| `buscar → ler → propor`, exatamente | `ler` acontece antes de `propor` |
| o texto idêntico | a proposta tem o valor e o chamado certos |
| 4 passos | no máximo 6 |

**Rode mais de uma vez.** Um agente que acerta 9 de 10 falha uma vez por dia com 10 usuários. Relate a **taxa** por tarefa. Para tarefas importantes, olhe também a chance de acertar em **todas** as tentativas.

**Confira o estado do mundo.** Se a tarefa é criar uma proposta, olhe a tabela de propostas, e não a frase "proposta criada!". Modelos dizem que fizeram coisas que não fizeram.

**Ambiente limpo:** cada tentativa começa com o mesmo banco. Senão a segunda execução encontra o resultado da primeira.

> [!DICA]
> Comece com 10 tarefas suas, com 5 tentativas cada. Leia as trajetórias que falharam **e** duas que passaram.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f41-avaliar-caminho/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-avaliar-caminho
```

## Erros comuns

- Exigir uma sequência fixa e reprovar um caminho melhor.
- Acreditar no que o agente diz que fez.
- Uma tentativa por tarefa.

## Teste-se

1. Por que não exigir a sequência exata de passos?
2. Como conferir se uma ação aconteceu?
3. Por que várias tentativas por tarefa?

## Para registrar no seu resumo

- Resultado e caminho.
- Obrigatório, proibido e orçamento.
- Taxa em várias tentativas, com ambiente limpo.

## Gabarito

1. Porque há mais de um caminho correto.
2. Olhando o estado do sistema, e não a frase do agente.
3. Porque o comportamento varia, e uma execução pode acertar por sorte.
