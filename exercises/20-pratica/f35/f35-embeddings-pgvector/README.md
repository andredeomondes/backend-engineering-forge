# Exercício · Embeddings e pgvector

Escreva dois arquivos SQL. O teste usa um PostgreSQL embutido com pgvector e vetores de 3 posições.

**`schema.sql`:** a tabela `chunks` com `id` texto, `guide_id`, `body`, `allowed_roles` (lista de textos, nunca vazia), `model` e `embedding vector(3)`. Tudo obrigatório.

**`busca.sql`:** uma consulta com os parâmetros `$1` vetor, `$2` papel, `$3` modelo e `$4` quantidade.

- Só trechos do papel e do modelo pedidos.
- No máximo **2 trechos por guia**, para um guia só não ocupar tudo.
- Colunas `id` e `similarity`, da maior para a menor; empate por `id`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-embeddings-pgvector
```

Você edita só `busca.sql`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se um guia tem 10 trechos parecidos, o que sobra para os outros?
2. `row_number() OVER (PARTITION BY guide_id ORDER BY ...)` numera os trechos dentro de cada guia.
3. Faça a numeração numa subconsulta que já filtrou papel e modelo; fora dela, filtre `posicao <= 2`.

## Leve para o projeto

É a busca vetorial da Plateia.
