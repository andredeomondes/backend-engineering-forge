# Fundamentos de Machine Learning e métricas

> **Pergunta central:** como sei se um modelo aprendeu a regra ou só decorou os exemplos?

## Ideia central

Em Machine Learning você não escreve a regra: mostra exemplos com a resposta, e o algoritmo ajusta números até acertar. O risco é ele **decorar**. Por isso os dados são separados: parte para treinar, parte para escolher entre opções e uma parte **que ninguém olha** até o fim.

A métrica também engana. Se 95% dos chamados não são urgentes, um modelo que responde "não urgente" para tudo acerta 95% e não serve para nada.

## Modelo mental

```mermaid
flowchart LR
  D[Dados] --> T[treino · ajusta]
  D --> V[validação · escolhe]
  D --> F[teste · uma vez, no fim]
  T --> M[modelo]
  M --> V
  V --> F
```

## Na prática

Para um classificador de urgência:

| | Era urgente | Não era |
|---|---|---|
| **Disse urgente** | verdadeiro positivo (VP) | falso positivo (FP) |
| **Disse não** | falso negativo (FN) | verdadeiro negativo (VN) |

- **Precisão** = VP / (VP + FP): quando ele avisa, dá para acreditar?
- **Recall** = VP / (VP + FN): de tudo que era urgente, quanto ele pegou?
- **F1** junta as duas e fica baixo se uma delas for ruim.

Qual importa mais depende do prejuízo. Perder um chamado urgente é pior que um alarme falso? Então priorize recall e aceite mais alarmes, baixando o **corte**.

**Sobreajuste:** muito bom no treino e ruim no teste. **Vazamento:** uma informação do futuro ou do teste entrou no treino, e o resultado parece bom demais.

> [!DICA]
> Compare sempre com a regra mais simples possível, como "tudo normal". Se o modelo não ganha dela, ele não ajuda.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-ml-fundamentos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-ml-fundamentos
```

## Erros comuns

- Usar só acurácia com classes desbalanceadas.
- Ajustar olhando o conjunto de teste.
- Dividir ao acaso dados que têm ordem no tempo ou o mesmo usuário dos dois lados.

## Teste-se

1. Por que a acurácia engana com classes desbalanceadas?
2. O que é precisão e o que é recall?
3. O que indica sobreajuste?

## Para registrar no seu resumo

- Treino, validação e teste, com o teste guardado.
- Precisão, recall e o custo de cada erro.
- Comparar com a regra mais simples.

## Gabarito

1. Porque responder sempre a classe mais comum já dá uma nota alta.
2. Precisão: quanto dos avisos estava certo. Recall: quanto dos casos reais foi encontrado.
3. Resultado muito bom no treino e bem pior em dados novos.
