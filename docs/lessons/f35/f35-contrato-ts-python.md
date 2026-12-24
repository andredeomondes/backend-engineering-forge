# Contrato entre o backend TypeScript e o serviço Python

> **Pergunta central:** como dois serviços em linguagens diferentes mudam sem quebrar um ao outro em silêncio?

## Ideia central

Dentro de um projeto, o compilador avisa quando um tipo muda. Entre dois serviços, ninguém avisa: o Python renomeia um campo, o TypeScript lê `undefined`, e a tela mostra uma resposta vazia.

A proteção é um **contrato escrito em um lugar só**, com exemplos que os **dois lados** testam. Cada lado também valida o que recebe. E a chamada é tratada como o que é: uma rede que demora, falha e responde coisas estranhas.

## Modelo mental

```mermaid
flowchart LR
  E["contrato/exemplos/*.json"] --> P["teste Python: eu produzo isto"]
  E --> T["teste TypeScript: eu entendo isto"]
  subgraph execução
    A[API] -->|"token, requestId, prazo"| S[Serviço de IA]
    S -->|valida na saída| A
    A -->|valida na chegada| D[dado tipado]
  end
```

## Na prática

**Regras da chamada:**

1. **Prazo menor que o de quem chamou você.** Se a tela espera 10 s, o serviço tem 8.
2. **`requestId`** no header, para achar as duas pontas no log.
3. **O papel do usuário** vai no corpo, posto pela API a partir da sessão. Nunca vem do navegador.
4. **Traduza os erros.** O 422 do Python é defeito **seu**, não do usuário: vire 500 e registre. O 503 e o prazo viram "indisponível".

**Mudança compatível:** acrescentar campo opcional é seguro, se quem lê ignora o que não conhece. Para renomear, envie os dois nomes por um tempo e só depois retire o antigo.

> [!ATENCAO]
> Há uma tensão aqui: recusar campo desconhecido pega erros cedo, mas faz uma adição inofensiva quebrar. Na **entrada** do serviço, recuse. Na **leitura da resposta**, ignore o que não conhece e exija o que usa.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-contrato-ts-python/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-contrato-ts-python
```

## Erros comuns

- Repassar ao usuário o erro interno do outro serviço.
- Atualizar os dois lados ao mesmo tempo e contar com deploy simultâneo.
- Testar só com um falso inventado por um dos lados.

## Teste-se

1. Por que os mesmos exemplos são testados nos dois lados?
2. Por que o prazo do serviço é menor que o da tela?
3. O que fazer com um 422 vindo do serviço interno?

## Para registrar no seu resumo

- Um contrato, dois testes.
- Entrada estrita, leitura tolerante.
- Prazo, requestId e tradução de erro.

## Gabarito

1. Para que uma mudança em um deles quebre um teste, e não a produção.
2. Para sobrar tempo de responder algo útil antes de a tela desistir.
3. Tratar como defeito nosso: registrar e responder erro interno.
