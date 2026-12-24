# CLI que resume um chamado com JSON validado

> **Pergunta central:** como junto API, prompt versionado, schema e tratamento de falha num programa pequeno e completo?

## Ideia central

Este é o projeto-síntese do módulo: uma **CLI** que lê o texto de um chamado de suporte, pede ao modelo um resumo em formato fixo e **só imprime se o resultado for válido**. Pequeno o bastante para terminar, completo o bastante para exercitar tudo: entrada, prompt, chamada, validação, retry, saída e testes.

## Modelo mental

```mermaid
flowchart LR
  A[arquivo ou stdin] --> C[CLI]
  C --> M[Modelo falso ou real]
  M --> V{JSON válido?}
  V -->|sim| O[JSON em stdout, código 0]
  V -->|não| E[Mensagem em stderr, código 1]
```

```text
chamado.txt ─▶ ler e limitar ─▶ montar prompt (v2) ─▶ chamar modelo (timeout/retry)
                                                         │
                          saída JSON ◀─ validar (Zod) ◀──┘
                              │ erro ─▶ mensagem clara + código de saída ≠ 0
                              ▼
                     imprimir JSON no stdout
```

- **Contrato de saída**: `{ titulo, prioridade, proximosPassos[] }`, definido por um schema.
- **stdout** só com o resultado (para ser encadeável com `|`); **stderr** para erros e logs.
- **Código de saída**: `0` sucesso, diferente de zero em falha — scripts dependem disso.
- Segredo (`ANTHROPIC_API_KEY`) vem do ambiente; falhe cedo se faltar.

## Na prática

Estrutura mínima:

```text
src/
  cli.ts          # lê argumentos/stdin, chama resumir, imprime
  resumir.ts      # monta prompt, chama modelo, valida
  schema.ts       # Zod do Resumo
prompts/resumir-chamado.v1.md
tests/resumir.test.ts   # com o cliente do modelo substituído por um falso
```

```bash
cat chamado.txt | node dist/cli.js > resumo.json
echo $?    # 0 se deu certo
```

> [!NA PRATICA]
> **Injete o cliente** do modelo em `resumir`. Nos testes, passe um falso que devolve JSON válido, inválido e um erro `429`; assim você testa tudo sem chamar a API nem gastar tokens.

> [!ATENCAO]
> Limite o tamanho da entrada antes de enviar. Um arquivo enorme vira custo, lentidão e possivelmente erro de contexto.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-cli-resumo/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-cli-resumo
```

## Erros comuns

- Imprimir logs no stdout e quebrar o encadeamento.
- Sempre sair com código `0`.
- Testar só com a API real (lento, caro, instável).
- Esquecer o caso de saída inválida do modelo.

## Teste-se

1. Por que separar stdout e stderr?
2. Como testar a CLI sem chamar o modelo?
3. Quais casos de falha precisam de teste?

## Para registrar no seu resumo

- CLI = entrada, prompt, chamada, validação, saída.
- stdout só o resultado; erros no stderr com código ≠ 0.
- Cliente injetável para testar sem rede.

## Gabarito

1. stdout é o resultado que outro programa pode consumir (`| jq`); stderr é para erros e logs, sem sujar a saída útil.
2. Injetando um provedor falso que devolve respostas fixas, inclusive erros, e verificando saída e código de saída.
3. Arquivo ausente ou vazio, provedor fora do ar ou lento, resposta em formato inválido e chave de API ausente.
