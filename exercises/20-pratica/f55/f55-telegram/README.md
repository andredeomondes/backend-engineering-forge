# Exercício · Telegram: webhook, conta ligada e mensagem repetida

Escreva `criarWebhook({ segredo, repo, fila, relogio })`, que devolve `receber(cabecalhos, corpo)`. Ela responde `{ status, acao }`.

Na ordem:

1. Segredo diferente do cabeçalho `x-telegram-bot-api-secret-token`: `401`, `"negado"`. Os nomes dos cabeçalhos chegam em minúsculas. Compare com `timingSafeEqual`, sem lançar erro se o tamanho for outro.
2. Corpo sem `update_id` inteiro: `400`, `"invalido"`.
3. `await repo.jaVisto(update_id)` devolve `true` se já tinha sido registrado (e registra se não): `200`, `"repetido"`.
4. Sem `message.text`, ou com `message.chat.type` diferente de `"private"`: `200`, `"ignorado"`.
5. `/start CODIGO`: `repo.usarCodigo(hash)` recebe o SHA-256 do código em hexadecimal, apaga o registro e devolve `{ userId, expira }` ou `null`. Se existir e `expira > agora`, `await repo.ligar(chatId, userId)` e `"ligado"`. Senão, `"codigo invalido"`. Os dois com `200`.
6. `/sair`: `await repo.desligar(chatId)`, `200`, `"desligado"`.
7. Sem conta ligada (`repo.pessoa(chatId)` devolve `null`): `200`, `"sem conta"`.
8. Senão, `fila.add("assistente", { userId, chatId, texto }, { jobId: "tg-UPDATE_ID" })` com o texto cortado em 2000 caracteres: `200`, `"na fila"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f55-telegram
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a pessoa disser "sou a Ana" no texto, o que muda?
2. Faça o SHA-256 dos dois segredos antes de comparar: os tamanhos ficam sempre iguais.
3. `/^\/start\s+(\S+)$/` separa o código; `/start` sozinho cai na regra de quem não tem conta.

## Leve para o projeto

É a porta do Telegram na Plateia v4. O worker chama o mesmo assistente do site.
