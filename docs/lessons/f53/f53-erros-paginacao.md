# Erros padronizados e paginação por cursor

> **Pergunta central:** como devolvo erros que o cliente consegue tratar e listas que não pulam nem repetem itens?

## Ideia central

Quem consome uma API precisa de duas garantias. A primeira: **todo erro tem o mesmo formato**, com um código estável para o programa e uma mensagem para a pessoa. A segunda: percorrer uma lista traz **cada item uma vez**, mesmo que alguém crie um chamado no meio do caminho.

`LIMIT 20 OFFSET 40` falha na segunda. Se entra um chamado novo no topo, tudo desce uma posição, e a próxima página repete um item. O **cursor** resolve: em vez de "pule 40", o cliente diz "continue depois deste".

## Modelo mental

```mermaid
sequenceDiagram
  participant C as Cliente
  participant A as API
  C->>A: GET /tickets?limit=2
  A-->>C: itens 9 e 8, nextCursor aponta para o 8
  Note over A: alguém abre o chamado 10
  C->>A: GET /tickets?limit=2&cursor=...
  A-->>C: itens 7 e 6 (nada repetido)
```

## Na prática

```sql
SELECT id, title, created_at FROM tickets
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 21;
```

1. O `id` desempata chamados criados no mesmo instante. Sem ele, um item pode sumir.
2. Peça **um a mais** que o limite. Se ele vier, existe próxima página; não o devolva.
3. O cursor é um texto opaco, como base64url. O cliente guarda e devolve, sem montar.
4. Cursor adulterado recebe 400, não 500.

Um formato de erro que funciona: `{ "error": { "code": "TICKET_NOT_FOUND", "message": "Chamado não encontrado", "requestId": "..." } }`. O programa decide pelo `code`; a mensagem pode mudar de texto.

> [!DICA]
> O índice precisa ter a mesma ordem da consulta: `(created_at DESC, id DESC)`.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f53/f53-erros-paginacao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f53-erros-paginacao
```

## Erros comuns

- Paginar por data sem desempate.
- Fazer o cliente comparar o texto da mensagem.
- Devolver `total` em toda página: contar a tabela inteira custa caro.

## Teste-se

1. Por que `OFFSET` pode repetir um item?
2. Para que buscar um item a mais?
3. Por que o erro tem `code` além da mensagem?

## Para registrar no seu resumo

- Erro: código estável, mensagem e requestId.
- Cursor com data e id; limite mais um.
- Cursor inválido é 400.

## Gabarito

1. Porque um item novo no topo empurra os outros, e a posição passa a apontar para outro chamado.
2. Para saber se existe próxima página sem fazer outra consulta.
3. O programa usa um código estável; a mensagem é para pessoas e pode mudar.
