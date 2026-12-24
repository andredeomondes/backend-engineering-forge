# Segurança dentro da empresa do cliente

> **Pergunta central:** o cliente gostou da demonstração e chamou o time de segurança. O que eles vão pedir?

## Ideia central

Quem trabalha dentro do cliente encontra um time que pode parar a entrega. Eles perguntam sempre as mesmas coisas: **quem entra, o que cada um pode, o que fica registrado, para onde vão os dados e o que acontece no dia ruim**.

A primeira resposta é o **SSO**: a pessoa entra com a conta da empresa. Assim o cliente controla senha e segundo fator, e quem sai da empresa perde o acesso em um lugar só. O padrão mais usado em aplicação nova é o **OIDC**; em empresa grande ainda aparece o **SAML**, e uma biblioteca ou o próprio provedor cuidam dele.

## Modelo mental

```mermaid
sequenceDiagram
  participant P as Pessoa
  participant A as plate.ia
  participant E as Provedor da empresa
  P->>A: entrar com a empresa
  A->>A: sorteia state, nonce e PKCE
  A-->>P: vá ao provedor
  P->>E: senha e segundo fator
  E-->>P: volte com um código
  P->>A: código e state
  A->>E: troca o código pelo token
  A->>A: confere emissor, destino, validade e nonce
  A->>A: grupo vira papel, e registra a entrada
  A-->>P: sessão da plate.ia
```

## Na prática

**O que é seu no SSO.** A biblioteca confere a assinatura. Você confere se o token é **deste** provedor, para **este** sistema, **desta** tentativa e ainda vale. A pessoa é `iss` mais `sub`, e não o e-mail: endereço troca de dono.

**Menor privilégio.** Cada pessoa, serviço e tool recebe só o que precisa. O worker não usa o usuário dono do banco. O assistente não usa token de admin. Na dúvida entre dois papéis, o menor.

**Auditoria.** Uma tabela em que só se acrescenta: quem, o quê, em qual coisa, quando e o `traceId`. Sem corpo, token nem conversa. O usuário do banco que a aplicação usa não tem `UPDATE` nem `DELETE` nela.

**A rede do cliente.** Pergunte cedo: o sistema roda na nuvem de quem? Qual saída é liberada? A IA pode ser chamada de lá? Uma liberação pode levar semanas, então peça na primeira.

**O questionário.** Preencha `seguranca/questionario-cliente.md` com o que existe. Duas siglas aparecem sempre:

| Sigla | O que é |
|---|---|
| SOC 2 | relatório de um auditor sobre os controles da empresa |
| ISO 27001 | certificado de gestão de segurança |

> [!ATENCAO]
> "Ainda não temos" encerra a pergunta. Uma resposta inventada volta no contrato, com a sua assinatura.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f55/f55-seguranca-cliente/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f55-seguranca-cliente
```

## Erros comuns

- Ligar contas antigas ao SSO só porque o e-mail é igual.
- Dar `admin` a quem está em dois grupos.
- Colocar o corpo do pedido na auditoria e criar um novo vazamento.

## Teste-se

1. Por que não usar o e-mail como identidade?
2. O que o `state` e o `nonce` impedem?
3. O que não entra na auditoria?

## Para registrar no seu resumo

- Emissor, destino, validade e nonce.
- Menor papel na dúvida; admin com segundo fator.
- Auditoria só cresce, e não guarda segredo.

## Gabarito

1. Porque ele pode ser trocado ou passar para outra pessoa; `iss` com `sub` não.
2. O `state` impede que alguém termine em você um login que não começou; o `nonce` impede usar de novo um token de outra tentativa.
3. Corpo, token, senha, e-mail e conversa.
