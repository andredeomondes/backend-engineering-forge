# Logs estruturados com identificador de correlação

> **Pergunta central:** um usuário diz "deu erro às 14h". Em quantos minutos você acha a requisição dele?

## Ideia central

Um log em texto livre é para ler; um log **estruturado** é para **perguntar**. Cada linha é um JSON com campos fixos, e você filtra: "erros 500 da rota X entre 14h e 14h05".

O campo mais importante é o **identificador de correlação**. Ele nasce na entrada, aparece em toda linha daquela requisição, segue para a fila e para o Python, e volta na resposta. Com ele, um filtro mostra a história inteira.

## Modelo mental

```mermaid
sequenceDiagram
  participant U as Usuário
  participant A as API
  participant W as Worker
  participant P as Python
  U->>A: POST /tickets
  Note over A: requestId = r-81
  A->>W: job com r-81
  A->>P: header x-request-id r-81
  A-->>U: x-request-id: r-81
  Note over A,P: filtrar r-81 mostra tudo, em ordem
```

## Na prática

```json
{"level":"error","time":"2026-12-24T14:02:11Z","requestId":"r-81","route":"POST /tickets","status":500,"ms":812,"err":"timeout ao gravar"}
```

| Nível | Quando | Alguém age? |
|---|---|---|
| `error` | falhou e ninguém tratou | sim |
| `warn` | algo ruim, mas o sistema contornou | talvez |
| `info` | um fato do negócio | não |
| `debug` | detalhe para investigar | desligado em produção |

1. **Uma linha por requisição**, no fim, com rota, status, tempo e usuário. Vale mais que dez linhas soltas.
2. Registre o **modelo** da rota (`/tickets/:id`), e não o caminho, para poder agrupar.
3. 404 e 400 não são `error`: o cliente errou, e o sistema funcionou.
4. **Nunca** senha, token, cookie nem o texto do chamado. Remova por lista de campos, em um lugar só.
5. Um erro é registrado **uma vez**, por quem o trata. Registrar e relançar em cada camada vira cinco linhas do mesmo erro.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-logs-estruturados/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-logs-estruturados
```

## Erros comuns

- `console.log(objeto)` com dado pessoal dentro.
- Logar o mesmo erro em cada camada.
- Tudo como `error`: ninguém olha mais.

## Teste-se

1. Para que serve o identificador de correlação?
2. Um 404 deve ser `error`?
3. Por que registrar o erro uma vez só?

## Para registrar no seu resumo

- JSON com campos fixos.
- Um id atravessa API, fila e Python.
- Uma linha por requisição, sem dado sensível.

## Gabarito

1. Para juntar todas as linhas da mesma requisição, em todos os serviços.
2. Não; o cliente pediu algo que não existe, e o sistema funcionou.
3. Para uma falha não parecer várias.
