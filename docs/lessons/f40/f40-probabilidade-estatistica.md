# Probabilidade e estatística para decidir

> **Pergunta central:** a versão nova acertou 84% e a antiga 80%: ela é melhor ou foi sorte?

## Ideia central

Toda medida em uma amostra tem **incerteza**. Com 25 perguntas, uma única resposta muda o acerto em 4 pontos. A pergunta útil não é só "quanto deu?", mas "quanto isso poderia variar se eu usasse outras perguntas?".

O **intervalo de confiança** responde com uma faixa. O **bootstrap** calcula essa faixa de um jeito que dá para entender: sorteia, com repetição, várias amostras do mesmo tamanho a partir da sua e olha como o resultado balança.

## Modelo mental

```mermaid
flowchart LR
  A[50 resultados, 0 ou 1] --> S[sorteia 50 com repetição]
  S --> M[calcula a média]
  M -->|repete 2.000 vezes| S
  M --> I["2,5% e 97,5%: a faixa"]
```

## Na prática

Três ideias bastam para começar:

1. **Média esconde.** Olhe também a mediana e o p95 em tempos de resposta, porque poucos valores enormes puxam a média.
2. **Compare em pares.** As duas versões respondem às **mesmas** perguntas. Olhe a diferença em cada uma: isso elimina a variação entre pergunta fácil e difícil.
3. **Se a faixa da diferença inclui zero**, você ainda não sabe quem é melhor. Junte mais casos.

Em 50 perguntas, a versão B ganhou em 6 e perdeu em 4. O saldo é +4 pontos, mas a faixa vai de cerca de −8 a +16. Não dá para afirmar.

> [!ATENCAO]
> Testar dez variações e contar só a melhor quase garante um "ganho" por acaso. Separe um conjunto que você só olha no fim.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-probabilidade-estatistica/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-probabilidade-estatistica
```

## Erros comuns

- Comparar porcentagens de conjuntos diferentes.
- Relatar `84%` sem dizer de quantos casos.
- Parar de testar assim que o número agrada.

## Teste-se

1. O que o intervalo de confiança mostra?
2. Por que comparar em pares?
3. O que significa a faixa da diferença incluir zero?

## Para registrar no seu resumo

- Número sempre com o tamanho da amostra.
- Diferença em pares, com faixa.
- Faixa com zero: ainda não sei.

## Gabarito

1. A faixa em que o resultado poderia variar com outras amostras.
2. Porque remove a variação causada por perguntas fáceis e difíceis.
3. Que os dados ainda não mostram qual versão é melhor.
