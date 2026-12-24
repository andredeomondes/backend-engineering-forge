# Exercício · Kafka: tópicos, partições e consumer groups

Escreva um Kafka em miniatura, para entender partição, grupo e offset.

- `new Topico(particoes)`; `publicar(chave, valor)` devolve `{ particao, offset }`. Mesma chave, mesma partição; os offsets começam em 0 em cada uma.
- `ler(grupo, particao, maximo)`: mensagens a partir do offset **confirmado** do grupo, como `{ offset, chave, valor }`. Ler não confirma: ler de novo devolve as mesmas.
- `confirmar(grupo, particao, offset)`: `offset` é a **última** mensagem processada. Confirmar para trás não faz nada.
- `voltar(grupo, offset)`: recomeça todas as partições naquele offset.
- `atraso(grupo)`: total de mensagens ainda não confirmadas.
- `distribuir(consumidores)`: objeto `{ consumidor: [partições] }`. Cada partição tem um dono; as cargas diferem no máximo em 1; quem sobra fica com lista vazia.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-kafka-topicos
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o consumidor cair depois de ler e antes de confirmar, o que ele recebe ao voltar?
2. Guarde para cada grupo e partição o **próximo** offset a ler; confirmar o 4 guarda 5.
3. Um hash simples: some `codigo * 31` letra a letra e use o resto da divisão. `>>> 0` mantém positivo.

## Leve para o projeto

Rode o miniprojeto 7 em seguida, com o Kafka de verdade.
