# Revisar o código que um agente escreveu

> **Pergunta central:** como recebo um diff bonito, que passa nos testes, e descubro o que está errado nele?

## Ideia central

Um agente de código escreve rápido e com aparência profissional. Isso engana: o erro não está na indentação, e sim numa regra que faltou, num acesso que ninguém barrou ou num teste que não testa. Quem integra o código é responsável por ele.

Por isso o uso é liberado por **habilidade**. No nível L1, o agente revisa o seu código. No L2, ele edita um módulo, e para chegar lá você precisa escrever uma spec, criar um teste que falha e achar 3 de 4 defeitos plantados.

## Modelo mental

```mermaid
flowchart TB
  D[Diff pronto] --> A{"Cumpre cada critério da spec?"}
  A --> B{"Quem pode chamar? Vê dado de outro?"}
  B --> C{"Entrada ruim, vazia, enorme ou repetida?"}
  C --> E{"Falha no meio deixa algo pela metade?"}
  E --> T["Escreva um teste que falha para cada suspeita"]
  T --> R[Só então aprove ou devolva]
```

## Na prática

Revise em passadas curtas, com uma pergunta por vez. Ler "tudo" procurando "qualquer coisa" não funciona.

| Passada | Pergunta | Onde olhar |
|---|---|---|
| spec | cada critério tem código e teste? | descrição da tarefa |
| acesso | quem não deveria consegue? | rotas e consultas |
| dados | o que acontece na fronteira? | validação e paginação |
| falha | e se a segunda linha quebrar? | gravações e chamadas externas |

Uma suspeita só vira apontamento com **prova**: uma entrada e o resultado errado. "Isso parece inseguro" gera discussão; um teste que falha encerra a discussão.

Peça ao agente primeiro um **plano**, sem alterar arquivos. Corrigir uma frase do plano custa menos que revisar 300 linhas.

> [!ATENCAO]
> Se o diff muda um teste antigo para ficar verde, pare. Descubra por que o comportamento mudou.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f45/f45-revisao-diff/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f45-revisao-diff
```

## Erros comuns

- Ler o diff só na ordem em que ele aparece.
- Confiar porque os testes passam: foi o mesmo agente que os escreveu.
- Pedir outra correção sem ter entendido a primeira.

## Teste-se

1. Por que os testes do agente não bastam?
2. O que transforma uma suspeita em apontamento?
3. Quando pedir o plano?

## Para registrar no seu resumo

- Quatro passadas: spec, acesso, dados e falha.
- Toda suspeita vira um teste.
- Teste antigo alterado é sinal de parada.

## Gabarito

1. Ele pode ter esquecido a mesma regra no código e no teste.
2. Uma prova: entrada, resultado esperado e resultado obtido.
3. Antes de qualquer alteração, porque corrigir o plano é mais barato.
