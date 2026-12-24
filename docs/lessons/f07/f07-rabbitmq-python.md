# RabbitMQ no Python: confirmar, repetir ou separar

> **Pergunta central:** a API em Node publicou um evento. Como o serviço de IA em Python o consome sem perder nem repetir?

## Ideia central

O Node avisa que **algo aconteceu**: `evento.atualizado`. O Python escuta e reindexa a descrição para a busca. Entre os dois fica o RabbitMQ, que guarda a mensagem até alguém dizer "terminei".

Quem consome tem três respostas possíveis. **Confirmar** (`ack`) quando deu certo ou já tinha sido feito. **Tentar de novo** quando a falha é passageira. **Separar** na fila de falhas quando repetir não adianta.

## Modelo mental

```animacao
rabbitmq
```

## Na prática

```python
import pika

conexao = pika.BlockingConnection(pika.URLParameters(url))
canal = conexao.channel()
canal.basic_qos(prefetch_count=5)
canal.basic_consume("ia.indexar", on_message_callback=tratar)
canal.start_consuming()
```

| Situação | Resposta | Por quê |
|---|---|---|
| gravou | `basic_ack` | pode apagar |
| mensagem repetida | `basic_ack` | já está feito |
| provedor fora | fila de espera, depois tenta | passa sozinho |
| JSON quebrado ou campo faltando | `basic_reject(requeue=False)` | nunca vai funcionar |
| passou do limite de tentativas | `basic_reject(requeue=False)` | alguém precisa olhar |

1. **`ack` só no fim.** Confirmar antes perde a mensagem se o processo cair.
2. **`requeue=True` sem espera vira um laço** que gasta CPU e dinheiro. Publique numa fila com prazo (TTL), que devolve depois.
3. **`prefetch`** limita quantas mensagens cada processo segura. Sem isso, um só pega tudo.
4. **A mensagem é um contrato** entre duas linguagens: tenha `id`, `tipo` e `versao`, e valide com Pydantic.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f07/f07-rabbitmq-python/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f07-rabbitmq-python
```

## Erros comuns

- `auto_ack=True` em trabalho que importa.
- Tentar para sempre uma mensagem quebrada.
- Marcar como vista antes de terminar o trabalho.

## Teste-se

1. Mensagem repetida: confirma ou rejeita?
2. Por que não usar requeue=True direto?
3. Quando a mensagem vai para a fila de falhas?

## Para registrar no seu resumo

- `ack` no fim.
- Passageiro espera; permanente separa.
- Validar o contrato na entrada.

## Gabarito

1. Confirma, porque o trabalho já foi feito.
2. A mensagem volta na hora e vira um laço sem espera.
3. Quando é inválida ou passou do limite de tentativas.
