# Dois pedidos simultâneos, um estorno

> **Pergunta central:** o atendente clicou duas vezes e a rede repetiu a chamada. Como o dinheiro sai uma vez só?

## Ideia central

São dois problemas parecidos com soluções diferentes. **Repetição:** o **mesmo** pedido chega mais de uma vez. A chave de **idempotência** resolve: o cliente manda um identificador da intenção, e o banco recusa a segunda cópia. **Concorrência:** dois pedidos **diferentes** chegam juntos e, somados, passam do limite. A chave não ajuda; é preciso uma **trava** ou uma regra que o banco confere.

Conferir com `SELECT` e gravar depois não resolve nenhum dos dois: entre uma linha e outra, o outro pedido passa.

## Modelo mental

```mermaid
sequenceDiagram
  participant A as Pedido A · R$ 60
  participant DB as PostgreSQL · pedido de R$ 100
  participant B as Pedido B · R$ 60
  A->>DB: BEGIN, SELECT ... FOR UPDATE
  B->>DB: BEGIN, SELECT ... FOR UPDATE (espera)
  A->>DB: soma = 0, grava 60, COMMIT
  DB-->>B: trava liberada, soma = 60
  B->>DB: 60 + 60 passa de 100, ROLLBACK
```

## Na prática

```sql
BEGIN;
SELECT total_cents FROM orders WHERE id = $1 FOR UPDATE;   -- só um por vez neste pedido
SELECT COALESCE(SUM(amount_cents), 0) FROM refunds WHERE order_id = $1;
INSERT INTO refunds (id, order_id, amount_cents, idempotency_key) VALUES (...);
COMMIT;
```

1. A trava é na linha do **pedido**, que sempre existe. Travar os estornos não protege quando ainda não há nenhum.
2. `UNIQUE (idempotency_key)` é a garantia final. Se o código falhar, o banco segura.
3. Mesma chave com **valor diferente** é erro do cliente: responda 409, e não o estorno antigo.
4. Dinheiro em **centavos inteiros**. `0.1 + 0.2` não é `0.3`.
5. Nunca chame outro serviço com a trava aberta. Grave a intenção e envie depois, pela outbox.

| Estratégia | Quando |
|---|---|
| `FOR UPDATE` | conflito comum, trabalho curto |
| número de versão no `UPDATE` | conflito raro |
| `SERIALIZABLE` + nova tentativa | regra que envolve várias linhas |

> [!DICA]
> Quem cria a chave é o cliente, **antes** do primeiro envio, e a reaproveita em cada nova tentativa.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f48/f48-idempotencia-concorrencia/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f48-idempotencia-concorrencia
```

## Erros comuns

- Gerar a chave no servidor a cada requisição: toda repetição parece nova.
- Conferir a soma sem trava.
- Usar número decimal para dinheiro.

## Teste-se

1. A chave de idempotência evita que dois estornos diferentes passem do limite?
2. Por que travar a linha do pedido?
3. O que responder à mesma chave com valor diferente?

## Para registrar no seu resumo

- Repetição: chave única. Concorrência: trava.
- Centavos inteiros.
- Nada de rede com a trava aberta.

## Gabarito

1. Não. Ela só trata a repetição do mesmo pedido; o limite precisa de trava ou regra no banco.
2. Porque ela sempre existe e obriga os estornos daquele pedido a acontecer um por vez.
3. 409, porque é um uso errado da chave.
