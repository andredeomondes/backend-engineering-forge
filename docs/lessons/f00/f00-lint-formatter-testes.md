# Lint, formatador e testes

> **Pergunta central:** que erros o computador deve achar por mim, para eu gastar atenção no que ele não acha?

## Ideia central

São três ferramentas com papéis diferentes. O **formatador** decide espaços e quebras de linha, e acaba com discussão de estilo. O **lint** lê o código sem executar e aponta padrões perigosos, como variável não usada ou `==`. O **teste** executa e compara o resultado com o esperado.

Só o teste prova comportamento. E um teste só vale se **falhar quando o código está errado**. Um teste que nunca falha não protege nada.

## Modelo mental

```mermaid
flowchart LR
  S[Salvar] --> F[Formatador · aparência]
  F --> L[Lint · padrões perigosos]
  L --> T[Tipos · formatos incompatíveis]
  T --> R[Testes · comportamento]
  R --> C[Commit]
```

## Na prática

```js
import test from "node:test";
import assert from "node:assert/strict";

test("título vazio é recusado", () => {
  assert.equal(parseTicketInput({ title: "   " }), null);
});
```

Bons casos vêm de três lugares: o caminho comum, as **fronteiras** (0, 1, 80 e 81 caracteres) e os erros.

Para saber se um teste é bom, quebre o código de propósito: troque `<=` por `<` e rode. Se continuar verde, falta um caso. Essa técnica se chama **teste de mutação**.

> [!DICA]
> Escreva o teste, veja-o falhar pelo motivo certo e só então implemente.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-lint-formatter-testes/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-lint-formatter-testes
```

## Erros comuns

- Testar só o caminho feliz.
- Conferir detalhes internos em vez do resultado.
- Desligar a regra do lint para o erro sumir.

## Teste-se

1. O que o lint não consegue garantir?
2. Por que ver o teste falhar antes?
3. O que é uma fronteira?

## Para registrar no seu resumo

- Formatador: aparência. Lint: padrões. Teste: comportamento.
- Caminho comum, fronteiras e erros.
- Quebrar o código de propósito para avaliar o teste.

## Gabarito

1. Que o resultado está certo. Ele lê o código, mas não o executa.
2. Para provar que ele detecta o problema e falha pelo motivo certo.
3. O valor no limite da regra, como 80 e 81 caracteres.
