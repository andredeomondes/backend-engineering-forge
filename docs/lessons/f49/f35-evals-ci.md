# Avaliação no CI com pytest e DeepEval

> **Pergunta central:** como faço o pull request parar quando a qualidade cai, sem gastar uma fortuna a cada commit?

## Ideia central

Uma avaliação que depende de alguém lembrar de rodar não protege nada. No CI, ela vira barreira. Mas há dois problemas: chamar modelos **custa** e a nota **varia** um pouco de uma vez para outra.

A solução é ter camadas. O rápido e gratuito roda sempre. O que chama modelo roda quando o PR mexe em prompt, busca ou modelo. E a comparação é com a **linha de base** guardada, com uma tolerância pequena, em vez de um número fixo.

## Modelo mental

```mermaid
flowchart TB
  P[pull request] --> R[regras por código · toda vez]
  R --> M{mexeu em prompt, busca ou modelo?}
  M -->|não| V[pode seguir]
  M -->|sim| E[avaliação com modelo · 40 casos]
  E --> B{"pior que a linha de base além da tolerância?"}
  B -->|não| V
  B -->|sim| X[bloqueia e lista os casos que pioraram]
```

## Na prática

O pytest já basta para começar. O **DeepEval** é uma biblioteca que se encaixa nele e traz métricas prontas, como fidelidade, avaliadas por um modelo:

```python
@pytest.mark.parametrize("caso", carregar_casos())
def test_fiel(caso):
    resposta = responder(caso["pergunta"])
    assert_test(LLMTestCase(input=caso["pergunta"], actual_output=resposta.text,
                            retrieval_context=resposta.trechos), [FaithfulnessMetric(threshold=0.8)])
```

As métricas prontas são um ponto de partida: calibre com notas suas, como na aula anterior.

**Boas regras:**

1. Limite por critério, com zero para vazamento.
2. Atualizar a linha de base é uma **decisão** em um PR, com o motivo escrito.
3. Limite de gasto e de tempo no job.
4. Provedor fora do ar não é qualidade ruim: marque como inconclusivo e rode de novo.
5. O relatório mostra **quais** casos pioraram.

> [!ATENCAO]
> Não exponha a chave do provedor a PRs vindos de forks. O código do PR poderia lê-la.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f35-evals-ci/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-evals-ci
```

## Erros comuns

- Rodar 500 casos com modelo a cada commit.
- Atualizar a linha de base automaticamente quando ela falha.
- Falhar o PR porque o provedor caiu.

## Teste-se

1. Por que comparar com a linha de base em vez de um número fixo?
2. Por que ter tolerância?
3. O que fazer se o provedor cair no meio?

## Para registrar no seu resumo

- Código sempre, modelo quando importa.
- Linha de base com tolerância.
- Mostrar os casos que pioraram.

## Gabarito

1. Para notar uma queda, mesmo quando a nota ainda está acima do mínimo.
2. Porque a nota varia um pouco entre execuções iguais.
3. Marcar como inconclusivo e rodar de novo, não como reprovado.
