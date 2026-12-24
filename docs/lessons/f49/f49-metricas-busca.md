# Métricas de busca: recall@k, precision@k e MRR

> **Pergunta central:** como dou nota à busca separada da resposta, para saber qual das duas consertar?

## Ideia central

Quando o RAG responde errado, há dois suspeitos: a **busca** não trouxe o trecho certo, ou o **modelo** não o usou bem. Medir a busca sozinha separa os dois, e é barato: não chama o modelo de linguagem.

Você precisa de perguntas com a lista dos trechos que respondem. A partir daí, três números contam quase toda a história.

## Modelo mental

```mermaid
flowchart LR
  Q[pergunta] --> B["busca devolve: X, C1, Y, C2, Z"]
  G["trechos certos: C1, C2, C3"] --> M
  B --> M["recall@5 = 2/3 · precision@5 = 2/5 · RR = 1/2"]
```

## Na prática

Com certos `{C1, C2, C3}` e resultado `X, C1, Y, C2, Z`:

- **recall@5** = achados ÷ certos = `2/3`. O contexto tem o que precisa?
- **precision@5** = achados ÷ 5 = `2/5`. Quanto ruído vai junto?
- **RR** = 1 ÷ posição do primeiro certo = `1/2`. O **MRR** é a média em todas as perguntas.

Para RAG, comece pelo **recall@k**, com `k` igual ao número de trechos que você manda ao modelo. Se o trecho não está lá, nada depois resolve.

| Mudou o quê | Olhe |
|---|---|
| chunking, embedding | recall@30 |
| fusão, reranking | recall@5 e MRR |
| número de trechos enviados | precision@k e custo |

> [!ATENCAO]
> Mudar o chunking muda os ids dos trechos. Anote a resposta certa por **guia e frase**, e não pelo id do trecho, ou o conjunto morre a cada mudança.

Relate também **por tipo de pergunta**. Uma média de 80% pode ser 95% nas simples e 30% nas que têm código de erro.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f49-metricas-busca/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f49-metricas-busca
```

## Erros comuns

- Medir só a resposta final.
- Comparar configurações com conjuntos diferentes.
- Incluir perguntas sem resposta no recall: elas não têm trecho certo.

## Teste-se

1. O que o recall@k mede?
2. Por que o recall vem antes da precisão no RAG?
3. Por que anotar por guia e frase, e não por id?

## Para registrar no seu resumo

- Busca e resposta medidas separadas.
- Recall@k primeiro, depois MRR.
- Resultado por tipo de pergunta.

## Gabarito

1. Quantos dos trechos certos apareceram entre os k primeiros.
2. Porque sem o trecho certo no contexto o modelo não consegue responder.
3. Porque os ids mudam quando o chunking muda.
