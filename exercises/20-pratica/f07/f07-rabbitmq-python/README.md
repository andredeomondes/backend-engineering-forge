# Exercício · RabbitMQ no Python: confirmar, repetir ou separar

Escreva `criar_tratador(repo, indexar, max_tentativas)`, que devolve a função usada pelo `pika`: `tratar(canal, metodo, propriedades, corpo)`.

- O corpo é JSON em bytes com `id` (texto), `tipo` igual a `"evento.atualizado"`, `versao` igual a `1`, `evento_id` (inteiro) e `texto` (não vazio). Campo a mais é aceito. Qualquer outra coisa é inválida: `canal.basic_reject(delivery_tag=..., requeue=False)`.
- `repo.ja_feito(id)` verdadeiro: `canal.basic_ack(delivery_tag=...)`, sem indexar.
- Senão, `indexar(evento_id, texto)`, depois `repo.marcar(id)` e, por fim, `basic_ack`.
- `FalhaPassageira`: conte a tentativa pelo cabeçalho `x-tentativas` (ausente vale 0). Se `tentativas + 1 < max_tentativas`, publique em `exchange=""`, `routing_key="ia.indexar.espera"`, com o **mesmo corpo** e o cabeçalho com uma tentativa a mais, e dê `basic_ack` na original. Senão, rejeite sem recolocar.
- Qualquer outra exceção de `indexar`: rejeite sem recolocar. O tratador nunca lança.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-rabbitmq-python
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se você confirmar a mensagem original antes de publicar a cópia e o processo cair no meio, o que acontece?
2. Use `pika.BasicProperties`? Não precisa: receba `criar_propriedades` pronto e passe `{"x-tentativas": n}`.
3. `propriedades.headers` pode ser `None`; Pydantic com `Literal["evento.atualizado"]`, `Literal[1]` e `strict=True` valida o contrato.

## Leve para o projeto

Rode com o broker de verdade no miniprojeto de RabbitMQ e leve para `services/ai/consumidor.py`.
