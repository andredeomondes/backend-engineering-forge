# Exercício · Bancos vetoriais: Qdrant ao lado do pgvector, com filtro e medida

Escreva a busca em Qdrant. O cliente roda em memória, então não precisa de Docker.

- `preparar(cliente, dimensao)`: cria a coleção `"trechos"` com distância de cosseno. Chamar de novo não apaga nada.
- `gravar(cliente, trechos, modelo)`: cada trecho é `{"id", "evento_id", "texto", "vetor"}`, com `id` em texto. O Qdrant só aceita número ou UUID, então use `uuid5(NAMESPACE_URL, id)`. O payload guarda `id`, `evento_id`, `texto` e `modelo`. Gravar de novo substitui.
- `buscar(cliente, vetor, evento_id, modelo, k)`: devolve `[{"id", "texto", "nota"}]`, da maior nota para a menor, só do evento e do modelo pedidos.
- `recall(exata, aproximada)`: fração dos ids da busca exata que a aproximada achou. Sem repetir; `exata` vazia lança `ValueError`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-qdrant
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se você pedir os 3 melhores e filtrar o evento depois, quantos podem sobrar?
2. O filtro é `Filter(must=[FieldCondition(key=..., match=MatchValue(value=...))])` e vai em `query_filter`.
3. `query_points(...).points` traz `payload` e `score`; `collection_exists` evita recriar a coleção.

## Leve para o projeto

Rode as mesmas perguntas no pgvector e no Qdrant, com os seus trechos, e escreva um ADR com os dois números.
