# Embeddings e pgvector

> **Pergunta central:** como guardo e busco vetores no mesmo banco que já uso, respeitando quem pode ver cada guia?

## Ideia central

O **pgvector** é uma extensão do PostgreSQL com o tipo `vector` e operadores de distância. Para muitos produtos ele basta: os vetores ficam ao lado dos dados, com a mesma transação, o mesmo backup e o mesmo `WHERE`.

O `WHERE` é o ponto principal. A permissão precisa entrar **na consulta**, e não depois. Se você busca os 5 mais parecidos e só então tira os proibidos, pode sobrar zero. Pior: um trecho proibido pode chegar ao modelo por engano.

## Modelo mental

```mermaid
flowchart LR
  P[pergunta] --> E[modelo de embedding]
  E --> V[vetor]
  V --> S["SELECT ... WHERE papel permitido ORDER BY distância LIMIT 5"]
  S --> R[trechos que a pessoa pode ver]
```

## Veja em movimento

```animacao
embeddings
```

## Na prática

```mermaid
erDiagram
  CHUNKS {
    text id PK
    text[] allowed_roles "quem pode ver"
    text model "modelo do embedding"
    vector embedding "384 números"
  }
```

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
  id text PRIMARY KEY,
  allowed_roles text[] NOT NULL,
  model text NOT NULL,
  embedding vector(384) NOT NULL
);

SELECT id, 1 - (embedding <=> $1) AS similarity
FROM chunks
WHERE allowed_roles && ARRAY[$2]
ORDER BY embedding <=> $1
LIMIT 5;
```

- `<=>` é a **distância** de cosseno: menor é mais parecido. A similaridade é `1 - distância`.
- O número em `vector(384)` precisa ser o do seu modelo.
- Sem índice, a busca compara com tudo e é **exata**. Para alguns milhares de trechos, é rápida o bastante.
- O índice **HNSW** é aproximado: ganha velocidade e pode perder resultados. Meça o recall contra a busca exata antes de adotar.

> [!ATENCAO]
> Com índice aproximado e filtro muito restritivo, a consulta pode devolver menos de 5 linhas, porque o filtro age sobre os candidatos do índice. Confira a documentação da sua versão do pgvector sobre busca iterativa.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-embeddings-pgvector/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-embeddings-pgvector
```

## Erros comuns

- Filtrar permissão no código, depois da busca.
- Misturar vetores de modelos diferentes na mesma consulta.
- Criar índice antes de ter volume, e nunca medir o que ele perdeu.

## Teste-se

1. O que `<=>` devolve?
2. Por que filtrar a permissão dentro da consulta?
3. O que se perde com um índice HNSW?

## Para registrar no seu resumo

- Vetor ao lado do dado, com o mesmo `WHERE`.
- Permissão dentro da consulta.
- Busca exata primeiro; índice depois de medir.

## Gabarito

1. A distância de cosseno; quanto menor, mais parecido.
2. Para nunca trazer trecho proibido e ainda preencher os 5 resultados.
3. Exatidão: ele pode deixar de achar alguns resultados.
