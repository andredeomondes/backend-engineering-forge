# Fine-tuning: quando treinar em cima de um modelo pronto

> **Pergunta central:** meu problema se resolve treinando o modelo ou estou fugindo de um prompt ruim?

## Ideia central

**Fine-tuning** é continuar o treino de um modelo pronto com exemplos seus. Ele ensina **comportamento**: formato, tom, uma classificação muito específica. É ruim para ensinar **fatos**, porque eles mudam, e o modelo não cita de onde tirou.

A ordem quase sempre é: prompt, exemplos no prompt, RAG e só então fine-tuning. Cada passo adiante custa mais e é mais difícil de desfazer.

## Modelo mental

```mermaid
flowchart TB
  P[resultado ruim] --> A{"falta informação?"}
  A -->|sim| R[RAG]
  A -->|não| B{"exemplos no prompt resolvem?"}
  B -->|sim| E[fique com o prompt]
  B -->|não| C{"tarefa estável, com centenas de exemplos bons?"}
  C -->|não| D[junte exemplos e avaliação primeiro]
  C -->|sim| F[fine-tuning]
```

## Na prática

**Quando faz sentido:** um modelo pequeno e barato precisa imitar o que um grande faz numa tarefa estreita, com alto volume. Treinado com bons exemplos, ele custa menos e responde mais rápido.

**LoRA** treina só um conjunto pequeno de pesos a mais, em vez do modelo inteiro. Por isso cabe em uma GPU modesta, e o resultado é um arquivo pequeno.

**Os dados são o projeto:**

1. Mesmo formato em todos os exemplos, igual ao que será usado depois.
2. Sem duplicados e sem contradição: mesma entrada com duas respostas confunde.
3. Treino e validação sem o mesmo caso dos dois lados.
4. Sem dado pessoal: o modelo pode decorar e repetir.

**Compare com a alternativa.** O modelo treinado precisa vencer o **melhor prompt**, e não o primeiro que você escreveu, nos mesmos casos.

> [!ATENCAO]
> O modelo base sai de linha, e o seu ajuste vai junto. Guarde os dados e o processo, porque você vai refazer.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f41-fine-tuning/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f41-fine-tuning
```

## Erros comuns

- Treinar para ensinar a política da empresa, que muda todo mês.
- Usar respostas do modelo grande sem revisar.
- Medir nos mesmos exemplos do treino.

## Teste-se

1. O que o fine-tuning ensina bem e o que ensina mal?
2. O que vem antes dele?
3. Com o que comparar o modelo treinado?

## Para registrar no seu resumo

- Comportamento sim, fatos não.
- Prompt → exemplos → RAG → treino.
- Dados limpos e avaliação são o trabalho.

## Gabarito

1. Ensina bem comportamento e formato; mal, fatos que mudam.
2. Prompt, exemplos no prompt e RAG.
3. Com o melhor prompt, nos mesmos casos.
