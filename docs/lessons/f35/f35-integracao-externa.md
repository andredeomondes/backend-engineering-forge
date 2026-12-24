# Integração externa: webhook assinado, API de terceiro e OAuth

> **Pergunta central:** como recebo e envio dados a um sistema que não é meu, sem confiar no que chega?

## Ideia central

Integrar é trabalhar com algo que você não controla: ele muda, cai, repete mensagens e pode ser imitado. Um **webhook** é uma chamada que o outro sistema faz a você quando algo acontece. Como o endereço é público, qualquer pessoa pode chamá-lo. A **assinatura** prova quem enviou.

O **OAuth** resolve o outro lado: agir na conta de alguém **sem** receber a senha dela. A pessoa autoriza no site do provedor, e você recebe um token com permissões limitadas e prazo.

## Modelo mental

```mermaid
sequenceDiagram
  participant F as Fornecedor
  participant A as Sua API
  participant DB as PostgreSQL
  participant W as Worker
  F->>A: POST /webhooks + assinatura + horário
  A->>A: confere assinatura e horário no corpo bruto
  A->>DB: grava o evento (id único)
  A-->>F: 202 em poucos milissegundos
  W->>DB: processa depois
  F->>A: o mesmo evento de novo
  A-->>F: 202 (já estava gravado)
```

## Na prática

**Receber um webhook:**

1. Assine e confira o **corpo bruto**. Se você converter para objeto e voltar a texto, os bytes mudam, e a assinatura não bate.
2. Confira o **horário** assinado, com tolerância de alguns minutos. Sem isso, alguém captura uma mensagem válida e reenvia depois.
3. Compare em tempo constante.
4. Grave e responda rápido. Processe depois. Se demorar, o fornecedor desiste e repete.
5. O id do evento é único **por fornecedor**.

**Chamar uma API de terceiro:** prazo, nova tentativa só no que for seguro repetir, chave de idempotência em escrita e um cliente falso nos testes.

**OAuth, o essencial:** use o fluxo *authorization code* com **PKCE**, confira o `state` na volta, peça o menor escopo e guarde o token de renovação cifrado.

> [!ATENCAO]
> Durante a troca de segredo, dois valem ao mesmo tempo. Aceite o novo e o antigo por um período e depois retire o antigo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-integracao-externa/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-integracao-externa
```

## Erros comuns

- Conferir a assinatura sobre o JSON já convertido.
- Fazer o trabalho inteiro antes de responder.
- Colocar o token de acesso na URL, onde ele aparece em log.

## Teste-se

1. Por que assinar o corpo bruto?
2. Para que serve conferir o horário?
3. O que o OAuth evita?

## Para registrar no seu resumo

- Bruto, horário, tempo constante.
- Gravar, responder e processar depois.
- Menor escopo e `state` conferido.

## Gabarito

1. Porque converter e regravar o JSON muda os bytes e invalida a assinatura.
2. Para impedir que uma mensagem antiga e válida seja reenviada.
3. Que você receba e guarde a senha da pessoa.
