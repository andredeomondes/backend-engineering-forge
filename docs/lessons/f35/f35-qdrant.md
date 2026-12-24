# Bancos vetoriais: Qdrant ao lado do pgvector, com filtro e medida

> **Pergunta central:** quando o pgvector basta e quando um banco vetorial separado vale o trabalho a mais?

## Ideia central

Um **banco vetorial** guarda embeddings e acha os mais parecidos depressa. O **pgvector** faz isso dentro do PostgreSQL. **Qdrant**, Pinecone, Weaviate e Milvus são serviços à parte, feitos só para isso.

A busca exata compara com todos os vetores. Com milhões deles, usa-se um índice **aproximado**, como o HNSW: um grafo de vizinhos que pula quase tudo. Ele é rápido e, às vezes, deixa de achar o melhor. Por isso se mede o **recall**: quanto da busca exata a aproximada encontrou.

## Modelo mental

```animacao
embeddings
```

## Na prática

| | pgvector | Qdrant |
|---|---|---|
| onde vive | no banco que você já tem | outro serviço para operar |
| juntar com os seus dados | `JOIN` e transação | copiar e manter igual |
| filtro por evento | `WHERE` | filtro no payload, com índice próprio |
| escala | milhões, com ajuste | feito para muito mais |
| busca híbrida | você junta com o texto do PostgreSQL | embutida |

**Na plate.ia, a escolha é pgvector.** Um banco só, uma transação só, e o filtro por organizador fica ao lado das permissões. Troque quando uma medida mostrar que não dá mais.

1. **Filtre dentro da busca.** Buscar 10 e filtrar depois pode devolver zero.
2. **Guarde o nome do modelo** junto do vetor. Vetores de modelos diferentes não se comparam.
3. **Id estável**: o mesmo trecho gravado de novo substitui o antigo.
4. **HNSW tem botões**: `m` e `ef_construct` na criação, `ef` na busca. Mais alto acha melhor e custa mais.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-qdrant/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-qdrant
```

## Erros comuns

- Trocar de banco porque um artigo mandou, sem medir.
- Filtrar os resultados depois da busca.
- Misturar vetores de dois modelos na mesma coleção.

## Teste-se

1. O que o HNSW troca por velocidade?
2. Por que filtrar dentro da busca?
3. Por que pgvector na plate.ia?

## Para registrar no seu resumo

- Exata é certa; aproximada é rápida.
- Medir recall antes de trocar.
- Um banco a menos para cuidar.

## Gabarito

1. Um pouco de precisão: às vezes não acha o mais parecido.
2. Porque filtrar depois pode sobrar pouco ou nada.
3. O volume é pequeno, e os dados e permissões já estão no PostgreSQL.
