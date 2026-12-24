# Exercício · Filas no RabbitMQ: produtor e consumidor

Antes de ligar o RabbitMQ, entenda o roteamento. Escreva um broker em memória com **exchange topic**.

- `declararFila(nome)`; `ligar(fila, padrao)`; `publicar(chave, mensagem)`, que devolve em quantas filas a mensagem entrou.
- Padrões: palavras separadas por ponto; `*` vale **uma** palavra, e `#`, zero ou mais. `ticket.*` casa com `ticket.created`, mas não com `ticket.status.changed`.
- Uma fila ligada por dois padrões que casam recebe **uma** cópia.
- `pegar(fila)` devolve `{ mensagem, repetida, ack(), nack(recolocar) }` ou `null`. Mensagem pegada fica **sem confirmação** e não é entregue a outro.
- `nack(true)` devolve ao começo da fila, marcada como `repetida`. `nack(false)` descarta. `cair(fila)` simula a queda do consumidor: tudo sem confirmação volta, na ordem original e como `repetida`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-rabbitmq-filas
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se nenhuma fila casar, onde a mensagem vai parar?
2. Compare listas de palavras com uma função recursiva: o caso do `#` tenta consumir zero ou uma palavra.
3. Guarde as pendentes de cada fila numa lista à parte, na ordem em que saíram.

## Leve para o projeto

Rode depois com o broker de verdade no miniprojeto 6.
