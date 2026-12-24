# Primeiro fluxo HTTP: especificação, testes e debugging (ts-09)

> **Pergunta central:** como transformo "abrir e listar chamados" em um contrato verificável, antes de escrever a implementação?

## Ideia central

O primeiro marco do TicketAtlas não é sobre framework. É sobre **contrato**: para cada entrada, qual resposta HTTP sai. Você escreve o resultado esperado de uma entrada concreta, roda o teste, vê falhar, implementa e vê passar. Quando algo dá errado, o mesmo ciclo vira debugging: entrada, esperado, obtido, hipótese, correção e um teste de regressão que impede a volta do bug.

## Modelo mental

```mermaid
flowchart LR
  Spec["Contrato\nPOST /tickets → 201 | 400\nGET /tickets → 200"] --> T[Teste que falha]
  T --> I[Implementação mínima]
  I --> G[Teste verde]
  G --> R[Refatorar com segurança]
  G -. bug achado .-> H[Hipótese → teste de regressão]
  H --> I
```

| Requisição | Resposta esperada |
|---|---|
| `POST /tickets` com `{"title":"  Impressora  "}` | `201` e `{ id, title: "Impressora", status: "open" }` |
| `POST /tickets` com `{"title":""}` ou sem título | `400` com mensagem |
| `GET /tickets` | `200` e a lista na ordem de criação |
| `GET /tickets?status=open` | só os chamados `open` |

## Na prática

1. Abra a unidade `ts-09` no ForgeOS e leia o contrato de cada missão.
2. Antes de codar, escreva no papel uma entrada e a saída que espera. Compare com o **Exemplo** do enunciado.
3. Rode **Rodar teste da missão** e leia a falha: o que era esperado e o que veio.
4. Use **▶ Executar** com `console.log` para observar valores intermediários.
5. Na missão do bug do filtro, reproduza primeiro: um caso que falha sempre, do mesmo jeito.
6. Suba o servidor e teste à mão:

```sh
node exercises/02-typescript-core/unit-09-ticketatlas/server.ts
curl -i http://127.0.0.1:4325/tickets
```

> [!DICA]
> Fronteiras são onde moram os bugs: título com 0, 1, 80 e 81 caracteres; lista vazia; status que não existe.

> [!ATENCAO]
> Resposta `200` com corpo de erro engana o cliente. Use o status HTTP que descreve o que aconteceu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f45/f26-primeiro-fluxo/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f26-primeiro-fluxo
```

## Erros comuns

- Começar pelo servidor antes de ter o teste.
- Validar o corpo com `as TicketDraft` em vez de checar o `unknown`.
- Corrigir o bug sem deixar o teste que o reproduz.
- Devolver a mesma referência de array que o chamador pode alterar.

## Teste-se

1. Por que o contrato vem antes do código?
2. Que status HTTP cada caso da tabela deve devolver?
3. O que torna um teste de regressão bom?

## Para registrar no seu resumo

- Contrato = tabela entrada → resposta.
- Vermelho → verde → refatorar.
- Bug = entrada, esperado, obtido, hipótese, regressão.

## Gabarito

1. Porque define o que é "certo" de forma verificável antes de existir código para enviesar a resposta.
2. POST válido → 201; POST com título vazio ou ausente → 400; GET → 200; GET com filtro → 200 só com aquele status.
3. Falhar sem a correção, passar com ela, ter nome que descreve o bug e usar a entrada mínima que o reproduz.
