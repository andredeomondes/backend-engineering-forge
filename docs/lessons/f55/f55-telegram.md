# Telegram: webhook, conta ligada e mensagem repetida

> **Pergunta central:** como levo o mesmo assistente para o Telegram sem deixar um desconhecido ver os ingressos de alguém?

## Ideia central

O Telegram chama um endereço seu a cada mensagem: um **webhook**. O assistente é o mesmo do site. O que muda é a porta de entrada, e ela traz três perguntas: a mensagem veio mesmo do Telegram? Já tratei esta? **Quem** é esta pessoa no meu sistema?

O número do Telegram não prova que a pessoa é a Ana da sua base. Ela liga as contas uma vez: entra no site, recebe um link com um código curto e abre no Telegram.

## Modelo mental

```mermaid
sequenceDiagram
  actor A as Ana
  participant S as Site
  participant T as Telegram
  participant P as API
  A->>S: ligar Telegram (já logada)
  S-->>A: link com código de 10 min
  A->>T: abre o link e envia /start código
  T->>P: webhook com segredo no cabeçalho
  P->>P: confere segredo, repetição e código
  P-->>A: contas ligadas
```

## Na prática

1. **O segredo do cabeçalho.** Ao registrar o webhook, você escolhe um `secret_token`. O Telegram o devolve em `X-Telegram-Bot-Api-Secret-Token`. Compare em tempo constante.
2. **O `update_id` repete.** Se a sua resposta demorar, o Telegram manda de novo. Guarde os ids já tratados.
3. **Responda 200 depressa** e coloque o trabalho na fila. O assistente pode levar segundos.
4. **O código vale uma vez e por pouco tempo.** Guarde o hash, não o código.
5. **Só conversa privada.** Num grupo, todos leriam a resposta.
6. **Desligar é fácil**: `/sair` no Telegram ou um botão no site.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f55/f55-telegram/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f55-telegram
```

## Erros comuns

- Usar o nome do Telegram para achar a pessoa.
- Responder 500 quando a IA falha e receber a mesma mensagem dez vezes.
- Mandar ingresso em grupo.

## Teste-se

1. O que prova que a chamada veio do Telegram?
2. Por que guardar o update_id?
3. Como ligar as contas com segurança?

## Para registrar no seu resumo

- Segredo, repetição, identidade.
- 200 rápido, trabalho na fila.
- Só no privado.

## Gabarito

1. O segredo no cabeçalho, comparado com o que você registrou.
2. Porque o Telegram reenvia, e o trabalho não pode acontecer duas vezes.
3. Com um código curto, gerado no site logado, que vale uma vez.
